
package com.usacodi.usacodi_framework.repositorio;

import com.usacodi.usacodi_framework.modelo.Usuario;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;


import  java.util.Optional;
 
    // Busca un usuario por su correo electrónico y contraseña para validar el inicio de sesión.
     
   

@Repository
public interface UsuarioRepository extends JpaRepository<Usuario, Integer> {
    Optional<Usuario> findByCorreoAndContrasena(String correo, String contrasena);

    // Verifica si ya existe un usuario registrado con el mismo correo electrónico.
    boolean existsByCorreo(String correo);

}
    