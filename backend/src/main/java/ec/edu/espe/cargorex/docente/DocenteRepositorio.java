package ec.edu.espe.cargorex.docente;

import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

interface DocenteRepositorio extends JpaRepository<Docente, Long> {

    Optional<Docente> findByIdentificacion(String identificacion);

    List<Docente> findAllByOrderByApellidosAscNombresAsc();
}
