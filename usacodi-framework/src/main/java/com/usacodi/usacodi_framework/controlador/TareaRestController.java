package com.usacodi.usacodi_framework.controlador;

import com.usacodi.usacodi_framework.modelo.Tarea;
import com.usacodi.usacodi_framework.repositorio.TareaRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/tareas")
@CrossOrigin(origins = "*")
public class TareaRestController {

    @Autowired
    private TareaRepository tareaRepository;

    @GetMapping
    public List<Tarea> listarTareas() {
        return tareaRepository.findAll();
    }

    @GetMapping("/prioridad/{prioridad}")
    public List<Tarea> listarPorPrioridad(@PathVariable String prioridad) {
        return tareaRepository.findByPrioridad(prioridad);
    }

    @PostMapping
    public ResponseEntity<Tarea> crearTarea(@RequestBody Tarea tarea) {
        return ResponseEntity.ok(tareaRepository.save(tarea));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Tarea> actualizarTarea(@PathVariable Integer id, @RequestBody Tarea detalles) {
        return tareaRepository.findById(id).map(t -> {
            t.setTitulo(detalles.getTitulo());
            t.setDescripcion(detalles.getDescripcion());
            t.setFechaAsignacion(detalles.getFechaAsignacion());
            t.setFechaFinalizacion(detalles.getFechaFinalizacion());
            t.setEstado(detalles.getEstado());
            t.setPrioridad(detalles.getPrioridad());
            t.setIdUsuario(detalles.getIdUsuario());
            return ResponseEntity.ok(tareaRepository.save(t));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, Boolean>> eliminarTarea(@PathVariable Integer id) {
        Map<String, Boolean> respuesta = new HashMap<>();
        try {
            tareaRepository.deleteById(id);
            respuesta.put("deleted", true);
            return ResponseEntity.ok(respuesta);
        } catch (Exception e) {
            respuesta.put("deleted", false);
            return ResponseEntity.badRequest().body(respuesta);
        }
    }
}
