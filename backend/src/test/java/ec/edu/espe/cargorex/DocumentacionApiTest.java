package ec.edu.espe.cargorex;

import static org.assertj.core.api.Assertions.assertThat;

import com.jayway.jsonpath.JsonPath;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.TreeMap;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.test.web.servlet.assertj.MockMvcTester;

@PruebaDeApi
class DocumentacionApiTest {

    @Autowired
    private MockMvcTester api;

    @Test
    @SuppressWarnings("unchecked")
    @DisplayName("Cada operación tiene descripción y documenta sus respuestas")
    void documentaCadaOperacion() throws Exception {
        Map<String, Map<String, Map<String, Object>>> rutas = JsonPath.read(documento(), "$.paths");

        Map<String, Set<String>> respuestas = new TreeMap<>();
        rutas.forEach((ruta, operaciones) -> operaciones.forEach((metodo, operacion) -> {
            assertThat(operacion).as(metodo + " " + ruta).containsKey("summary");
            var documentadas = (Map<String, Map<String, ?>>) operacion.get("responses");
            assertThat(documentadas.values()).as(metodo + " " + ruta)
                    .allSatisfy(respuesta -> assertThat(respuesta).containsKey("content"));
            respuestas.put(metodo + " " + ruta, documentadas.keySet());
        }));

        assertThat(respuestas).containsExactlyInAnyOrderEntriesOf(Map.ofEntries(
                Map.entry("post /api/docentes", Set.of("201", "400", "409")),
                Map.entry("get /api/docentes", Set.of("200")),
                Map.entry("get /api/docentes/{id}", Set.of("200", "400", "404")),
                Map.entry("put /api/docentes/{id}", Set.of("200", "400", "404", "409")),
                Map.entry("post /api/periodos", Set.of("201", "400", "409")),
                Map.entry("get /api/periodos", Set.of("200")),
                Map.entry("get /api/periodos/{id}", Set.of("200", "400", "404")),
                Map.entry("get /api/umbrales", Set.of("200")),
                Map.entry("get /api/umbrales/vigentes", Set.of("200", "400", "404")),
                Map.entry("post /api/cargas-horarias", Set.of("200", "201", "400", "404", "422")),
                Map.entry("get /api/cargas-horarias", Set.of("200", "400")),
                Map.entry("get /api/cargas-horarias/{id}", Set.of("200", "400", "404"))));
    }

    @Test
    void cadaCuerpoTieneUnEjemplo() throws Exception {
        for (String cuerpo : List.of("DatosDocente", "RespuestaDocente", "DatosPeriodo", "RespuestaPeriodo",
                "RespuestaUmbral", "PeticionCargaHoraria", "RespuestaCargaHoraria")) {
            Object ejemplo = JsonPath.read(documento(), "$.components.schemas." + cuerpo + ".example");
            assertThat(ejemplo).as(cuerpo).isInstanceOf(Map.class);
        }
    }

    @Test
    @DisplayName("Los campos de las respuestas son obligatorios y los de las peticiones no cambian")
    void camposDeLasRespuestasObligatorios() throws Exception {
        String documento = documento();
        for (String respuesta : List.of("RespuestaDocente", "RespuestaPeriodo", "RespuestaUmbral",
                "RespuestaCargaHoraria", "HorasPorActividad", "Umbrales", "ReglaIncumplida")) {
            Map<String, Object> propiedades = JsonPath.read(documento,
                    "$.components.schemas." + respuesta + ".properties");
            assertThat(obligatorios(documento, respuesta)).as(respuesta)
                    .containsExactlyInAnyOrderElementsOf(propiedades.keySet());
        }

        assertThat(obligatorios(documento, "DatosDocente"))
                .containsExactlyInAnyOrder("identificacion", "nombres", "apellidos", "relacionLaboral", "dedicacion");
        assertThat(obligatorios(documento, "DatosPeriodo"))
                .containsExactlyInAnyOrder("codigo", "nombre", "fechaInicio", "fechaFin");
        assertThat(obligatorios(documento, "PeticionCargaHoraria"))
                .containsExactlyInAnyOrder("docenteId", "periodoId");
    }

