package ec.edu.espe.cargorex.cargahoraria;

import java.util.Optional;

/** Horas semanales de gestión asociadas al cargo. Su origen real está por decidir (P-04, S-01). */
public interface EntradaGestion {

    /** Vacío si no hay datos del docente en ese periodo, que no es lo mismo que 0 horas (S-04). */
    Optional<Integer> buscar(String identificacion, String codigoPeriodo);
}
