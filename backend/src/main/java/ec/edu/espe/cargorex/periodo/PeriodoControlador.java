package ec.edu.espe.cargorex.periodo;

import ec.edu.espe.cargorex.compartido.RespuestasDeError;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;

@RestController
@Tag(name = "Periodos académicos", description = "Periodos para los que se asigna la carga")
@RequestMapping("/api/periodos")
class PeriodoControlador {

    private final PeriodoServicio servicio;

    PeriodoControlador(PeriodoServicio servicio) {
        this.servicio = servicio;
    }

    @GetMapping
    @Operation(operationId = "listarPeriodos", summary = "Lista los periodos, del más reciente al más antiguo")
    List<RespuestaPeriodo> listar() {
        return servicio.listar().stream().map(RespuestaPeriodo::de).toList();
    }

    @GetMapping("/{id}")
    @Operation(operationId = "obtenerPeriodo", summary = "Consulta un periodo")
    @ApiResponse(responseCode = "200", description = "Correcto", useReturnTypeSchema = true)
    @RespuestasDeError.DatosNoValidos
    @RespuestasDeError.NoEncontrado
    RespuestaPeriodo obtener(@PathVariable long id) {
        return RespuestaPeriodo.de(servicio.obtener(id));
    }

    @PostMapping
    @Operation(operationId = "registrarPeriodo", summary = "Registra un periodo")
    @ApiResponse(responseCode = "201", description = "Registrado", useReturnTypeSchema = true)
    @RespuestasDeError.DatosNoValidos
    @RespuestasDeError.Conflicto
    ResponseEntity<RespuestaPeriodo> registrar(@Valid @RequestBody DatosPeriodo datos) {
        var periodo = RespuestaPeriodo.de(servicio.registrar(datos));
        var ubicacion = ServletUriComponentsBuilder.fromCurrentRequest().path("/{id}").build(periodo.id());
        return ResponseEntity.created(ubicacion).body(periodo);
    }
}
