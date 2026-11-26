package ec.edu.espe.cargorex.integracion;

import static org.assertj.core.api.Assertions.assertThat;

import org.junit.jupiter.api.Test;
import org.springframework.boot.autoconfigure.AutoConfigurations;
import org.springframework.boot.context.properties.EnableConfigurationProperties;
import org.springframework.boot.test.context.runner.ApplicationContextRunner;
import org.springframework.boot.validation.autoconfigure.ValidationAutoConfiguration;
import org.springframework.context.annotation.Configuration;

class DatosSimuladosTest {

    private static final String REGISTRO = "cargorex.simulacion.registros[%d].%s";

    private final ApplicationContextRunner aplicacion = new ApplicationContextRunner()
            .withConfiguration(AutoConfigurations.of(ValidationAutoConfiguration.class))
            .withUserConfiguration(Configuracion.class)
            .withPropertyValues(valor(0, "docente", "1"), valor(0, "periodo", "2026-2"));

    @Test
    void aceptaUnRegistroIncompleto() {
        aplicacion.run(contexto -> assertThat(contexto).hasNotFailed());
    }

    @Test
    void noArrancaConUnDocenteRepetidoEnElPeriodo() {
        aplicacion.withPropertyValues(valor(1, "docente", "1"), valor(1, "periodo", "2026-2"))
                .run(contexto -> assertThat(contexto).getFailure().rootCause()
                        .hasMessage("El docente 1 está repetido en el periodo 2026-2"));
    }

    @Test
    void noArrancaConHorasNegativas() {
        aplicacion.withPropertyValues(valor(0, "investigacion", "-1"))
                .run(contexto -> assertThat(contexto).getFailure().rootCause()
                        .hasMessageContaining("investigacion"));
    }

    @Test
    void noArrancaConDocenciaSinHorasDeClase() {
        aplicacion.withPropertyValues(valor(0, "docencia.otras", "10"))
                .run(contexto -> assertThat(contexto).getFailure().rootCause()
                        .hasMessageContaining("docencia.clase"));
    }

    private static String valor(int indice, String campo, String valor) {
        return REGISTRO.formatted(indice, campo) + "=" + valor;
    }

    @Configuration(proxyBeanMethods = false)
    @EnableConfigurationProperties(DatosSimulados.class)
    static class Configuracion {
    }
}
