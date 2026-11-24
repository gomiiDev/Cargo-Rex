package ec.edu.espe.cargorex.cargahoraria;

import java.util.Optional;

/** Horas semanales de docencia, ya calculadas (D-03). */
public interface EntradaDocencia {

    /** Vacío si no hay datos del docente en ese periodo, que no es lo mismo que 0 horas (S-04). */
    Optional<HorasDocencia> buscar(String identificacion, String codigoPeriodo);
}
