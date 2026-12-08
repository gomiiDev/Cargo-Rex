package ec.edu.espe.cargorex;

import static org.assertj.core.api.Assertions.assertThat;

import java.util.List;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvFileSource;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.assertj.MockMvcTester;
import org.springframework.test.web.servlet.assertj.MvcTestResult;

/** Casos C-01 a C-10 de principio a fin: registrar docente y periodo, generar la carga y consultarla. */
@PruebaDeApi
class RecorridoCompletoTest {

    @Autowired
    private MockMvcTester api;

    @ParameterizedTest(name = "{0}")
    @CsvFileSource(resources = "/casos-de-referencia.csv", numLinesToSkip = 1)
    @DisplayName("Los casos de referencia se cumplen a través de la API")
    void cumpleElCaso(String caso, int clase, int otras, int investigacion, int vinculacion, int gestion,
            int total, String reglaIncumplida) {
        long identificacion = 1_700_000_000L + Integer.parseInt(caso.substring(2));
        assertThat(enviar("/api/docentes", """
                {"identificacion": "%d", "nombres": "Ana", "apellidos": "Pérez",
                 "relacionLaboral": "TITULAR", "dedicacion": "TIEMPO_COMPLETO"}
                """.formatted(identificacion))).hasStatus(201);
        assertThat(enviar("/api/periodos", """
                {"codigo": "2026-2", "nombre": "Octubre 2026 - Febrero 2027",
                 "fechaInicio": "2026-10-01", "fechaFin": "2027-02-28"}
                """)).hasStatus(201);
        assertThat(enviar("/api/cargas-horarias", "{\"docenteId\": 1, \"periodoId\": 1}")).hasStatus(201);

        var reglas = reglaIncumplida == null ? List.of() : List.of(reglaIncumplida);
        assertThat(api.get().uri("/api/cargas-horarias/1")).hasStatusOk().bodyJson()
                .hasPathSatisfying("$.horas.clase", v -> assertThat(v).isEqualTo(clase))
                .hasPathSatisfying("$.horas.otrasDocencia", v -> assertThat(v).isEqualTo(otras))
                .hasPathSatisfying("$.horas.investigacion", v -> assertThat(v).isEqualTo(investigacion))
                .hasPathSatisfying("$.horas.vinculacion", v -> assertThat(v).isEqualTo(vinculacion))
                .hasPathSatisfying("$.horas.gestion", v -> assertThat(v).isEqualTo(gestion))
                .hasPathSatisfying("$.total", v -> assertThat(v).isEqualTo(total))
                .hasPathSatisfying("$.valida", v -> assertThat(v).isEqualTo(reglas.isEmpty()))
                .hasPathSatisfying("$.incumplimientos[*].regla", v -> assertThat(v).asArray()
                        .containsExactlyElementsOf(reglas));
    }

    private MvcTestResult enviar(String ruta, String cuerpo) {
        return api.post().uri(ruta).contentType(MediaType.APPLICATION_JSON).content(cuerpo).exchange();
    }
}
