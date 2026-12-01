package ec.edu.espe.cargorex.cargahoraria;

import jakarta.persistence.Embeddable;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;

/** Regla que una carga no cumple, con un mensaje para quien la asigna. */
@Embeddable
public record Incumplimiento(@Enumerated(EnumType.STRING) Regla regla, String mensaje) {
}
