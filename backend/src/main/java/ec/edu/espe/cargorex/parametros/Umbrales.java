package ec.edu.espe.cargorex.parametros;

import jakarta.persistence.Embeddable;

/**
 * Límites de la carga horaria de un régimen en un periodo (RN-08).
 *
 * @param horasSemanales      total exacto que debe sumar la carga
 * @param claseMinimo         mínimo de horas de clase
 * @param claseMinimoReducido mínimo cuando hay investigación, vinculación o gestión (RN-07)
 * @param claseMaximo         máximo de horas de clase
 */
@Embeddable
public record Umbrales(int horasSemanales, int claseMinimo, int claseMinimoReducido, int claseMaximo) {

    public Umbrales {
        boolean coherentes = 0 <= claseMinimoReducido
                && claseMinimoReducido <= claseMinimo
                && claseMinimo <= claseMaximo
                && claseMaximo <= horasSemanales;
        if (!coherentes) {
            throw new IllegalArgumentException(
                    "Los umbrales deben cumplir 0 ≤ mínimo reducido ≤ mínimo ≤ máximo ≤ horas semanales");
        }
    }
}
