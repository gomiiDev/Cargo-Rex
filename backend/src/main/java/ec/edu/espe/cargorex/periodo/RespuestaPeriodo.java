package ec.edu.espe.cargorex.periodo;

import java.time.LocalDate;

public record RespuestaPeriodo(Long id, String codigo, String nombre, LocalDate fechaInicio, LocalDate fechaFin) {

    public static RespuestaPeriodo de(PeriodoAcademico periodo) {
        return new RespuestaPeriodo(periodo.getId(), periodo.getCodigo(), periodo.getNombre(),
                periodo.getFechaInicio(), periodo.getFechaFin());
    }
}
