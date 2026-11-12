package ec.edu.espe.cargorex.compartido;

/** El recurso pedido no existe. La API responde 404. */
public class RecursoNoEncontradoException extends RuntimeException {

    public RecursoNoEncontradoException(String mensaje) {
        super(mensaje);
    }
}
