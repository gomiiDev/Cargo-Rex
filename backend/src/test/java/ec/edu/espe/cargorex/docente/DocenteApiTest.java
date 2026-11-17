package ec.edu.espe.cargorex.docente;

import static org.assertj.core.api.Assertions.assertThat;

import ec.edu.espe.cargorex.PruebaDeApi;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.assertj.MockMvcTester;
import org.springframework.test.web.servlet.assertj.MvcTestResult;

@PruebaDeApi
class DocenteApiTest {

    @Autowired
    private MockMvcTester api;

    @ParameterizedTest
    @CsvSource({
            "TITULAR, TIEMPO_COMPLETO", "TITULAR, MEDIO_TIEMPO", "TITULAR, POR_HORAS",
            "NO_TITULAR, TIEMPO_COMPLETO", "NO_TITULAR, MEDIO_TIEMPO", "NO_TITULAR, POR_HORAS"
    })
    @DisplayName("Registra un docente de cualquier régimen y permite consultarlo")
    void registraYConsulta(String relacion, String dedicacion) {
        var creado = registrar(docente("1700000001", "Ana", relacion, dedicacion));

        assertThat(creado).hasStatus(201).hasHeader("Location", "http://localhost/api/docentes/1");
        assertThat(api.get().uri("/api/docentes/1")).hasStatusOk().bodyJson().isStrictlyEqualTo("""
                {"id": 1, "identificacion": "1700000001", "nombres": "Ana", "apellidos": "Pérez",
                 "relacionLaboral": "%s", "dedicacion": "%s"}
                """.formatted(relacion, dedicacion));
    }

    @Test
    void listaPorApellidosYNombres() {
        registrar(docente("1700000002", "Luis", "TITULAR", "TIEMPO_COMPLETO"));
        registrar(docente("1700000001", "Ana", "TITULAR", "TIEMPO_COMPLETO"));

        assertThat(api.get().uri("/api/docentes")).hasStatusOk()
                .bodyJson().extractingPath("$[*].nombres").asArray().containsExactly("Ana", "Luis");
    }

    @Test
    @DisplayName("Cambiar la dedicación no altera la relación laboral")
    void actualiza() {
        registrar(docente("1700000001", "Ana", "TITULAR", "TIEMPO_COMPLETO"));

        var respuesta = actualizar(1, docente("1700000001", "Ana", "TITULAR", "MEDIO_TIEMPO"));

        assertThat(respuesta).hasStatusOk();
        assertThat(api.get().uri("/api/docentes/1")).bodyJson()
                .hasPathSatisfying("$.dedicacion", v -> assertThat(v).isEqualTo("MEDIO_TIEMPO"))
                .hasPathSatisfying("$.relacionLaboral", v -> assertThat(v).isEqualTo("TITULAR"));
    }

    @Test
    void rechazaIdentificacionRepetidaAlRegistrar() {
        registrar(docente("1700000001", "Ana", "TITULAR", "TIEMPO_COMPLETO"));

        assertThat(registrar(docente("1700000001", "Luis", "TITULAR", "TIEMPO_COMPLETO")))
                .hasStatus(409).bodyJson().extractingPath("$.detail")
                .isEqualTo("Ya existe un docente con la identificación 1700000001");
    }

    @Test
    void rechazaIdentificacionDeOtroAlActualizar() {
        registrar(docente("1700000001", "Ana", "TITULAR", "TIEMPO_COMPLETO"));
        registrar(docente("1700000002", "Luis", "TITULAR", "TIEMPO_COMPLETO"));

        assertThat(actualizar(2, docente("1700000001", "Luis", "TITULAR", "TIEMPO_COMPLETO"))).hasStatus(409);
    }

    @Test
    void indicaLosCamposQueFaltan() {
        assertThat(registrar("{}")).hasStatus(400).bodyJson().extractingPath("$.errores[*].campo").asArray()
                .containsExactlyInAnyOrder("identificacion", "nombres", "apellidos", "relacionLaboral", "dedicacion");
    }

    @Test
    void indicaLosValoresAdmitidos() {
        assertThat(registrar(docente("1700000001", "Ana", "TITULAR", "JORNADA")))
                .hasStatus(400).bodyJson().extractingPath("$.errores[0]").asMap()
                .containsEntry("campo", "dedicacion")
                .containsEntry("mensaje", "debe ser uno de estos valores: TIEMPO_COMPLETO, MEDIO_TIEMPO, POR_HORAS");
    }

    @Test
    void rechazaUnCuerpoIlegible() {
        assertThat(registrar("{")).hasStatus(400).bodyJson().extractingPath("$.title").isEqualTo("Datos no válidos");
    }

    @Test
    void informaSiNoExiste() {
        assertThat(api.get().uri("/api/docentes/99")).hasStatus(404)
                .bodyJson().extractingPath("$.detail").isEqualTo("No existe el docente 99");
        assertThat(actualizar(99, docente("1700000001", "Ana", "TITULAR", "TIEMPO_COMPLETO"))).hasStatus(404);
    }

    private MvcTestResult registrar(String cuerpo) {
        return api.post().uri("/api/docentes").contentType(MediaType.APPLICATION_JSON).content(cuerpo).exchange();
    }

    private MvcTestResult actualizar(long id, String cuerpo) {
        return api.put().uri("/api/docentes/{id}", id).contentType(MediaType.APPLICATION_JSON).content(cuerpo)
                .exchange();
    }

    private static String docente(String identificacion, String nombres, String relacion, String dedicacion) {
        return """
                {"identificacion": "%s", "nombres": "%s", "apellidos": "Pérez",
                 "relacionLaboral": "%s", "dedicacion": "%s"}
                """.formatted(identificacion, nombres, relacion, dedicacion);
    }
}
