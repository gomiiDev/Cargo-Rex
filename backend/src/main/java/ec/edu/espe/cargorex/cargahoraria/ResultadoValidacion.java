package ec.edu.espe.cargorex.cargahoraria;

import java.util.List;

/** Resultado de validar una carga: es válida si no incumple ninguna regla. */
public record ResultadoValidacion(int total, List<Incumplimiento> incumplimientos) {

    public ResultadoValidacion {
        incumplimientos = List.copyOf(incumplimientos);
    }

    public boolean valida() {
        return incumplimientos.isEmpty();
    }
}
