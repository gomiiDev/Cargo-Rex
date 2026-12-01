package ec.edu.espe.cargorex.cargahoraria;

import jakarta.persistence.Embeddable;

/**
 * Horas semanales de un docente por actividad (RN-04). La docencia se divide en horas de clase y otras horas
 * de docencia porque los umbrales solo se aplican a las de clase (D-02).
 */
@Embeddable
public record HorasPorActividad(int clase, int otrasDocencia, int investigacion, int vinculacion, int gestion) {

    public HorasPorActividad {
        if (clase < 0 || otrasDocencia < 0 || investigacion < 0 || vinculacion < 0 || gestion < 0) {
            throw new IllegalArgumentException("Las horas no pueden ser negativas");
        }
    }

    public int total() {
        return clase + otrasDocencia + investigacion + vinculacion + gestion;
    }

    /** Indica si hay investigación, vinculación o gestión, lo que permite el mínimo reducido (RN-07). */
    public boolean tieneOtrasActividades() {
        return investigacion > 0 || vinculacion > 0 || gestion > 0;
    }
}
