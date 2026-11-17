package ec.edu.espe.cargorex.periodo;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

interface PeriodoRepositorio extends JpaRepository<PeriodoAcademico, Long> {

    boolean existsByCodigo(String codigo);

    List<PeriodoAcademico> findAllByOrderByFechaInicioDesc();
}