    @Test
    @DisplayName("Cada operación tiene un nombre propio, único y sin sufijo automático")
    void cadaOperacionTieneUnNombrePropio() throws Exception {
        Map<String, Map<String, Map<String, Object>>> rutas = JsonPath.read(documento(), "$.paths");

        Map<String, String> nombres = new TreeMap<>();
        rutas.forEach((ruta, operaciones) -> operaciones.forEach((metodo, operacion) ->
                nombres.put(metodo + " " + ruta, (String) operacion.get("operationId"))));

        assertThat(nombres).containsExactlyInAnyOrderEntriesOf(Map.ofEntries(
                Map.entry("get /api/docentes", "listarDocentes"),
                Map.entry("get /api/docentes/{id}", "obtenerDocente"),
                Map.entry("post /api/docentes", "registrarDocente"),
                Map.entry("put /api/docentes/{id}", "actualizarDocente"),
                Map.entry("get /api/periodos", "listarPeriodos"),
                Map.entry("get /api/periodos/{id}", "obtenerPeriodo"),
                Map.entry("post /api/periodos", "registrarPeriodo"),
                Map.entry("get /api/umbrales", "listarUmbrales"),
                Map.entry("get /api/umbrales/vigentes", "obtenerUmbralesVigentes"),
                Map.entry("post /api/cargas-horarias", "generarCargaHoraria"),
                Map.entry("get /api/cargas-horarias", "buscarCargasHorarias"),
                Map.entry("get /api/cargas-horarias/{id}", "obtenerCargaHoraria")));
        assertThat(nombres.values()).doesNotHaveDuplicates().noneMatch(nombre -> nombre.matches(".*_\\d+"));
    }

    @Test
    @SuppressWarnings("unchecked")
    @DisplayName("El formato de error describe la lista opcional de errores de campo y lo usan todos los errores")
    void formatoDeErrorConErroresDeCampo() throws Exception {
        String documento = documento();

        Map<String, Object> problema = JsonPath.read(documento, "$.components.schemas.Problema.properties");
        assertThat(problema).containsOnlyKeys("title", "status", "detail", "errores");
        assertThat(obligatorios(documento, "Problema")).containsExactlyInAnyOrder("title", "status", "detail");
        String elemento = JsonPath.read(documento, "$.components.schemas.Problema.properties.errores.items.$ref");
        assertThat(elemento).isEqualTo("#/components/schemas/ErrorDeCampo");
        assertThat(obligatorios(documento, "ErrorDeCampo")).containsExactlyInAnyOrder("campo", "mensaje");
        Map<String, Object> esquemas = JsonPath.read(documento, "$.components.schemas");
        assertThat(esquemas).doesNotContainKey("ProblemDetail");

        Map<String, Map<String, Map<String, Object>>> rutas = JsonPath.read(documento, "$.paths");
        Map<String, String> errores = new TreeMap<>();
        rutas.forEach((ruta, operaciones) -> operaciones.forEach((metodo, operacion) ->
                ((Map<String, Map<String, Object>>) operacion.get("responses")).forEach((estado, respuesta) -> {
                    if (estado.startsWith("4")) {
                        errores.put(estado + " " + metodo + " " + ruta, JsonPath.read(respuesta,
                                "$.content['application/problem+json'].schema.$ref"));
                    }
                })));
        assertThat(errores).isNotEmpty().allSatisfy((respuesta, esquema) ->
                assertThat(esquema).as(respuesta).isEqualTo("#/components/schemas/Problema"));
    }

    private static List<String> obligatorios(String documento, String esquema) {
        return JsonPath.read(documento, "$.components.schemas." + esquema + ".required");
    }

    private String documento() throws Exception {
        var respuesta = api.get().uri("/v3/api-docs").exchange();
        assertThat(respuesta).hasStatusOk();
        return respuesta.getResponse().getContentAsString();
    }
}
