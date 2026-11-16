package ec.edu.espe.cargorex.docente;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

/** Datos para registrar o actualizar un docente. */
public record DatosDocente(
        @NotBlank(message = "es obligatorio")
        @Size(max = 20, message = "no puede tener más de {max} caracteres")
        String identificacion,

        @NotBlank(message = "es obligatorio")
        @Size(max = 100, message = "no puede tener más de {max} caracteres")
        String nombres,

        @NotBlank(message = "es obligatorio")
        @Size(max = 100, message = "no puede tener más de {max} caracteres")
        String apellidos,

        @NotNull(message = "es obligatorio")
        RelacionLaboral relacionLaboral,

        @NotNull(message = "es obligatorio")
        Dedicacion dedicacion) {

    Regimen regimen() {
        return new Regimen(relacionLaboral, dedicacion);
    }
}
