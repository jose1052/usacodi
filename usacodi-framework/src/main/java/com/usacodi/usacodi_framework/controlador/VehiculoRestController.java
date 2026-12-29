package com.usacodi.usacodi_framework.controlador;

import com.usacodi.usacodi_framework.modelo.Vehiculo;
import com.usacodi.usacodi_framework.repositorio.VehiculoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/vehiculos")
@CrossOrigin(origins = "*")
public class VehiculoRestController {

    @Autowired
    private VehiculoRepository vehiculoRepository;

    @GetMapping
    public List<Vehiculo> listarVehiculos() {
        return vehiculoRepository.findAll();
    }

    @PostMapping
    public ResponseEntity<Vehiculo> registrarVehiculo(@RequestBody Vehiculo vehiculo) {
        return ResponseEntity.ok(vehiculoRepository.save(vehiculo));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Vehiculo> actualizarVehiculo(@PathVariable Integer id, @RequestBody Vehiculo detalles) {
        return vehiculoRepository.findById(id).map(v -> {
            v.setPlaca(detalles.getPlaca());
            v.setModelo(detalles.getModelo());
            v.setAnio(detalles.getAnio());
            v.setColor(detalles.getColor());
            v.setTipo(detalles.getTipo());
            v.setMarca(detalles.getMarca());
            v.setEstado(detalles.getEstado());
            v.setIdUsuario(detalles.getIdUsuario());
            return ResponseEntity.ok(vehiculoRepository.save(v));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, Boolean>> eliminarVehiculo(@PathVariable Integer id) {
        Map<String, Boolean> respuesta = new HashMap<>();
        if (!vehiculoRepository.existsById(id)) {
            respuesta.put("deleted", false);
            return ResponseEntity.notFound().build();
        }
        vehiculoRepository.deleteById(id);
        respuesta.put("deleted", true);
        return ResponseEntity.ok(respuesta);
    }
}
    