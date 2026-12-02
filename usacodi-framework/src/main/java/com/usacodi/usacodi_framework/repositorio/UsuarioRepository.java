
package com.usacodi.usacodi_framework.repositorio;

import com.usacodi.usacodi_framework.modelo.Usuario;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

/**
 * Repositorio JPA para gestionar las operaciones CRUD de la entidad Usuario en USACODI.por lo pronto.
 */
@Repository
public interface UsuarioRepository extends JpaRepository<Usuario, Integer> {
}
