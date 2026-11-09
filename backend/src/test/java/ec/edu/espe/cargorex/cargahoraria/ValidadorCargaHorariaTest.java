package ec.edu.espe.cargorex.cargahoraria;

import static org.assertj.core.api.Assertions.assertThat;

import ec.edu.espe.cargorex.parametros.Umbrales;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;

class ValidadorCargaHorariaTest {

    private static final Umbrales UMBRALES_2026 = new Umbrales(40, 8, 3, 20);

    private final ValidadorCargaHoraria validador = new ValidadorCargaHoraria();

    @ParameterizedTest(name = "total {1}: {2}")
    @CsvSource({
            "18, 38, Faltan 2 horas para llegar a 40",
            "19, 39, Falta 1 hora para llegar a 40",
            "21, 41, Sobra 1 hora para ajustarse a 40",
            "25, 45, Sobran 5 horas para ajustarse a 40"
    })
    @DisplayName("RN-03: el total debe ser exactamente la jornada")
    void rechazaTotalesDistintosDeLaJornada(int investigacion, int total, String mensaje) {
        var resultado = validador.validar(new HorasPorActividad(10, 10, investigacion, 0, 0), UMBRALES_2026);

        assertThat(resultado.total()).isEqualTo(total);
        assertThat(resultado.valida()).isFalse();
        assertThat(resultado.incumplimientos()).containsExactly(new Incumplimiento(Regla.RN_03, mensaje));
    }

    @ParameterizedTest(name = "{0} horas de clase: {1}")
    @CsvSource({"7, false", "8, true", "20, true", "21, false"})
    @DisplayName("RN-06: límites de clase sin otras actividades")
    void aplicaLosLimitesOrdinarios(int clase, boolean valida) {
        var resultado = validador.validar(new HorasPorActividad(clase, 40 - clase, 0, 0, 0), UMBRALES_2026);

        assertThat(resultado.valida()).isEqualTo(valida);
        assertThat(resultado.incumplimientos()).extracting(Incumplimiento::regla)
                .isSubsetOf(Regla.RN_06);
    }

    @ParameterizedTest(name = "{0} horas de clase: {1}")
    @CsvSource({"2, false", "3, true", "20, true", "21, false"})
    @DisplayName("RN-07: con otras actividades baja el mínimo, pero no cambia el máximo")
    void aplicaElMinimoReducido(int clase, boolean valida) {
        var resultado = validador.validar(new HorasPorActividad(clase, 39 - clase, 0, 0, 1), UMBRALES_2026);

        assertThat(resultado.valida()).isEqualTo(valida);
        assertThat(resultado.incumplimientos()).extracting(Incumplimiento::regla)
                .isSubsetOf(Regla.RN_07);
    }

    @Test
    @DisplayName("Informa de todas las reglas incumplidas")
    void informaDeTodosLosIncumplimientos() {
        var resultado = validador.validar(new HorasPorActividad(21, 10, 0, 0, 0), UMBRALES_2026);

        assertThat(resultado.incumplimientos()).extracting(Incumplimiento::regla)
                .containsExactly(Regla.RN_03, Regla.RN_06);
    }

    @Test
    @DisplayName("RN-08: los límites son los que se reciben, no valores fijos")
    void usaLosUmbralesRecibidos() {
        var otros = new Umbrales(20, 6, 6, 12);

        assertThat(validador.validar(new HorasPorActividad(12, 8, 0, 0, 0), otros).valida()).isTrue();
        assertThat(validador.validar(new HorasPorActividad(13, 7, 0, 0, 0), otros).valida()).isFalse();
    }
}
