package ec.edu.espe.cargorex.integracion;

import static org.assertj.core.api.Assertions.assertThat;

import ec.edu.espe.cargorex.PruebaDeApi;
import ec.edu.espe.cargorex.cargahoraria.EntradaDocencia;
import ec.edu.espe.cargorex.cargahoraria.EntradaGestion;
import ec.edu.espe.cargorex.cargahoraria.EntradaInvestigacion;
import ec.edu.espe.cargorex.cargahoraria.EntradaVinculacion;
import ec.edu.espe.cargorex.cargahoraria.HorasDocencia;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvFileSource;
import org.springframework.beans.factory.annotation.Autowired;

@PruebaDeApi
class EntradasSimuladasTest {

    private static final String PERIODO = "2026-2";

    @Autowired
    private EntradaDocencia docencia;
    @Autowired
    private EntradaInvestigacion investigacion;
    @Autowired
    private EntradaVinculacion vinculacion;
    @Autowired
    private EntradaGestion gestion;

    @ParameterizedTest(name = "{0}")
    @CsvFileSource(resources = "/casos-de-referencia.csv", numLinesToSkip = 1)
    @DisplayName("Los datos simulados reproducen los casos de referencia")
    void reproduceLosCasos(String caso, int clase, int otras, int investigacion, int vinculacion, int gestion) {
        String docente = String.valueOf(1_700_000_000L + Integer.parseInt(caso.substring(2)));

        assertThat(this.docencia.buscar(docente, PERIODO)).contains(new HorasDocencia(clase, otras));
        assertThat(this.investigacion.buscar(docente, PERIODO)).contains(investigacion);
        assertThat(this.vinculacion.buscar(docente, PERIODO)).contains(vinculacion);
        assertThat(this.gestion.buscar(docente, PERIODO)).contains(gestion);
    }

    @Test
    @DisplayName("S-04: distingue un dato que falta de 0 horas")
    void distingueSinDatosDeCeroHoras() {
        assertThat(vinculacion.buscar("1700000011", PERIODO)).contains(0);
        assertThat(investigacion.buscar("1700000011", PERIODO)).isEmpty();
        assertThat(gestion.buscar("1700000011", PERIODO)).isEmpty();
    }

    @Test
    void noHayDatosDeOtroDocenteNiDeOtroPeriodo() {
        assertThat(docencia.buscar("9999999999", PERIODO)).isEmpty();
        assertThat(docencia.buscar("1700000001", "2026-1")).isEmpty();
    }
}
