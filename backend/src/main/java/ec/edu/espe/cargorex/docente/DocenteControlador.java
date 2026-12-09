package ec.edu.espe.cargorex.docente;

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
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;

@RestController
@Tag(name = "Docentes", description = "Docentes y su régimen")
@RequestMapping("/api/docentes")
class DocenteControlador {

    private final DocenteServicio servicio;

    DocenteControlador(DocenteServicio servicio) {
        this.servicio = servicio;
    }

    @GetMapping
    @Operation(operationId = "listarDocentes", summary = "Lista los docentes por apellidos y nombres")
    List<RespuestaDocente> listar() {
        return servicio.listar().stream().map(RespuestaDocente::de).toList();
    }

    @GetMapping("/{id}")
    @Operation(operationId = "obtenerDocente", summary = "Consulta un docente")
    @ApiResponse(responseCode = "200", description = "Correcto", useReturnTypeSchema = true)
    @RespuestasDeError.DatosNoValidos
    @RespuestasDeError.NoEncontrado
    RespuestaDocente obtener(@PathVariable long id) {
        return RespuestaDocente.de(servicio.obtener(id));
    }

    @PostMapping
    @Operation(operationId = "registrarDocente", summary = "Registra un docente")
    @ApiResponse(responseCode = "201", description = "Registrado", useReturnTypeSchema = true)
    @RespuestasDeError.DatosNoValidos
    @RespuestasDeError.Conflicto
    ResponseEntity<RespuestaDocente> registrar(@Valid @RequestBody DatosDocente datos) {
        var docente = RespuestaDocente.de(servicio.registrar(datos));
        var ubicacion = ServletUriComponentsBuilder.fromCurrentRequest().path("/{id}").build(docente.id());
        return ResponseEntity.created(ubicacion).body(docente);
    }

    @PutMapping("/{id}")
    @Operation(operationId = "actualizarDocente", summary = "Actualiza todos los datos de un docente")
    @ApiResponse(responseCode = "200", description = "Correcto", useReturnTypeSchema = true)
    @RespuestasDeError.DatosNoValidos
    @RespuestasDeError.NoEncontrado
    @RespuestasDeError.Conflicto
    RespuestaDocente actualizar(@PathVariable long id, @Valid @RequestBody DatosDocente datos) {
        return RespuestaDocente.de(servicio.actualizar(id, datos));
    }
}
