package ec.edu.espe.cargorex.docente;

public record RespuestaDocente(Long id, String identificacion, String nombres, String apellidos,
        RelacionLaboral relacionLaboral, Dedicacion dedicacion) {

    public static RespuestaDocente de(Docente docente) {
        return new RespuestaDocente(docente.getId(), docente.getIdentificacion(), docente.getNombres(),
                docente.getApellidos(), docente.getRegimen().relacionLaboral(), docente.getRegimen().dedicacion());
    }
}
