package ec.edu.espe.cargorex.integracion;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PositiveOrZero;
import java.util.HashSet;
import java.util.List;
import java.util.Optional;
import java.util.Set;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.validation.annotation.Validated;

/** Contenido de simulacion/horas.yaml. Si los datos no son coherentes, la aplicación no arranca. */
@Validated
@ConfigurationProperties("cargorex.simulacion")
public record DatosSimulados(@Valid List<Registro> registros) {

    public DatosSimulados {
        registros = registros == null ? List.of() : List.copyOf(registros);
        Set<List<String>> vistos = new HashSet<>();
        for (Registro registro : registros) {
            if (!vistos.add(List.of(String.valueOf(registro.docente()), String.valueOf(registro.periodo())))) {
                throw new IllegalArgumentException("El docente %s está repetido en el periodo %s"
                        .formatted(registro.docente(), registro.periodo()));
            }
        }
    }

    Optional<Registro> buscar(String identificacion, String codigoPeriodo) {
        return registros.stream()
                .filter(r -> r.docente().equals(identificacion) && r.periodo().equals(codigoPeriodo))
                .findFirst();
    }

    /** Horas de un docente en un periodo. Una actividad nula significa que no hay datos. */
    public record Registro(
            @NotBlank String docente,
            @NotBlank String periodo,
            @Valid Docencia docencia,
            @PositiveOrZero Integer investigacion,
            @PositiveOrZero Integer vinculacion,
            @PositiveOrZero Integer gestion) {
    }

    public record Docencia(@NotNull @PositiveOrZero Integer clase, @NotNull @PositiveOrZero Integer otras) {
    }
}
