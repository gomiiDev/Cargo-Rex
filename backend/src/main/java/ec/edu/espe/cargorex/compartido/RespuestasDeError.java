package ec.edu.espe.cargorex.compartido;

import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.ExampleObject;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import java.lang.annotation.ElementType;
import java.lang.annotation.Retention;
import java.lang.annotation.RetentionPolicy;
import java.lang.annotation.Target;
import org.springframework.http.ProblemDetail;

/** Anotaciones que documentan en OpenAPI los errores de {@link ManejadorErrores}. */
public final class RespuestasDeError {

    private static final String PROBLEMA = "application/problem+json";

    private RespuestasDeError() {
    }

    @Target(ElementType.METHOD)
    @Retention(RetentionPolicy.RUNTIME)
    @ApiResponse(responseCode = "400", description = "Faltan datos o no son válidos",
            content = @Content(mediaType = PROBLEMA, schema = @Schema(implementation = ProblemDetail.class),
                    examples = @ExampleObject("""
                            {"title": "Datos no válidos", "status": 400, "detail": "Revise los campos indicados",
                             "errores": [{"campo": "nombres", "mensaje": "es obligatorio"}]}""")))
    public @interface DatosNoValidos {
    }

    @Target(ElementType.METHOD)
    @Retention(RetentionPolicy.RUNTIME)
    @ApiResponse(responseCode = "404", description = "No existe",
            content = @Content(mediaType = PROBLEMA, schema = @Schema(implementation = ProblemDetail.class),
                    examples = @ExampleObject("""
                            {"title": "No encontrado", "status": 404, "detail": "No existe el docente 99"}""")))
    public @interface NoEncontrado {
    }

    @Target(ElementType.METHOD)
    @Retention(RetentionPolicy.RUNTIME)
    @ApiResponse(responseCode = "409", description = "Contradice datos ya guardados",
            content = @Content(mediaType = PROBLEMA, schema = @Schema(implementation = ProblemDetail.class),
                    examples = @ExampleObject("""
                            {"title": "Conflicto", "status": 409,
                             "detail": "Ya existe un docente con la identificación 1700000001"}""")))
    public @interface Conflicto {
    }

    @Target(ElementType.METHOD)
    @Retention(RetentionPolicy.RUNTIME)
    @ApiResponse(responseCode = "422", description = "No se puede completar con los datos actuales",
            content = @Content(mediaType = PROBLEMA, schema = @Schema(implementation = ProblemDetail.class),
                    examples = @ExampleObject("""
                            {"title": "No se puede completar", "status": 422,
                             "detail": "Solo se admiten docentes titulares a tiempo completo"}""")))
    public @interface NoProcesable {
    }
}
