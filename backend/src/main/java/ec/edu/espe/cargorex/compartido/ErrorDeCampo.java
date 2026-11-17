package ec.edu.espe.cargorex.compartido;

/** Error de un campo concreto de la petición. */
public record ErrorDeCampo(String campo, String mensaje) {
}
