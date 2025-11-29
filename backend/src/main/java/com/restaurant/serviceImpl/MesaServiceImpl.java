package com.restaurant.serviceImpl;

import com.restaurant.entity.Mesa;
import com.restaurant.repository.MesaRepository;
import com.restaurant.service.MesaService;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class MesaServiceImpl implements MesaService {

    private final MesaRepository mesaRepository;

    public MesaServiceImpl(MesaRepository mesaRepository) {
        this.mesaRepository = mesaRepository;
    }

    @Override
    public List<Mesa> listarTodas() {
        return mesaRepository.findAll();
    }

    @Override
    public List<Mesa> listarPorEstado(String estado) {
        return mesaRepository.findByEstado(estado);
    }

    @Override
    public Optional<Mesa> buscarPorId(Long id) {
        return mesaRepository.findById(id);
    }

    @Override
    public Mesa actualizarEstado(Long id, String estado) {
        Mesa mesa = mesaRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Mesa no encontrada"));

        mesa.setEstado(estado);
        return mesaRepository.save(mesa);
    }
}
