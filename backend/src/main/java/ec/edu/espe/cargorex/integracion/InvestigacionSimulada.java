package ec.edu.espe.cargorex.integracion;

import ec.edu.espe.cargorex.cargahoraria.EntradaInvestigacion;
import java.util.Optional;
import org.springframework.stereotype.Component;

@Component
class InvestigacionSimulada implements EntradaInvestigacion {

    private final DatosSimulados datos;

    InvestigacionSimulada(DatosSimulados datos) {
        this.datos = datos;
    }

    @Override
    public Optional<Integer> buscar(String identificacion, String codigoPeriodo) {
        return datos.buscar(identificacion, codigoPeriodo).map(DatosSimulados.Registro::investigacion);
    }
}
