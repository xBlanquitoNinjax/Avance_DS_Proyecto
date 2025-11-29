package com.restaurant.serviceImpl;

import com.restaurant.dto.PedidoDTO;
import com.restaurant.dto.PedidoItemDTO;
import com.restaurant.entity.*;
import com.restaurant.repository.*;
import com.restaurant.service.PedidoService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;

@Service
public class PedidoServiceImpl implements PedidoService {

    private final PedidoRepository pedidoRepository;
    private final UsuarioRepository usuarioRepository;
    private final MesaRepository mesaRepository;
    private final PlatoRepository platoRepository;
    private final PedidoItemRepository pedidoItemRepository;

    public PedidoServiceImpl(PedidoRepository pedidoRepository,
                             UsuarioRepository usuarioRepository,
                             MesaRepository mesaRepository,
                             PlatoRepository platoRepository,
                             PedidoItemRepository pedidoItemRepository) {
        this.pedidoRepository = pedidoRepository;
        this.usuarioRepository = usuarioRepository;
        this.mesaRepository = mesaRepository;
        this.platoRepository = platoRepository;
        this.pedidoItemRepository = pedidoItemRepository;
    }

    @Override
    @Transactional
    public Pedido crearPedido(PedidoDTO dto) {
        Pedido pedido = new Pedido();
        pedido.setTipo(dto.getTipo());
        pedido.setEstado("EN_PREPARACION");
        pedido.setObservaciones(dto.getObservaciones());

        if (dto.getUsuarioId() != null) {
            Usuario u = usuarioRepository.findById(dto.getUsuarioId())
                    .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));
            pedido.setUsuario(u);
        }

        if (dto.getMesaId() != null) {
            Mesa m = mesaRepository.findById(dto.getMesaId())
                    .orElseThrow(() -> new RuntimeException("Mesa no encontrada"));
            pedido.setMesa(m);
            m.setEstado("OCUPADA");
            mesaRepository.save(m);
        }

        Pedido pedidoGuardado = pedidoRepository.save(pedido);

        List<PedidoItem> items = new ArrayList<>();
        for (PedidoItemDTO itemDTO : dto.getItems()) {
            Plato plato = platoRepository.findById(itemDTO.getPlatoId())
                    .orElseThrow(() -> new RuntimeException("Plato no encontrado"));
            PedidoItem item = new PedidoItem();
            item.setPedido(pedidoGuardado);
            item.setPlato(plato);
            item.setCantidad(itemDTO.getCantidad());
            item.setPrecioUnit(itemDTO.getPrecioUnit());
            items.add(pedidoItemRepository.save(item));
        }

        pedidoGuardado.setItems(items);
        return pedidoGuardado;
    }

    @Override
    public Pedido actualizarEstado(Long id, String estado) {
        Pedido pedido = pedidoRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Pedido no encontrado"));
        pedido.setEstado(estado);
        return pedidoRepository.save(pedido);
    }

    @Override
    public List<Pedido> listarPorTipo(String tipo) {
        return pedidoRepository.findByTipo(tipo);
    }

    @Override
    public List<Pedido> listarTodos() {
        return pedidoRepository.findAll();
    }
}
