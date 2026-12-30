package com.usacodi.usacodi_framework.repositorio;

import com.usacodi.usacodi_framework.modelo.Mensaje;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface MensajeRepository extends JpaRepository<Mensaje, Integer> {
    List<Mensaje> findByDestinatario(Integer destinatario);
    List<Mensaje> findByIdUsuario(Integer idUsuario);
}
