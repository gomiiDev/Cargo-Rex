package ec.edu.espe.cargorex.cargahoraria;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatExceptionOfType;

import ec.edu.espe.cargorex.compartido.NoProcesableException;
import java.util.Optional;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

class RecolectorHorasTest {

    @Test
    @DisplayName("RN-05: reúne las horas de las cuatro entradas")
    void reuneLasHoras() {
        var recolector = new RecolectorHoras((d, p) -> Optional.of(new HorasDocencia(10, 9)),
                (d, p) -> Optional.of(8), (d, p) -> Optional.of(7), (d, p) -> Optional.of(0));

        assertThat(recolector.reunir("1700000001", "2026-2")).isEqualTo(new HorasPorActividad(10, 9, 8, 7, 0));
    }

    @Test
    @DisplayName("S-04: indica todas las actividades sin datos, no solo la primera")
    void indicaTodasLasQueFaltan() {
        var recolector = new RecolectorHoras((d, p) -> Optional.empty(),
                (d, p) -> Optional.of(8), (d, p) -> Optional.empty(), (d, p) -> Optional.empty());

        assertThatExceptionOfType(NoProcesableException.class)
                .isThrownBy(() -> recolector.reunir("1700000001", "2026-2"))
                .withMessage("No hay datos del docente 1700000001 en el periodo 2026-2 para: "
                        + "docencia, vinculación, gestión");
    }
}
