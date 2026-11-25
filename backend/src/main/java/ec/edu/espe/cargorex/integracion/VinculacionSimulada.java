package ec.edu.espe.cargorex.integracion;

import ec.edu.espe.cargorex.cargahoraria.EntradaVinculacion;
import java.util.Optional;
import org.springframework.stereotype.Component;

@Component
class VinculacionSimulada implements EntradaVinculacion {

    private final DatosSimulados datos;

    VinculacionSimulada(DatosSimulados datos) {
        this.datos = datos;
    }

    @Override
    public Optional<Integer> buscar(String identificacion, String codigoPeriodo) {
        return datos.buscar(identificacion, codigoPeriodo).map(DatosSimulados.Registro::vinculacion);
    }
}
