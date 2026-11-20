package ec.edu.espe.cargorex.parametros;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

import ec.edu.espe.cargorex.TestcontainersConfiguration;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.context.annotation.Import;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.transaction.annotation.Transactional;

/** Los umbrales se añaden con migraciones, así que la garantía debe estar en la base de datos. */
@SpringBootTest
@Import(TestcontainersConfiguration.class)
@Transactional
class VigenciaUmbralesTest {

    @Autowired
    private JdbcTemplate jdbc;

    @Test
    @DisplayName("Rechaza dos conjuntos que coinciden en un solo día")
    void rechazaElSolapamiento() {
        assertThatThrownBy(() -> insertar("TITULAR", "2026-12-31", "2027-12-31"))
                .isInstanceOf(DataIntegrityViolationException.class)
                .hasMessageContaining("umbral_sin_solapamiento");
    }

    @Test
    void aceptaVigenciasContiguas() {
        assertThat(insertar("TITULAR", "2027-01-01", "2027-12-31")).isEqualTo(1);
    }

    @Test
    void aceptaLasMismasFechasEnOtroRegimen() {
        assertThat(insertar("NO_TITULAR", "2026-01-01", "2026-12-31")).isEqualTo(1);
    }

    private int insertar(String relacion, String desde, String hasta) {
        return jdbc.update("""
                insert into umbral_regimen (relacion_laboral, dedicacion, vigente_desde, vigente_hasta, norma,
                                            horas_semanales, clase_minimo, clase_minimo_reducido, clase_maximo)
                values (?, 'TIEMPO_COMPLETO', ?::date, ?::date, 'PRUEBA', 40, 8, 3, 20)
                """, relacion, desde, hasta);
    }
}
