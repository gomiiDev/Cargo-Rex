package ec.edu.espe.cargorex.cargahoraria;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatIllegalArgumentException;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;

class HorasPorActividadTest {

    @Test
    @DisplayName("RN-04: el total suma las horas de las cuatro actividades")
    void sumaTodasLasActividades() {
        assertThat(new HorasPorActividad(10, 9, 8, 7, 6).total()).isEqualTo(40);
    }

    @ParameterizedTest(name = "investigación {0}, vinculación {1}, gestión {2}: {3}")
    @CsvSource({
            "0, 0, 0, false",
            "1, 0, 0, true",
            "0, 1, 0, true",
            "0, 0, 1, true"
    })
    @DisplayName("RN-07: basta una hora de una de las tres actividades")
    void detectaOtrasActividades(int investigacion, int vinculacion, int gestion, boolean esperado) {
        var horas = new HorasPorActividad(8, 8, investigacion, vinculacion, gestion);

        assertThat(horas.tieneOtrasActividades()).isEqualTo(esperado);
    }

    @ParameterizedTest
    @CsvSource({
            "-1, 0, 0, 0, 0",
            "0, -1, 0, 0, 0",
            "0, 0, -1, 0, 0",
            "0, 0, 0, -1, 0",
            "0, 0, 0, 0, -1"
    })
    void rechazaHorasNegativas(int clase, int otras, int investigacion, int vinculacion, int gestion) {
        assertThatIllegalArgumentException()
                .isThrownBy(() -> new HorasPorActividad(clase, otras, investigacion, vinculacion, gestion));
    }
}
