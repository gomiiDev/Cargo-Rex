package ec.edu.espe.cargorex.parametros;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatIllegalArgumentException;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;
import org.junit.jupiter.api.Test;

class UmbralesTest {

    @Test
    @DisplayName("RN-08: los umbrales de 2026 son coherentes")
    void aceptaUmbralesCoherentes() {
        var umbrales = new Umbrales(40, 8, 3, 20);

        assertThat(umbrales.horasSemanales()).isEqualTo(40);
        assertThat(umbrales.claseMaximo()).isEqualTo(20);
    }

    @ParameterizedTest(name = "jornada {0}, mínimo {1}, reducido {2}, máximo {3}")
    @CsvSource({
            "40, 8, -1, 20",
            "40, 8, 9, 20",
            "40, 21, 3, 20",
            "40, 8, 3, 41"
    })
    void rechazaUmbralesIncoherentes(int jornada, int minimo, int reducido, int maximo) {
        assertThatIllegalArgumentException().isThrownBy(() -> new Umbrales(jornada, minimo, reducido, maximo));
    }
}
