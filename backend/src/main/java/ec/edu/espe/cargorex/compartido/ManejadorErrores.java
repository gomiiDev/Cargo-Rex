package ec.edu.espe.cargorex.compartido;

import java.util.Arrays;
import java.util.List;
import org.springframework.beans.TypeMismatchException;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.HttpStatusCode;
import org.springframework.http.ProblemDetail;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.MissingServletRequestParameterException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.context.request.WebRequest;
import org.springframework.web.servlet.mvc.method.annotation.ResponseEntityExceptionHandler;
import tools.jackson.databind.exc.InvalidFormatException;

/** Convierte los errores de la API al formato común (RFC 9457). */
@RestControllerAdvice
public class ManejadorErrores extends ResponseEntityExceptionHandler {

    @ExceptionHandler
    ProblemDetail noEncontrado(RecursoNoEncontradoException e) {
        return problema(HttpStatus.NOT_FOUND, "No encontrado", e.getMessage());
    }

    @ExceptionHandler
    ProblemDetail conflicto(ConflictoException e) {
        return problema(HttpStatus.CONFLICT, "Conflicto", e.getMessage());
    }

    @ExceptionHandler
    ProblemDetail noProcesable(NoProcesableException e) {
        return problema(HttpStatus.UNPROCESSABLE_CONTENT, "No se puede completar", e.getMessage());
    }

    /** Dos peticiones simultáneas pueden superar la comprobación del servicio; la base de datos rechaza la segunda. */
    @ExceptionHandler
    ProblemDetail integridad(DataIntegrityViolationException e) {
        logger.warn("Operación rechazada por la base de datos", e);
        return problema(HttpStatus.CONFLICT, "Conflicto", "La operación contradice datos ya guardados");
    }

    @Override
    protected ResponseEntity<Object> handleMethodArgumentNotValid(MethodArgumentNotValidException e,
            HttpHeaders headers, HttpStatusCode status, WebRequest request) {
        var errores = e.getFieldErrors().stream()
                .map(error -> new ErrorDeCampo(error.getField(), error.getDefaultMessage()))
                .toList();
        return handleExceptionInternal(e, datosNoValidos(errores), headers, status, request);
    }

    @Override
    protected ResponseEntity<Object> handleHttpMessageNotReadable(HttpMessageNotReadableException e,
            HttpHeaders headers, HttpStatusCode status, WebRequest request) {
        ProblemDetail cuerpo = e.getCause() instanceof InvalidFormatException formato && !formato.getPath().isEmpty()
                ? datosNoValidos(List.of(errorDeFormato(
                        formato.getPath().getLast().getPropertyName(), formato.getTargetType())))
                : problema(HttpStatus.BAD_REQUEST, "Datos no válidos", "El cuerpo de la petición no se puede leer");
        return handleExceptionInternal(e, cuerpo, headers, status, request);
    }

    @Override
    protected ResponseEntity<Object> handleTypeMismatch(TypeMismatchException e, HttpHeaders headers,
            HttpStatusCode status, WebRequest request) {
        var error = errorDeFormato(e.getPropertyName(), e.getRequiredType());
        return handleExceptionInternal(e, datosNoValidos(List.of(error)), headers, status, request);
    }

    @Override
    protected ResponseEntity<Object> handleMissingServletRequestParameter(MissingServletRequestParameterException e,
            HttpHeaders headers, HttpStatusCode status, WebRequest request) {
        var error = new ErrorDeCampo(e.getParameterName(), "es obligatorio");
        return handleExceptionInternal(e, datosNoValidos(List.of(error)), headers, status, request);
    }

    private static ErrorDeCampo errorDeFormato(String campo, Class<?> tipo) {
        String mensaje = tipo != null && tipo.isEnum()
                ? "debe ser uno de estos valores: " + String.join(", ",
                        Arrays.stream(tipo.getEnumConstants()).map(Object::toString).toList())
                : "no tiene el formato correcto";
        return new ErrorDeCampo(campo, mensaje);
    }

    private static ProblemDetail datosNoValidos(List<ErrorDeCampo> errores) {
        var problema = problema(HttpStatus.BAD_REQUEST, "Datos no válidos", "Revise los campos indicados");
        problema.setProperty("errores", errores);
        return problema;
    }

    private static ProblemDetail problema(HttpStatus estado, String titulo, String detalle) {
        var problema = ProblemDetail.forStatusAndDetail(estado, detalle);
        problema.setTitle(titulo);
        return problema;
    }
}
