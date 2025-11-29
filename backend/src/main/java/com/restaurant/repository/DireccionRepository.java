package com.restaurant.repository;

import com.restaurant.entity.Direccion;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface DireccionRepository extends JpaRepository<Direccion, Long> {
    List<Direccion> findByUsuarioIdAndActivoTrue(Long usuarioId);
}
