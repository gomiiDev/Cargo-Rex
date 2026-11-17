package ec.edu.espe.cargorex.periodo;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import java.time.LocalDate;

/** Datos para registrar un periodo académico. */
@FechasCoherentes
public record DatosPeriodo(
        @NotBlank(message = "es obligatorio")
        @Size(max = 20, message = "no puede tener más de {max} caracteres")
        String codigo,

        @NotBlank(message = "es obligatorio")
        @Size(max = 100, message = "no puede tener más de {max} caracteres")
        String nombre,

        @NotNull(message = "es obligatorio")
        LocalDate fechaInicio,

        @NotNull(message = "es obligatorio")
        LocalDate fechaFin) {
}
