package ec.edu.espe.cargorex.cargahoraria;

import static org.assertj.core.api.Assertions.assertThat;

import ec.edu.espe.cargorex.PruebaDeApi;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.MediaType;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.test.json.JsonCompareMode;
import org.springframework.test.web.servlet.assertj.MockMvcTester;
import org.springframework.test.web.servlet.assertj.MvcTestResult;

@PruebaDeApi
class CargaHorariaApiTest {

    /** Docentes de simulacion/horas.yaml. Sus identificadores en la base de datos son 1, 2 y 3. */
    private static final int VALIDO = 1;
    private static final int CON_39_HORAS = 2;
    private static final int SIN_DATOS = 3;

    @Autowired
    private MockMvcTester api;
    @Autowired
    private JdbcTemplate jdbc;

    @BeforeEach
    void prepararDatos() {
        registrarDocente("1700000004", "Ana", "TITULAR");
        registrarDocente("1700000009", "Luis", "TITULAR");
        registrarDocente("1700000011", "Eva", "TITULAR");
        registrarPeriodo("2026-2", "2026-10-01", "2027-02-28");
    }

    @Test
    void generaUnaCargaValida() {
        var respuesta = generar(VALIDO, 1);

        assertThat(respuesta).hasStatus(201).hasHeader("Location", "http://localhost/api/cargas-horarias/1");
        assertThat(respuesta).bodyJson().hasPath("$.generadaEn").isEqualTo("""
                {"id": 1,
                 "docente": {"id": 1, "identificacion": "1700000004", "nombres": "Ana"},
                 "periodo": {"id": 1, "codigo": "2026-2"},
                 "horas": {"clase": 10, "otrasDocencia": 10, "investigacion": 10, "vinculacion": 4, "gestion": 6},
                 "total": 40, "valida": true, "incumplimientos": [], "norma": "ESPE-CA-RES-2026-017",
                 "umbrales": {"horasSemanales": 40, "claseMinimo": 8, "claseMinimoReducido": 3, "claseMaximo": 20}}
                """, JsonCompareMode.LENIENT);
    }

    @Test
    @DisplayName("S-02: guarda la carga no válida, sin ajustar las horas")
    void guardaLaCargaNoValida() {
        assertThat(generar(CON_39_HORAS, 1)).hasStatus(201);

        assertThat(api.get().uri("/api/cargas-horarias/1")).hasStatusOk().bodyJson().isEqualTo("""
                {"horas": {"clase": 10, "otrasDocencia": 10, "investigacion": 19, "vinculacion": 0, "gestion": 0},
                 "total": 39, "valida": false,
                 "incumplimientos": [{"regla": "RN-03", "mensaje": "Falta 1 hora para llegar a 40"}]}
                """, JsonCompareMode.LENIENT);
    }

    @Test
    @DisplayName("S-04: si faltan datos no guarda nada e indica las actividades")
    void noGeneraSiFaltanDatos() {
        assertThat(generar(SIN_DATOS, 1)).hasStatus(422).bodyJson().extractingPath("$.detail").isEqualTo(
                "No hay datos del docente 1700000011 en el periodo 2026-2 para: investigación, gestión");
        assertThat(api.get().uri("/api/cargas-horarias")).bodyJson().isStrictlyEqualTo("[]");
    }

    @Test
    void rechazaOtrosRegimenes() {
        registrarDocente("1700000001", "Iván", "NO_TITULAR");

        assertThat(generar(4, 1)).hasStatus(422).bodyJson().extractingPath("$.detail")
                .isEqualTo("Solo se admiten docentes titulares a tiempo completo");
    }

    @Test
    void rechazaUnPeriodoSinUmbrales() {
        registrarPeriodo("2027-1", "2027-04-01", "2027-08-31");

        assertThat(generar(VALIDO, 2)).hasStatus(422).bodyJson().extractingPath("$.detail")
                .isEqualTo("No hay umbrales vigentes al inicio del periodo 2027-1");
    }

    @Test
    void informaDeLoQueNoExiste() {
        assertThat(generar(99, 1)).hasStatus(404).bodyJson().extractingPath("$.detail")
                .isEqualTo("No existe el docente 99");
        assertThat(generar(VALIDO, 99)).hasStatus(404).bodyJson().extractingPath("$.detail")
                .isEqualTo("No existe el periodo 99");
        assertThat(api.get().uri("/api/cargas-horarias/99")).hasStatus(404);
    }

