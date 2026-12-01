package ec.edu.espe.cargorex.cargahoraria;

import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

interface CargaHorariaRepositorio extends JpaRepository<CargaHoraria, Long> {

    Optional<CargaHoraria> findByDocenteIdAndPeriodoId(long docenteId, long periodoId);

    /** Un filtro nulo no se aplica. */
    @EntityGraph(attributePaths = {"docente", "periodo", "incumplimientos"})
    @Query("""
            select c from CargaHoraria c
            where (:docenteId is null or c.docente.id = :docenteId)
              and (:periodoId is null or c.periodo.id = :periodoId)
            order by c.periodo.fechaInicio desc, c.docente.apellidos, c.docente.nombres
            """)
    List<CargaHoraria> buscar(Long docenteId, Long periodoId);
}
