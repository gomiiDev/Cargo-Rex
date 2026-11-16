package ec.edu.espe.cargorex.docente;

import ec.edu.espe.cargorex.compartido.ConflictoException;
import ec.edu.espe.cargorex.compartido.RecursoNoEncontradoException;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional(readOnly = true)
public class DocenteServicio {

    private final DocenteRepositorio docentes;

    DocenteServicio(DocenteRepositorio docentes) {
        this.docentes = docentes;
    }

    public List<Docente> listar() {
        return docentes.findAllByOrderByApellidosAscNombresAsc();
    }

    public Docente obtener(long id) {
        return docentes.findById(id)
                .orElseThrow(() -> new RecursoNoEncontradoException("No existe el docente " + id));
    }

    @Transactional
    public Docente registrar(DatosDocente datos) {
        comprobarIdentificacion(datos.identificacion(), null);
        return docentes.save(new Docente(datos.identificacion(), datos.nombres(), datos.apellidos(), datos.regimen()));
    }

    @Transactional
    public Docente actualizar(long id, DatosDocente datos) {
        Docente docente = obtener(id);
        comprobarIdentificacion(datos.identificacion(), id);
        docente.actualizar(datos.identificacion(), datos.nombres(), datos.apellidos(), datos.regimen());
        return docente;
    }

    private void comprobarIdentificacion(String identificacion, Long idPropio) {
        docentes.findByIdentificacion(identificacion)
                .filter(otro -> !otro.getId().equals(idPropio))
                .ifPresent(otro -> {
                    throw new ConflictoException("Ya existe un docente con la identificación " + identificacion);
                });
    }
}
