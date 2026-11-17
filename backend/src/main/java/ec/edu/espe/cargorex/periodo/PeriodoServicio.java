package ec.edu.espe.cargorex.periodo;

import ec.edu.espe.cargorex.compartido.ConflictoException;
import ec.edu.espe.cargorex.compartido.RecursoNoEncontradoException;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional(readOnly = true)
public class PeriodoServicio {

    private final PeriodoRepositorio periodos;

    PeriodoServicio(PeriodoRepositorio periodos) {
        this.periodos = periodos;
    }

    public List<PeriodoAcademico> listar() {
        return periodos.findAllByOrderByFechaInicioDesc();
    }

    public PeriodoAcademico obtener(long id) {
        return periodos.findById(id)
                .orElseThrow(() -> new RecursoNoEncontradoException("No existe el periodo " + id));
    }

    @Transactional
    public PeriodoAcademico registrar(DatosPeriodo datos) {
        if (periodos.existsByCodigo(datos.codigo())) {
            throw new ConflictoException("Ya existe un periodo con el código " + datos.codigo());
        }
        return periodos.save(new PeriodoAcademico(
                datos.codigo(), datos.nombre(), datos.fechaInicio(), datos.fechaFin()));
    }
}
