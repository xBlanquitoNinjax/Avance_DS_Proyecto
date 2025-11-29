package com.restaurant.service;

import com.restaurant.entity.Plato;

import java.util.List;
import java.util.Optional;

public interface PlatoService {
    List<Plato> listarDisponibles();
    List<Plato> listarTodos();
    Optional<Plato> buscarPorId(Long id);
    Plato crear(Plato plato);
    Plato actualizar(Long id, Plato plato);
    void eliminar(Long id);
}
