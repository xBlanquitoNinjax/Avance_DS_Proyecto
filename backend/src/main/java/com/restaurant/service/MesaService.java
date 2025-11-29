package com.restaurant.service;

import com.restaurant.entity.Mesa;

import java.util.List;
import java.util.Optional;

public interface MesaService {

    List<Mesa> listarTodas();

    List<Mesa> listarPorEstado(String estado);

    Optional<Mesa> buscarPorId(Long id);

    Mesa actualizarEstado(Long id, String estado);
}
