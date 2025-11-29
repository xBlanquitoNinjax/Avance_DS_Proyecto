package com.restaurant.serviceImpl;

import com.restaurant.entity.Plato;
import com.restaurant.repository.PlatoRepository;
import com.restaurant.service.PlatoService;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class PlatoServiceImpl implements PlatoService {

    private final PlatoRepository platoRepository;

    public PlatoServiceImpl(PlatoRepository platoRepository) {
        this.platoRepository = platoRepository;
    }

    @Override
    public List<Plato> listarDisponibles() {
        return platoRepository.findByDisponibleTrue();
    }

    @Override
    public List<Plato> listarTodos() {
        return platoRepository.findAll();
    }

    @Override
    public Optional<Plato> buscarPorId(Long id) {
        return platoRepository.findById(id);
    }

    @Override
    public Plato crear(Plato plato) {
        return platoRepository.save(plato);
    }

    @Override
    public Plato actualizar(Long id, Plato plato) {
        Plato db = platoRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Plato no encontrado"));
        db.setNombre(plato.getNombre());
        db.setDescripcion(plato.getDescripcion());
        db.setPrecio(plato.getPrecio());
        db.setCategoria(plato.getCategoria());
        db.setImagenUrl(plato.getImagenUrl());
        db.setDisponible(plato.getDisponible());
        return platoRepository.save(db);
    }

    @Override
    public void eliminar(Long id) {
        platoRepository.deleteById(id);
    }
}
