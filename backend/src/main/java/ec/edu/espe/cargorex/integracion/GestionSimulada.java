package ec.edu.espe.cargorex.integracion;

import ec.edu.espe.cargorex.cargahoraria.EntradaGestion;
import java.util.Optional;
import org.springframework.stereotype.Component;

@Component
class GestionSimulada implements EntradaGestion {

    private final DatosSimulados datos;

    GestionSimulada(DatosSimulados datos) {
        this.datos = datos;
    }

    @Override
    public Optional<Integer> buscar(String identificacion, String codigoPeriodo) {
        return datos.buscar(identificacion, codigoPeriodo).map(DatosSimulados.Registro::gestion);
    }
}
