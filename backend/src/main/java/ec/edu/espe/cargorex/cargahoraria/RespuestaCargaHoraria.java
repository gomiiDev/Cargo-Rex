package ec.edu.espe.cargorex.cargahoraria;

import ec.edu.espe.cargorex.docente.RespuestaDocente;
import ec.edu.espe.cargorex.parametros.Umbrales;
import ec.edu.espe.cargorex.periodo.RespuestaPeriodo;
import java.time.Instant;
import java.util.List;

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
