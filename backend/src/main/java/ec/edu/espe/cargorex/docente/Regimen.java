package ec.edu.espe.cargorex.docente;

/** Combinación de relación laboral y dedicación. Determina los umbrales que se aplican al docente. */
public record Regimen(RelacionLaboral relacionLaboral, Dedicacion dedicacion) {
}
