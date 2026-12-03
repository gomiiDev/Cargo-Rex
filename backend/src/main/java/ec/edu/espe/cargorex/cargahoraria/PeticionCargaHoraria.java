package ec.edu.espe.cargorex.cargahoraria;

import jakarta.validation.constraints.NotNull;

/** Docente y periodo de los que se genera la carga. */
public record PeticionCargaHoraria(
        @NotNull(message = "es obligatorio") Long docenteId,
        @NotNull(message = "es obligatorio") Long periodoId) {
}
