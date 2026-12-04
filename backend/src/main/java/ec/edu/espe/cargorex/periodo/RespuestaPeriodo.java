package ec.edu.espe.cargorex.periodo;

import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDate;

@Schema(example = """
        {"id": 1, "codigo": "2026-2", "nombre": "Octubre 2026 - Febrero 2027",
         "fechaInicio": "2026-10-01", "fechaFin": "2027-02-28"}""")
public record RespuestaPeriodo(Long id, String codigo, String nombre, LocalDate fechaInicio, LocalDate fechaFin) {

    public static RespuestaPeriodo de(PeriodoAcademico periodo) {
        return new RespuestaPeriodo(periodo.getId(), periodo.getCodigo(), periodo.getNombre(),
                periodo.getFechaInicio(), periodo.getFechaFin());
    }
}
