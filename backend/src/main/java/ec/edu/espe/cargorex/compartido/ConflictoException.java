package ec.edu.espe.cargorex.compartido;

/** La petición contradice datos ya guardados, por ejemplo un identificador repetido. La API responde 409. */
public class ConflictoException extends RuntimeException {

    public ConflictoException(String mensaje) {
        super(mensaje);
    }
}
