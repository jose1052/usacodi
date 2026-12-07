package com.usacodi.usacodi_framework.controlador;

import com.usacodi.usacodi_framework.modelo.Usuario;
import com.usacodi.usacodi_framework.repositorio.UsuarioRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * API REST para conectar el formulario Frontend de USACODI con MySQL.
 */
@RestController
@RequestMapping("/api/usuarios")
@CrossOrigin(origins = "*")
public class UsuarioRestController {

    @Autowired
    private UsuarioRepository usuarioRepository;

    // 1. CONSULTAR TODOS LOS USUARIOS (GET)
    @GetMapping
    public List<Usuario> getAllUsuarios() {
        return usuarioRepository.findAll();
    }
        //  CONSULTAR UN USUARIO POR ID (GET)
        @GetMapping("/{id}")
        public ResponseEntity<Usuario> getUsuarioById(@PathVariable Integer id) {
            return usuarioRepository.findById(id)
                    .map(ResponseEntity::ok)
                    .orElse(ResponseEntity.notFound().build());
        }
    

    // 2. CREAR UN NUEVO USUARIO (POST)
    @PostMapping
    public ResponseEntity<Usuario> createUsuario(@RequestBody Usuario usuario) {
        Usuario nuevoUsuario = usuarioRepository.save(usuario);
        return ResponseEntity.ok(nuevoUsuario);
    }

    // 3. ACTUALIZAR UN USUARIO (PUT)
    @PutMapping("/{id}")
    public ResponseEntity<Usuario> updateUsuario(@PathVariable Integer id, @RequestBody Usuario usuarioDetails) {
        return usuarioRepository.findById(id).map(usuario -> {
            usuario.setNombres(usuarioDetails.getNombres());
            usuario.setApellidos(usuarioDetails.getApellidos());
            usuario.setEdad(usuarioDetails.getEdad());
            usuario.setDireccion(usuarioDetails.getDireccion());
            usuario.setCorreo(usuarioDetails.getCorreo());
            usuario.setContrasena(usuarioDetails.getContrasena());
            usuario.setTelefono(usuarioDetails.getTelefono());
            usuario.setIdRol(usuarioDetails.getIdRol());
            if (usuarioDetails.getFotos() != null && !usuarioDetails.getFotos().isEmpty()){
                usuario.setFotos(usuarioDetails.getFotos());
            }
            return ResponseEntity.ok(usuarioRepository.save(usuario));
        }).orElse(ResponseEntity.notFound().build());
    }

    // 4. ELIMINAR UN USUARIO (DELETE)
    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, Boolean>> deleteUsuario(@PathVariable Integer id) {
        Map<String, Boolean> response = new HashMap<>();
        try {
            usuarioRepository.deleteById(id);
            response.put("deleted", Boolean.TRUE);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            response.put("deleted", Boolean.FALSE);
            return ResponseEntity.badRequest().body(response);
        }
    }
}
