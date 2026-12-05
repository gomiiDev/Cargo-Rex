package ec.edu.espe.cargorex.compartido;

import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.media.Schema.RequiredMode;

/** Error de un campo concreto de la petición. */
public record ErrorDeCampo(@Schema(requiredMode = RequiredMode.REQUIRED) String campo,
        @Schema(requiredMode = RequiredMode.REQUIRED) String mensaje) {
}
