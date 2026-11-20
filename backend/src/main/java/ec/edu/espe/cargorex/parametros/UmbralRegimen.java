package ec.edu.espe.cargorex.parametros;

import ec.edu.espe.cargorex.docente.Dedicacion;
import ec.edu.espe.cargorex.docente.Regimen;
import ec.edu.espe.cargorex.docente.RelacionLaboral;
import jakarta.persistence.Embedded;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import java.time.LocalDate;

/** Umbrales de un régimen entre dos fechas, ambas incluidas. Se añaden con migraciones de Flyway. */
@Entity
public class UmbralRegimen {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Enumerated(EnumType.STRING)
    private RelacionLaboral relacionLaboral;

    @Enumerated(EnumType.STRING)
    private Dedicacion dedicacion;

    private LocalDate vigenteDesde;
    private LocalDate vigenteHasta;
    private String norma;

    @Embedded
    private Umbrales umbrales;

    protected UmbralRegimen() {
    }

    public Regimen getRegimen() {
        return new Regimen(relacionLaboral, dedicacion);
    }

    public LocalDate getVigenteDesde() {
        return vigenteDesde;
    }

    public LocalDate getVigenteHasta() {
        return vigenteHasta;
    }

    public String getNorma() {
        return norma;
    }

    public Umbrales getUmbrales() {
        return umbrales;
    }
}
