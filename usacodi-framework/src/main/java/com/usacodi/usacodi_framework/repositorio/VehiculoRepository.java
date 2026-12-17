package com.usacodi.usacodi_framework.repositorio;

import com.usacodi.usacodi_framework.modelo.Vehiculo;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
@Repository
public interface VehiculoRepository extends JpaRepository<Vehiculo, Integer> {
}
