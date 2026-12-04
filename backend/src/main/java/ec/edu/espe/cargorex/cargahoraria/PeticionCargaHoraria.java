package ec.edu.espe.cargorex.cargahoraria;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;

/** Docente y periodo de los que se genera la carga. */
@Schema(example = "{\"docenteId\": 1, \"periodoId\": 1}")
public record PeticionCargaHoraria(
        @NotNull(message = "es obligatorio") Long docenteId,
        @NotNull(message = "es obligatorio") Long periodoId) {
}
