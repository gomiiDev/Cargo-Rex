package ec.edu.espe.cargorex.cargahoraria;

import java.util.Optional;

/** Horas semanales aprobadas de vinculación con la sociedad (D-03). */
public interface EntradaVinculacion {

    /** Vacío si no hay datos del docente en ese periodo, que no es lo mismo que 0 horas (S-04). */
    Optional<Integer> buscar(String identificacion, String codigoPeriodo);
}
