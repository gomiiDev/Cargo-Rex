package ec.edu.espe.cargorex.periodo;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import java.time.LocalDate;

/** Datos para registrar un periodo académico. */
@FechasCoherentes
@Schema(example = """
        {"codigo": "2026-2", "nombre": "Octubre 2026 - Febrero 2027",
         "fechaInicio": "2026-10-01", "fechaFin": "2027-02-28"}""")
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
