package ec.edu.espe.cargorex.parametros;

import ec.edu.espe.cargorex.docente.Dedicacion;
import ec.edu.espe.cargorex.docente.RelacionLaboral;
import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDate;

@Schema(example = """
        {"relacionLaboral": "TITULAR", "dedicacion": "TIEMPO_COMPLETO",
         "vigenteDesde": "2026-01-01", "vigenteHasta": "2026-12-31", "norma": "ESPE-CA-RES-2026-017",
         "umbrales": {"horasSemanales": 40, "claseMinimo": 8, "claseMinimoReducido": 3, "claseMaximo": 20}}""")
public record RespuestaUmbral(RelacionLaboral relacionLaboral, Dedicacion dedicacion, LocalDate vigenteDesde,
        LocalDate vigenteHasta, String norma, Umbrales umbrales) {

    static RespuestaUmbral de(UmbralRegimen umbral) {
        return new RespuestaUmbral(umbral.getRegimen().relacionLaboral(), umbral.getRegimen().dedicacion(),
                umbral.getVigenteDesde(), umbral.getVigenteHasta(), umbral.getNorma(), umbral.getUmbrales());
    }
}
