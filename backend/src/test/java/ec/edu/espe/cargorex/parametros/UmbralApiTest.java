package ec.edu.espe.cargorex.parametros;

import static org.assertj.core.api.Assertions.assertThat;

import ec.edu.espe.cargorex.PruebaDeApi;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;
import org.junit.jupiter.params.provider.ValueSource;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.test.web.servlet.assertj.MockMvcTester;
import org.springframework.test.web.servlet.assertj.MvcTestResult;

@PruebaDeApi
class UmbralApiTest {

    private static final String UMBRALES_2026 = """
            {"relacionLaboral": "TITULAR", "dedicacion": "TIEMPO_COMPLETO",
             "vigenteDesde": "2026-01-01", "vigenteHasta": "2026-12-31", "norma": "ESPE-CA-RES-2026-017",
             "umbrales": {"horasSemanales": 40, "claseMinimo": 8, "claseMinimoReducido": 3, "claseMaximo": 20}}
            """;

    @Autowired
    private MockMvcTester api;

    @ParameterizedTest
    @ValueSource(strings = {"2026-01-01", "2026-10-01", "2026-12-31"})
    @DisplayName("RN-08: devuelve los umbrales vigentes, incluidos el primer y el último día")
    void devuelveLosVigentes(String fecha) {
        assertThat(vigentes("TITULAR", "TIEMPO_COMPLETO", fecha)).hasStatusOk()
                .bodyJson().isStrictlyEqualTo(UMBRALES_2026);
    }

    @ParameterizedTest
    @CsvSource({
            "TITULAR, TIEMPO_COMPLETO, 2025-12-31",
            "TITULAR, TIEMPO_COMPLETO, 2027-01-01",
            "NO_TITULAR, TIEMPO_COMPLETO, 2026-10-01"
    })
    @DisplayName("Si no hay umbrales lo indica; no supone valores")
    void informaSiNoHay(String relacion, String dedicacion, String fecha) {
        assertThat(vigentes(relacion, dedicacion, fecha)).hasStatus(404)
                .bodyJson().extractingPath("$.detail")
                .isEqualTo("No hay umbrales vigentes para ese régimen el " + fecha);
    }

    @Test
    void listaTodos() {
        assertThat(api.get().uri("/api/umbrales")).hasStatusOk()
                .bodyJson().isStrictlyEqualTo("[" + UMBRALES_2026 + "]");
    }

    @Test
    void indicaElParametroNoValido() {
        assertThat(vigentes("OTRA", "TIEMPO_COMPLETO", "2026-10-01")).hasStatus(400)
                .bodyJson().extractingPath("$.errores[0]").asMap()
                .containsEntry("campo", "relacionLaboral")
                .containsEntry("mensaje", "debe ser uno de estos valores: TITULAR, NO_TITULAR");
        assertThat(vigentes("TITULAR", "TIEMPO_COMPLETO", "ayer")).hasStatus(400)
                .bodyJson().extractingPath("$.errores[0].mensaje").isEqualTo("no tiene el formato correcto");
    }

    @Test
    void indicaElParametroQueFalta() {
        assertThat(api.get().uri("/api/umbrales/vigentes?relacionLaboral=TITULAR&dedicacion=TIEMPO_COMPLETO"))
                .hasStatus(400).bodyJson().extractingPath("$.errores[0]").asMap()
                .containsEntry("campo", "fecha").containsEntry("mensaje", "es obligatorio");
    }

    private MvcTestResult vigentes(String relacion, String dedicacion, String fecha) {
        return api.get().uri("/api/umbrales/vigentes?relacionLaboral={r}&dedicacion={d}&fecha={f}",
                relacion, dedicacion, fecha).exchange();
    }
}
