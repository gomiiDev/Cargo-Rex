package ec.edu.espe.cargorex.cargahoraria;

import ec.edu.espe.cargorex.compartido.NoProcesableException;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import org.springframework.stereotype.Component;

/** Reúne las horas de un docente de las cuatro entradas (RN-05). */
@Component
class RecolectorHoras {

    private final EntradaDocencia docencia;
    private final EntradaInvestigacion investigacion;
    private final EntradaVinculacion vinculacion;
    private final EntradaGestion gestion;

    RecolectorHoras(EntradaDocencia docencia, EntradaInvestigacion investigacion, EntradaVinculacion vinculacion,
            EntradaGestion gestion) {
        this.docencia = docencia;
        this.investigacion = investigacion;
        this.vinculacion = vinculacion;
        this.gestion = gestion;
    }

    /** Si falta el dato de alguna actividad no supone que sea 0: indica todas las que faltan (S-04). */
    HorasPorActividad reunir(String identificacion, String codigoPeriodo) {
        var horasDocencia = docencia.buscar(identificacion, codigoPeriodo);
        var horasInvestigacion = investigacion.buscar(identificacion, codigoPeriodo);
        var horasVinculacion = vinculacion.buscar(identificacion, codigoPeriodo);
        var horasGestion = gestion.buscar(identificacion, codigoPeriodo);

        List<String> faltan = new ArrayList<>();
        anotarSiFalta(horasDocencia, "docencia", faltan);
        anotarSiFalta(horasInvestigacion, "investigación", faltan);
        anotarSiFalta(horasVinculacion, "vinculación", faltan);
        anotarSiFalta(horasGestion, "gestión", faltan);
        if (!faltan.isEmpty()) {
            throw new NoProcesableException("No hay datos del docente %s en el periodo %s para: %s"
                    .formatted(identificacion, codigoPeriodo, String.join(", ", faltan)));
        }

        return new HorasPorActividad(horasDocencia.get().clase(), horasDocencia.get().otras(),
                horasInvestigacion.get(), horasVinculacion.get(), horasGestion.get());
    }

    private static void anotarSiFalta(Optional<?> horas, String actividad, List<String> faltan) {
        if (horas.isEmpty()) {
            faltan.add(actividad);
        }
    }
}
