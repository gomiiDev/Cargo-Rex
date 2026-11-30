package ec.edu.espe.cargorex.compartido;

/** La petición es correcta, pero con los datos actuales no se puede completar. La API responde 422. */
public class NoProcesableException extends RuntimeException {

    public NoProcesableException(String mensaje) {
        super(mensaje);
    }
}
