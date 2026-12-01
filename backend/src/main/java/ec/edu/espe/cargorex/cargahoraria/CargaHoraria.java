package ec.edu.espe.cargorex.cargahoraria;

import ec.edu.espe.cargorex.docente.Docente;
import ec.edu.espe.cargorex.parametros.UmbralRegimen;
import ec.edu.espe.cargorex.parametros.Umbrales;
import ec.edu.espe.cargorex.periodo.PeriodoAcademico;
import jakarta.persistence.CollectionTable;
import jakarta.persistence.ElementCollection;
import jakarta.persistence.Embedded;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OrderColumn;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;

/**
 * Carga de un docente en un periodo, sea válida o no (S-02). Guarda una copia de los umbrales y de la norma:
 * si después cambian, la carga conserva los que se usaron para validarla.
 */
@Entity
public class CargaHoraria {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    private Docente docente;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    private PeriodoAcademico periodo;

    @Embedded
    private HorasPorActividad horas;

    @Embedded
    private Umbrales umbrales;

    private String norma;

    @ElementCollection
    @CollectionTable(name = "carga_incumplimiento", joinColumns = @JoinColumn(name = "carga_id"))
    @OrderColumn(name = "orden")
    private List<Incumplimiento> incumplimientos = new ArrayList<>();

    private Instant generadaEn;

    protected CargaHoraria() {
    }

    CargaHoraria(Docente docente, PeriodoAcademico periodo) {
        this.docente = docente;
        this.periodo = periodo;
    }

    /** Sustituye el contenido de la carga por el de una nueva validación. */
    void registrar(HorasPorActividad horas, UmbralRegimen umbral, ResultadoValidacion resultado) {
        this.horas = horas;
        this.umbrales = umbral.getUmbrales();
        this.norma = umbral.getNorma();
        this.incumplimientos.clear();
        this.incumplimientos.addAll(resultado.incumplimientos());
        this.generadaEn = Instant.now();
    }

    public Long getId() {
        return id;
    }

    public Docente getDocente() {
        return docente;
    }

    public PeriodoAcademico getPeriodo() {
        return periodo;
    }

    public HorasPorActividad getHoras() {
        return horas;
    }

    public Umbrales getUmbrales() {
        return umbrales;
    }

    public String getNorma() {
        return norma;
    }

    public List<Incumplimiento> getIncumplimientos() {
        return List.copyOf(incumplimientos);
    }

    public boolean isValida() {
        return incumplimientos.isEmpty();
    }

    public Instant getGeneradaEn() {
        return generadaEn;
    }
}