    @Test
    void exigeDocenteYPeriodo() {
        assertThat(enviar("/api/cargas-horarias", "{}")).hasStatus(400).bodyJson()
                .extractingPath("$.errores[*].campo").asArray()
                .containsExactlyInAnyOrder("docenteId", "periodoId");
    }

    @Test
    @DisplayName("Generar de nuevo sustituye la carga, también sus incumplimientos")
    void sustituyeLaCargaAnterior() {
        generar(CON_39_HORAS, 1);
        // El docente pasa a tener los datos del caso válido
        jdbc.update("update docente set identificacion = 'otro' where id = 1");
        jdbc.update("update docente set identificacion = '1700000004' where id = 2");

        assertThat(generar(CON_39_HORAS, 1)).hasStatus(200).bodyJson()
                .extractingPath("$.valida").isEqualTo(true);
        assertThat(api.get().uri("/api/cargas-horarias")).bodyJson()
                .hasPathSatisfying("$.length()", n -> assertThat(n).isEqualTo(1))
                .hasPathSatisfying("$[0].id", id -> assertThat(id).isEqualTo(1))
                .hasPathSatisfying("$[0].incumplimientos.length()", n -> assertThat(n).isEqualTo(0));
    }

    @Test
    void filtraPorDocenteYPorPeriodo() {
        generar(VALIDO, 1);
        generar(CON_39_HORAS, 1);

        assertThat(api.get().uri("/api/cargas-horarias")).bodyJson()
                .extractingPath("$[*].docente.nombres").asArray().containsExactly("Ana", "Luis");
        assertThat(api.get().uri("/api/cargas-horarias?docenteId=2")).bodyJson()
                .extractingPath("$[*].docente.nombres").asArray().containsExactly("Luis");
        assertThat(api.get().uri("/api/cargas-horarias?docenteId=1&periodoId=1")).bodyJson()
                .extractingPath("$[*].docente.nombres").asArray().containsExactly("Ana");
        assertThat(api.get().uri("/api/cargas-horarias?periodoId=99")).bodyJson().isStrictlyEqualTo("[]");
    }

    @Test
    @DisplayName("RN-08: la carga conserva los umbrales con los que se validó")
    void conservaLosUmbrales() {
        generar(VALIDO, 1);
        jdbc.update("update umbral_regimen set clase_maximo = 15, norma = 'OTRA'");
        try {
            assertThat(api.get().uri("/api/cargas-horarias/1")).bodyJson()
                    .hasPathSatisfying("$.umbrales.claseMaximo", v -> assertThat(v).isEqualTo(20))
                    .hasPathSatisfying("$.norma", v -> assertThat(v).isEqualTo("ESPE-CA-RES-2026-017"));
        } finally {
            jdbc.update("update umbral_regimen set clase_maximo = 20, norma = 'ESPE-CA-RES-2026-017'");
        }
    }

    private MvcTestResult generar(long docenteId, long periodoId) {
        return enviar("/api/cargas-horarias",
                "{\"docenteId\": %d, \"periodoId\": %d}".formatted(docenteId, periodoId));
    }

    private void registrarDocente(String identificacion, String nombres, String relacion) {
        assertThat(enviar("/api/docentes", """
                {"identificacion": "%s", "nombres": "%s", "apellidos": "Pérez",
                 "relacionLaboral": "%s", "dedicacion": "TIEMPO_COMPLETO"}
                """.formatted(identificacion, nombres, relacion))).hasStatus(201);
    }

    private void registrarPeriodo(String codigo, String inicio, String fin) {
        assertThat(enviar("/api/periodos", """
                {"codigo": "%s", "nombre": "Periodo %s", "fechaInicio": "%s", "fechaFin": "%s"}
                """.formatted(codigo, codigo, inicio, fin))).hasStatus(201);
    }

    private MvcTestResult enviar(String ruta, String cuerpo) {
        return api.post().uri(ruta).contentType(MediaType.APPLICATION_JSON).content(cuerpo).exchange();
    }
}
