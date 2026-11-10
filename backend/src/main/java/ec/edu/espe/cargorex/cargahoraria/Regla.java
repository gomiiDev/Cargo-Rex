package ec.edu.espe.cargorex.cargahoraria;

/** Reglas de docs/reglas-negocio.md que puede incumplir una carga horaria. */
public enum Regla {

    /** La suma de las actividades es exactamente la jornada semanal. */
    RN_03("RN-03"),
    /** Límites ordinarios de horas de clase. */
    RN_06("RN-06"),
    /** Límites de horas de clase cuando hay investigación, vinculación o gestión. */
    RN_07("RN-07");

    private final String codigo;

    Regla(String codigo) {
        this.codigo = codigo;
    }

    public String codigo() {
        return codigo;
    }
}
