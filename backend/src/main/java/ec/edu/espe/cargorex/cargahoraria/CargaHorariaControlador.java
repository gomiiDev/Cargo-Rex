package ec.edu.espe.cargorex.cargahoraria;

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
@RequestMapping("/api/cargas-horarias")
class CargaHorariaControlador {

    private final CargaHorariaServicio servicio;

    CargaHorariaControlador(CargaHorariaServicio servicio) {
        this.servicio = servicio;
    }

    @PostMapping
    ResponseEntity<RespuestaCargaHoraria> generar(@Valid @RequestBody PeticionCargaHoraria peticion) {
        var generada = servicio.generar(peticion.docenteId(), peticion.periodoId());
        if (!generada.nueva()) {
            return ResponseEntity.ok(generada.carga());
        }
        var ubicacion = ServletUriComponentsBuilder.fromCurrentRequest().path("/{id}").build(generada.carga().id());
        return ResponseEntity.created(ubicacion).body(generada.carga());
    }

    @GetMapping
    List<RespuestaCargaHoraria> buscar(@RequestParam(required = false) Long docenteId,
            @RequestParam(required = false) Long periodoId) {
        return servicio.buscar(docenteId, periodoId);
    }

    @GetMapping("/{id}")
    RespuestaCargaHoraria obtener(@PathVariable long id) {
        return servicio.obtener(id);
    }
}
