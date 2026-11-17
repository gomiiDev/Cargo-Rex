package ec.edu.espe.cargorex.docente;

import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class Docente {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String identificacion;
    private String nombres;
    private String apellidos;

    @Enumerated(EnumType.STRING)
    private RelacionLaboral relacionLaboral;

    @Enumerated(EnumType.STRING)
    private Dedicacion dedicacion;

    protected Docente() {
    }

    public Docente(String identificacion, String nombres, String apellidos, Regimen regimen) {
        actualizar(identificacion, nombres, apellidos, regimen);
    }

    public final void actualizar(String identificacion, String nombres, String apellidos, Regimen regimen) {
        this.identificacion = identificacion;
        this.nombres = nombres;
        this.apellidos = apellidos;
        this.relacionLaboral = regimen.relacionLaboral();
        this.dedicacion = regimen.dedicacion();
    }

    public Long getId() {
        return id;
    }

    public String getIdentificacion() {
        return identificacion;
    }

    public String getNombres() {
        return nombres;
    }

    public String getApellidos() {
        return apellidos;
    }

    public Regimen getRegimen() {
        return new Regimen(relacionLaboral, dedicacion);
    }
}
