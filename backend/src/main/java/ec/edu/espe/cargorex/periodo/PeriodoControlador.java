package ec.edu.espe.cargorex.periodo;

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
@RequestMapping("/api/periodos")
class PeriodoControlador {

    private final PeriodoServicio servicio;

    PeriodoControlador(PeriodoServicio servicio) {
        this.servicio = servicio;
    }

    @GetMapping
    List<RespuestaPeriodo> listar() {
        return servicio.listar().stream().map(RespuestaPeriodo::de).toList();
    }

    @GetMapping("/{id}")
    RespuestaPeriodo obtener(@PathVariable long id) {
        return RespuestaPeriodo.de(servicio.obtener(id));
    }

    @PostMapping
    ResponseEntity<RespuestaPeriodo> registrar(@Valid @RequestBody DatosPeriodo datos) {
        var periodo = RespuestaPeriodo.de(servicio.registrar(datos));
        var ubicacion = ServletUriComponentsBuilder.fromCurrentRequest().path("/{id}").build(periodo.id());
        return ResponseEntity.created(ubicacion).body(periodo);
    }
}
