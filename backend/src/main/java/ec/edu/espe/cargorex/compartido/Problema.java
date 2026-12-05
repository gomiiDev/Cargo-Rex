package ec.edu.espe.cargorex.compartido;

import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.media.Schema.RequiredMode;
import java.util.List;

/**
 * Formato común de error (RFC 9457) tal como lo responde {@link ManejadorErrores}. Solo describe el contrato en
 * {@link RespuestasDeError}: la API sigue respondiendo con {@code ProblemDetail}.
 */
@Schema(description = "Error de la API. Los mensajes están en español y listos para mostrar")
public record Problema(
        @Schema(requiredMode = RequiredMode.REQUIRED, example = "Datos no válidos") String title,
        @Schema(requiredMode = RequiredMode.REQUIRED, description = "Estado HTTP", example = "400") int status,
        @Schema(requiredMode = RequiredMode.REQUIRED, example = "Revise los campos indicados") String detail,
        @Schema(requiredMode = RequiredMode.NOT_REQUIRED,
                description = "Solo en los errores 400 de campos: un mensaje por campo no válido")
        List<ErrorDeCampo> errores) {
}
