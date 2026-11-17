package ec.edu.espe.cargorex.periodo;

import static org.assertj.core.api.Assertions.assertThat;

import ec.edu.espe.cargorex.PruebaDeApi;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.ValueSource;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.assertj.MockMvcTester;
import org.springframework.test.web.servlet.assertj.MvcTestResult;

@PruebaDeApi
class PeriodoApiTest {

    @Autowired
    private MockMvcTester api;

    @Test
    void registraYConsulta() {
        assertThat(registrar("2026-2", "2026-10-01", "2027-02-28"))
                .hasStatus(201).hasHeader("Location", "http://localhost/api/periodos/1");

        assertThat(api.get().uri("/api/periodos/1")).hasStatusOk().bodyJson().isStrictlyEqualTo("""
                {"id": 1, "codigo": "2026-2", "nombre": "Periodo 2026-2",
                 "fechaInicio": "2026-10-01", "fechaFin": "2027-02-28"}
                """);
    }

    @Test
    void listaDelMasRecienteAlMasAntiguo() {
        registrar("2026-1", "2026-04-01", "2026-08-31");
        registrar("2026-2", "2026-10-01", "2027-02-28");

        assertThat(api.get().uri("/api/periodos")).hasStatusOk()
                .bodyJson().extractingPath("$[*].codigo").asArray().containsExactly("2026-2", "2026-1");
    }

    @ParameterizedTest
    @ValueSource(strings = {"2026-10-01", "2026-09-30"})
    @DisplayName("La fecha de fin debe ser posterior a la de inicio")
    void rechazaFechasIncoherentes(String fin) {
        assertThat(registrar("2026-2", "2026-10-01", fin)).hasStatus(400)
                .bodyJson().extractingPath("$.errores[0]").asMap()
                .containsEntry("campo", "fechaFin")
                .containsEntry("mensaje", "debe ser posterior a la fecha de inicio");
    }

    @Test
    void rechazaUnaFechaInexistente() {
        assertThat(registrar("2026-2", "2026-02-30", "2027-02-28")).hasStatus(400)
                .bodyJson().extractingPath("$.errores[0].campo").isEqualTo("fechaInicio");
    }

    @Test
    void rechazaCodigoRepetido() {
        registrar("2026-2", "2026-10-01", "2027-02-28");

        assertThat(registrar("2026-2", "2026-10-01", "2027-02-28")).hasStatus(409)
                .bodyJson().extractingPath("$.detail").isEqualTo("Ya existe un periodo con el código 2026-2");
    }

    @Test
    void informaSiNoExiste() {
        assertThat(api.get().uri("/api/periodos/99")).hasStatus(404);
    }

    private MvcTestResult registrar(String codigo, String inicio, String fin) {
        return api.post().uri("/api/periodos").contentType(MediaType.APPLICATION_JSON).content("""
                {"codigo": "%s", "nombre": "Periodo %s", "fechaInicio": "%s", "fechaFin": "%s"}
                """.formatted(codigo, codigo, inicio, fin)).exchange();
    }
}
