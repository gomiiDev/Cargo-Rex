package ec.edu.espe.cargorex.cargahoraria;

import static org.assertj.core.api.Assertions.assertThat;

import ec.edu.espe.cargorex.parametros.Umbrales;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvFileSource;

/**
 * Casos C-01 a C-10 de docs/reglas-negocio.md. No se cambian para que pase una prueba: si la regla cambia,
 * primero se actualiza ese documento.
 */
class CasosDeReferenciaTest {

    @ParameterizedTest(name = "{0}")
    @CsvFileSource(resources = "/casos-de-referencia.csv", numLinesToSkip = 1)
    @DisplayName("Casos de referencia con los umbrales de 2026")
    void cumpleElCaso(String caso, int clase, int otras, int investigacion, int vinculacion, int gestion,
            int total, String reglaIncumplida) {
        var horas = new HorasPorActividad(clase, otras, investigacion, vinculacion, gestion);

        var resultado = new ValidadorCargaHoraria().validar(horas, new Umbrales(40, 8, 3, 20));

        assertThat(resultado.total()).isEqualTo(total);
        if (reglaIncumplida == null) {
            assertThat(resultado.incumplimientos()).isEmpty();
        } else {
            assertThat(resultado.incumplimientos()).extracting(i -> i.regla().codigo())
                    .containsExactly(reglaIncumplida);
        }
    }
}
