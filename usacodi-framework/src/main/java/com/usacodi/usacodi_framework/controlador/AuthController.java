package com.usacodi.usacodi_framework.controlador;

import com.usacodi.usacodi_framework.modelo.Usuario;
import com.usacodi.usacodi_framework.repositorio.UsuarioRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

/**
 * Servicio Web REST encargado de gestionar el Registro y el Inicio de Sesión (Login)
 * para los usuarios del sistema USACODI.
 */
@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*") // Permite peticiones desde clientes externos (React, Postman, HTML)

public class AuthController {

    @Autowired
    private UsuarioRepository usuarioRepository;

   //Servicio Web para el INICIO DE SESIÓN (Autenticación).
    @PostMapping("/registro")
    public ResponseEntity<Map<String, Object>> registrarUsuario(@RequestBody Usuario nuevoUsuario) {
        Map<String, Object> respuesta = new HashMap<>();

        // Validación: Verificar que el correo y la contraseña no lleguen vacíos
        if (nuevoUsuario.getCorreo() == null || nuevoUsuario.getContrasena() == null) {
            respuesta.put("estado", "error");
            respuesta.put("mensaje", "Error en el registro: El usuario (correo) y la contraseña son obligatorios.");
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(respuesta);
        }

        // Validación: Evitar correos duplicados en la base de datos
        if (usuarioRepository.existsByCorreo(nuevoUsuario.getCorreo())) {
            respuesta.put("estado", "error");
            respuesta.put("mensaje", "Error en el registro: El correo electrónico ya se encuentra registrado.");
            return ResponseEntity.status(HttpStatus.CONFLICT).body(respuesta);
             }

        // Guardar el usuario en MySQL
        // Regla de seguridad: Todo autoregistro público recibe exclusivamente el rol de Usuario (2)
        // Solo un Administrador desde el panel interno puede asignar el rol 1
        nuevoUsuario.setIdRol(2);

        // Guardar el usuario en MySQL
        Usuario usuarioGuardado = usuarioRepository.save(nuevoUsuario);

      

        respuesta.put("estado", "ok");
        respuesta.put("mensaje", "Registro satisfactorio en USACODI.");
        respuesta.put("usuario", usuarioGuardado.getNombres() + " " + usuarioGuardado.getApellidos());

        return ResponseEntity.status(HttpStatus.CREATED).body(respuesta);
    }


      //Servicio Web para el INICIO DE SESIÓN (Autenticación).
    
    
     
    @PostMapping("/login")
    public ResponseEntity<Map<String, Object>> iniciarSesion(@RequestBody Map<String, String> credenciales) {
        Map<String, Object> respuesta = new HashMap<>();

        String correo = credenciales.get("correo");
        String contrasena = credenciales.get("contrasena");

        // Consulta en MySQL si existe un registro que coincida con ambos datos
        Optional<Usuario> usuarioEncontrado = usuarioRepository.findByCorreoAndContrasena(correo, contrasena);

        if (usuarioEncontrado.isPresent()) {
            // Caso 1: Credenciales válidas
            Usuario u = usuarioEncontrado.get();
            respuesta.put("estado", "ok");
            respuesta.put("mensaje", "Autenticación satisfactoria");
            respuesta.put("nombreUsuario", u.getNombres() + " " + u.getApellidos());
            respuesta.put("rol", u.getIdRol());
            return ResponseEntity.ok(respuesta);
        } else {
            // Caso 2: Usuario no existe o contraseña incorrecta
            respuesta.put("estado", "error");
            respuesta.put("mensaje", "Error en la autenticación");
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(respuesta);
        }
    }
}



 