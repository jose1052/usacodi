package com.usacodi.usacodi_framework.controlador;

import com.usacodi.usacodi_framework.modelo.Usuario;
import com.usacodi.usacodi_framework.repositorio.UsuarioRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;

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
    public String guardarUsuario(@ModelAttribute("usuario") Usuario usuario, RedirectAttributes redirectAttributes) {
        try {
            usuarioRepository.save(usuario);
        } catch (DataIntegrityViolationException e) {
            redirectAttributes.addFlashAttribute("error", "No se pudo guardar: el correo ya existe o el rol no es válido");
        }
        return "redirect:/";
    }

    /**
     * Elimina un usuario según su identificador único.
     */
    @GetMapping("/eliminar/{id}")
    public String eliminarUsuario(@PathVariable("id") Integer id, RedirectAttributes redirectAttributes) {
        if (!usuarioRepository.existsById(id)) {
            redirectAttributes.addFlashAttribute("error", "Usuario no encontrado");
            return "redirect:/";
        }
        try {
            usuarioRepository.deleteById(id);
        } catch (DataIntegrityViolationException e) {
            redirectAttributes.addFlashAttribute("error", "No se puede eliminar: tiene registros asociados");
        }
        return "redirect:/";
    }
}
