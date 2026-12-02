package com.usacodi.usacodi_framework.controlador;

import com.usacodi.usacodi_framework.modelo.Usuario;
import com.usacodi.usacodi_framework.repositorio.UsuarioRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

/**
 * Controlador web encargado de gestionar las peticiones HTTP del módulo de usuarios en USACODI.
 */
@Controller
public class UsuarioController {

    @Autowired
    private UsuarioRepository usuarioRepository;

    /**
     * Carga la vista principal con el formulario de registro y la tabla de usuarios.
     */
    @GetMapping("/")
    public String listarUsuarios(Model model) {
        model.addAttribute("usuarios", usuarioRepository.findAll());
        model.addAttribute("usuario", new Usuario());
        return "usuarios";
    }

    /**
     * Guarda o actualiza un usuario en la base de datos desde el formulario HTML.
     */
    @PostMapping("/guardar")
    public String guardarUsuario(@ModelAttribute("usuario") Usuario usuario) {
        usuarioRepository.save(usuario);
        return "redirect:/";
    }

    /**
     * Elimina un usuario según su identificador único.
     */
    @GetMapping("/eliminar/{id}")
    public String eliminarUsuario(@PathVariable("id") Integer id) {
        usuarioRepository.deleteById(id);
        return "redirect:/";
    }
}
