package ec.edu.espe.cargorex.docente;

import io.swagger.v3.oas.annotations.media.Schema;

@Schema(example = """
        {"id": 1, "identificacion": "1700000009", "nombres": "Ana", "apellidos": "Pérez",
         "relacionLaboral": "TITULAR", "dedicacion": "TIEMPO_COMPLETO"}""")
public record RespuestaDocente(Long id, String identificacion, String nombres, String apellidos,
        RelacionLaboral relacionLaboral, Dedicacion dedicacion) {

    public static RespuestaDocente de(Docente docente) {
        return new RespuestaDocente(docente.getId(), docente.getIdentificacion(), docente.getNombres(),
                docente.getApellidos(), docente.getRegimen().relacionLaboral(), docente.getRegimen().dedicacion());
    }
}
