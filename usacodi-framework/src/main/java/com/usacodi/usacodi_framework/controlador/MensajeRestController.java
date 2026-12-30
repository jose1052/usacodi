package com.usacodi.usacodi_framework.controlador;

import com.usacodi.usacodi_framework.modelo.Mensaje;
import com.usacodi.usacodi_framework.repositorio.MensajeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/mensajes")
@CrossOrigin(origins = "*")
public class MensajeRestController {

    @Autowired
    private MensajeRepository mensajeRepository;

    @GetMapping
    public List<Mensaje> listarMensajes() {
        return mensajeRepository.findAll();
    }

    @GetMapping("/recibidos/{destinatario}")
    public List<Mensaje> listarRecibidos(@PathVariable Integer destinatario) {
        return mensajeRepository.findByDestinatario(destinatario);
    }

    @PostMapping
    public ResponseEntity<Mensaje> enviarMensaje(@RequestBody Mensaje mensaje) {
        if (mensaje.getFechaEnvio() == null) {
            mensaje.setFechaEnvio(LocalDate.now());
        }
        return ResponseEntity.ok(mensajeRepository.save(mensaje));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Mensaje> actualizarMensaje(@PathVariable Integer id, @RequestBody Mensaje detalles) {
        return mensajeRepository.findById(id).map(m -> {
            m.setContenido(detalles.getContenido());
            m.setIdUsuario(detalles.getIdUsuario());
            m.setDestinatario(detalles.getDestinatario());
            return ResponseEntity.ok(mensajeRepository.save(m));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, Boolean>> eliminarMensaje(@PathVariable Integer id) {
        Map<String, Boolean> respuesta = new HashMap<>();
        try {
            mensajeRepository.deleteById(id);
            respuesta.put("deleted", true);
            return ResponseEntity.ok(respuesta);
        } catch (Exception e) {
            respuesta.put("deleted", false);
            return ResponseEntity.badRequest().body(respuesta);
        }
    }
}
