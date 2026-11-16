package ec.edu.espe.cargorex.docente;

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
@RequestMapping("/api/docentes")
class DocenteControlador {

    private final DocenteServicio servicio;

    DocenteControlador(DocenteServicio servicio) {
        this.servicio = servicio;
    }

    @GetMapping
    List<RespuestaDocente> listar() {
        return servicio.listar().stream().map(RespuestaDocente::de).toList();
    }

    @GetMapping("/{id}")
    RespuestaDocente obtener(@PathVariable long id) {
        return RespuestaDocente.de(servicio.obtener(id));
    }

    @PostMapping
    ResponseEntity<RespuestaDocente> registrar(@Valid @RequestBody DatosDocente datos) {
        var docente = RespuestaDocente.de(servicio.registrar(datos));
        var ubicacion = ServletUriComponentsBuilder.fromCurrentRequest().path("/{id}").build(docente.id());
        return ResponseEntity.created(ubicacion).body(docente);
    }

    @PutMapping("/{id}")
    RespuestaDocente actualizar(@PathVariable long id, @Valid @RequestBody DatosDocente datos) {
        return RespuestaDocente.de(servicio.actualizar(id, datos));
    }
}
