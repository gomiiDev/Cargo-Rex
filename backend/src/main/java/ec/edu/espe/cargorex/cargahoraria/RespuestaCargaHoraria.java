package ec.edu.espe.cargorex.cargahoraria;

import ec.edu.espe.cargorex.docente.RespuestaDocente;
import ec.edu.espe.cargorex.parametros.Umbrales;
import ec.edu.espe.cargorex.periodo.RespuestaPeriodo;
import io.swagger.v3.oas.annotations.media.Schema;
import java.time.Instant;
import java.util.List;

@Schema(example = """
        {"id": 1,
         "docente": {"id": 1, "identificacion": "1700000009", "nombres": "Ana", "apellidos": "Pérez",
                     "relacionLaboral": "TITULAR", "dedicacion": "TIEMPO_COMPLETO"},
         "periodo": {"id": 1, "codigo": "2026-2", "nombre": "Octubre 2026 - Febrero 2027",
                     "fechaInicio": "2026-10-01", "fechaFin": "2027-02-28"},
         "horas": {"clase": 10, "otrasDocencia": 10, "investigacion": 19, "vinculacion": 0, "gestion": 0},
         "total": 39, "valida": false,
         "incumplimientos": [{"regla": "RN-03", "mensaje": "Falta 1 hora para llegar a 40"}],
         "norma": "ESPE-CA-RES-2026-017",
         "umbrales": {"horasSemanales": 40, "claseMinimo": 8, "claseMinimoReducido": 3, "claseMaximo": 20},
         "generadaEn": "2026-12-09T15:04:05Z"}""")
public record RespuestaCargaHoraria(Long id, RespuestaDocente docente, RespuestaPeriodo periodo,
        HorasPorActividad horas, int total, boolean valida, List<ReglaIncumplida> incumplimientos, String norma,
        Umbrales umbrales, Instant generadaEn) {

    public record ReglaIncumplida(String regla, String mensaje) {
    }

    static RespuestaCargaHoraria de(CargaHoraria carga) {
        var incumplimientos = carga.getIncumplimientos().stream()
                .map(i -> new ReglaIncumplida(i.regla().codigo(), i.mensaje()))
                .toList();
        return new RespuestaCargaHoraria(carga.getId(), RespuestaDocente.de(carga.getDocente()),
                RespuestaPeriodo.de(carga.getPeriodo()), carga.getHoras(), carga.getHoras().total(),
                carga.isValida(), incumplimientos, carga.getNorma(), carga.getUmbrales(), carga.getGeneradaEn());
    }
}
