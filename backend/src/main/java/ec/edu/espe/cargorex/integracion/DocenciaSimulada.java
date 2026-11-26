package ec.edu.espe.cargorex.integracion;

import ec.edu.espe.cargorex.cargahoraria.EntradaDocencia;
import ec.edu.espe.cargorex.cargahoraria.HorasDocencia;
import java.util.Optional;
import org.springframework.stereotype.Component;

@Component
class DocenciaSimulada implements EntradaDocencia {

    private final DatosSimulados datos;

    DocenciaSimulada(DatosSimulados datos) {
        this.datos = datos;
    }

    @Override
    public Optional<HorasDocencia> buscar(String identificacion, String codigoPeriodo) {
        return datos.buscar(identificacion, codigoPeriodo)
                .map(DatosSimulados.Registro::docencia)
                .map(docencia -> new HorasDocencia(docencia.clase(), docencia.otras()));
    }
}
