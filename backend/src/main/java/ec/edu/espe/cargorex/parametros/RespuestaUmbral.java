package ec.edu.espe.cargorex.parametros;

import ec.edu.espe.cargorex.docente.Dedicacion;
import ec.edu.espe.cargorex.docente.RelacionLaboral;
import java.time.LocalDate;

public record RespuestaUmbral(RelacionLaboral relacionLaboral, Dedicacion dedicacion, LocalDate vigenteDesde,
        LocalDate vigenteHasta, String norma, Umbrales umbrales) {

    static RespuestaUmbral de(UmbralRegimen umbral) {
        return new RespuestaUmbral(umbral.getRegimen().relacionLaboral(), umbral.getRegimen().dedicacion(),
                umbral.getVigenteDesde(), umbral.getVigenteHasta(), umbral.getNorma(), umbral.getUmbrales());
    }
}
