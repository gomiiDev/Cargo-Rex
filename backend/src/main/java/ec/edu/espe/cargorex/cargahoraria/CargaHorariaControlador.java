package ec.edu.espe.cargorex.cargahoraria;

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
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;

@RestController
@Tag(name = "Cargas horarias", description = "Carga semanal de un docente en un periodo")
@RequestMapping("/api/cargas-horarias")
class CargaHorariaControlador {

    private final CargaHorariaServicio servicio;

    CargaHorariaControlador(CargaHorariaServicio servicio) {
        this.servicio = servicio;
    }

    @PostMapping
    @Operation(operationId = "generarCargaHoraria",
            summary = "Genera la carga de un docente en un periodo, o sustituye la que ya existe")
    @ApiResponse(responseCode = "201", useReturnTypeSchema = true,
            description = "Carga nueva. Puede no ser válida: vea `valida` e `incumplimientos`")
    @ApiResponse(responseCode = "200", description = "Sustituye a la carga anterior", useReturnTypeSchema = true)
    @RespuestasDeError.DatosNoValidos
    @RespuestasDeError.NoEncontrado
    @RespuestasDeError.NoProcesable
    ResponseEntity<RespuestaCargaHoraria> generar(@Valid @RequestBody PeticionCargaHoraria peticion) {
        var generada = servicio.generar(peticion.docenteId(), peticion.periodoId());
        if (!generada.nueva()) {
            return ResponseEntity.ok(generada.carga());
        }
        var ubicacion = ServletUriComponentsBuilder.fromCurrentRequest().path("/{id}").build(generada.carga().id());
        return ResponseEntity.created(ubicacion).body(generada.carga());
    }

    @GetMapping
    @Operation(operationId = "buscarCargasHorarias",
            summary = "Busca cargas por docente y por periodo. Los filtros son opcionales")
    @ApiResponse(responseCode = "200", description = "Correcto", useReturnTypeSchema = true)
    @RespuestasDeError.DatosNoValidos
    List<RespuestaCargaHoraria> buscar(@RequestParam(required = false) Long docenteId,
            @RequestParam(required = false) Long periodoId) {
        return servicio.buscar(docenteId, periodoId);
    }

    @GetMapping("/{id}")
    @Operation(operationId = "obtenerCargaHoraria", summary = "Consulta una carga")
    @ApiResponse(responseCode = "200", description = "Correcto", useReturnTypeSchema = true)
    @RespuestasDeError.DatosNoValidos
    @RespuestasDeError.NoEncontrado
    RespuestaCargaHoraria obtener(@PathVariable long id) {
        return servicio.obtener(id);
    }
}
