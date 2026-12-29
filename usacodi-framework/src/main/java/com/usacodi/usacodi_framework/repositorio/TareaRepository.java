package com.usacodi.usacodi_framework.repositorio;

import com.usacodi.usacodi_framework.modelo.Tarea;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

/**
 * Repositorio JPA para operaciones CRUD sobre las tareas de USACODI.
 */
@Repository
public interface TareaRepository extends JpaRepository<Tarea, Integer> {
    // Permite consultar tareas según su prioridad.
    List<Tarea> findByPrioridad(String prioridad);
}
