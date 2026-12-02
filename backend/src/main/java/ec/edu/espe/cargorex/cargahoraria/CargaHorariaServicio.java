package ec.edu.espe.cargorex.cargahoraria;

import ec.edu.espe.cargorex.compartido.NoProcesableException;
import ec.edu.espe.cargorex.compartido.RecursoNoEncontradoException;
import ec.edu.espe.cargorex.docente.Dedicacion;
import ec.edu.espe.cargorex.docente.Docente;
import ec.edu.espe.cargorex.docente.DocenteServicio;
import ec.edu.espe.cargorex.docente.Regimen;
import ec.edu.espe.cargorex.docente.RelacionLaboral;
import ec.edu.espe.cargorex.parametros.UmbralServicio;
import ec.edu.espe.cargorex.periodo.PeriodoAcademico;
import ec.edu.espe.cargorex.periodo.PeriodoServicio;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional(readOnly = true)
public class CargaHorariaServicio {

    private static final Regimen REGIMEN_ADMITIDO =
            new Regimen(RelacionLaboral.TITULAR, Dedicacion.TIEMPO_COMPLETO);

    private final DocenteServicio docentes;
    private final PeriodoServicio periodos;
    private final UmbralServicio umbrales;
    private final RecolectorHoras recolector;
    private final CargaHorariaRepositorio cargas;
    private final ValidadorCargaHoraria validador = new ValidadorCargaHoraria();

    CargaHorariaServicio(DocenteServicio docentes, PeriodoServicio periodos, UmbralServicio umbrales,
            RecolectorHoras recolector, CargaHorariaRepositorio cargas) {
        this.docentes = docentes;
        this.periodos = periodos;
        this.umbrales = umbrales;
        this.recolector = recolector;
        this.cargas = cargas;
    }

    /** Resultado de generar una carga: puede ser nueva o sustituir a la anterior del mismo periodo. */
    public record CargaGenerada(RespuestaCargaHoraria carga, boolean nueva) {
    }

    /**
     * Reúne las horas del docente, las valida con los umbrales vigentes al inicio del periodo y guarda el
     * resultado, aunque no sea válido. Nunca ajusta las horas recibidas (S-02).
     */
    @Transactional
    public CargaGenerada generar(long docenteId, long periodoId) {
        Docente docente = docentes.obtener(docenteId);
        PeriodoAcademico periodo = periodos.obtener(periodoId);
        if (!docente.getRegimen().equals(REGIMEN_ADMITIDO)) {
            throw new NoProcesableException("Solo se admiten docentes titulares a tiempo completo");
        }
        var umbral = umbrales.buscarVigente(docente.getRegimen(), periodo.getFechaInicio())
                .orElseThrow(() -> new NoProcesableException(
                        "No hay umbrales vigentes al inicio del periodo " + periodo.getCodigo()));
        var horas = recolector.reunir(docente.getIdentificacion(), periodo.getCodigo());
        var resultado = validador.validar(horas, umbral.getUmbrales());

        var anterior = cargas.findByDocenteIdAndPeriodoId(docenteId, periodoId);
        var carga = anterior.orElseGet(() -> new CargaHoraria(docente, periodo));
        carga.registrar(horas, umbral, resultado);
        return new CargaGenerada(RespuestaCargaHoraria.de(cargas.save(carga)), anterior.isEmpty());
    }

    /** Un filtro nulo no se aplica. */
    public List<RespuestaCargaHoraria> buscar(Long docenteId, Long periodoId) {
        return cargas.buscar(docenteId, periodoId).stream().map(RespuestaCargaHoraria::de).toList();
    }

    public RespuestaCargaHoraria obtener(long id) {
        return cargas.findById(id).map(RespuestaCargaHoraria::de)
                .orElseThrow(() -> new RecursoNoEncontradoException("No existe la carga horaria " + id));
    }
}
