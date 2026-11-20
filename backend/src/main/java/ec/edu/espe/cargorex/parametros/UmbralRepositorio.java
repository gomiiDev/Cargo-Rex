package ec.edu.espe.cargorex.parametros;

import ec.edu.espe.cargorex.docente.Dedicacion;
import ec.edu.espe.cargorex.docente.RelacionLaboral;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

interface UmbralRepositorio extends JpaRepository<UmbralRegimen, Long> {

    @Query("""
            select u from UmbralRegimen u
            where u.relacionLaboral = :relacionLaboral and u.dedicacion = :dedicacion
              and :fecha between u.vigenteDesde and u.vigenteHasta
            """)
    Optional<UmbralRegimen> buscarVigente(RelacionLaboral relacionLaboral, Dedicacion dedicacion, LocalDate fecha);

    List<UmbralRegimen> findAllByOrderByVigenteDesdeDescIdAsc();
}
