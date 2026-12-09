package ec.edu.espe.cargorex.parametros;

import ec.edu.espe.cargorex.compartido.RecursoNoEncontradoException;
import ec.edu.espe.cargorex.compartido.RespuestasDeError;
import ec.edu.espe.cargorex.docente.Dedicacion;
import ec.edu.espe.cargorex.docente.Regimen;
import ec.edu.espe.cargorex.docente.RelacionLaboral;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import java.time.LocalDate;
import java.util.List;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@Tag(name = "Umbrales", description = "Límites de la carga por régimen y vigencia (RN-08)")
@RequestMapping("/api/umbrales")
class UmbralControlador {

    private final UmbralServicio servicio;

    UmbralControlador(UmbralServicio servicio) {
        this.servicio = servicio;
    }

    @GetMapping
    @Operation(operationId = "listarUmbrales", summary = "Lista todos los umbrales")
    List<RespuestaUmbral> listar() {
        return servicio.listar().stream().map(RespuestaUmbral::de).toList();
    }

    @GetMapping("/vigentes")
    @Operation(operationId = "obtenerUmbralesVigentes",
            summary = "Consulta los umbrales vigentes de un régimen en una fecha")
    @ApiResponse(responseCode = "200", description = "Correcto", useReturnTypeSchema = true)
    @RespuestasDeError.DatosNoValidos
    @RespuestasDeError.NoEncontrado
    RespuestaUmbral vigentes(@RequestParam RelacionLaboral relacionLaboral, @RequestParam Dedicacion dedicacion,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate fecha) {
        return servicio.buscarVigente(new Regimen(relacionLaboral, dedicacion), fecha)
                .map(RespuestaUmbral::de)
                .orElseThrow(() -> new RecursoNoEncontradoException(
                        "No hay umbrales vigentes para ese régimen el " + fecha));
    }
}
