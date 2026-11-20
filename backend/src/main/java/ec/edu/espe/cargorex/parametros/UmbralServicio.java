package ec.edu.espe.cargorex.parametros;

import ec.edu.espe.cargorex.docente.Regimen;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional(readOnly = true)
public class UmbralServicio {

    private final UmbralRepositorio umbrales;

    UmbralServicio(UmbralRepositorio umbrales) {
        this.umbrales = umbrales;
    }

    public List<UmbralRegimen> listar() {
        return umbrales.findAllByOrderByVigenteDesdeDescIdAsc();
    }

    /** Devuelve los umbrales vigentes en esa fecha, o vacío si no hay. Nunca supone valores (RN-08). */
    public Optional<UmbralRegimen> buscarVigente(Regimen regimen, LocalDate fecha) {
        return umbrales.buscarVigente(regimen.relacionLaboral(), regimen.dedicacion(), fecha);
    }
}
