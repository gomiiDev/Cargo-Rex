package ec.edu.espe.cargorex.cargahoraria;

/** Regla que una carga no cumple, con un mensaje para quien la asigna. */
public record Incumplimiento(Regla regla, String mensaje) {
}
