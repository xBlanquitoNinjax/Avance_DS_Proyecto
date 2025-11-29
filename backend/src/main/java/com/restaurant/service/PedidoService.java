package com.restaurant.service;

import com.restaurant.dto.PedidoDTO;
import com.restaurant.entity.Pedido;

import java.util.List;

public interface PedidoService {

    Pedido crearPedido(PedidoDTO dto);

    Pedido actualizarEstado(Long id, String estado);

    List<Pedido> listarPorTipo(String tipo);

    List<Pedido> listarTodos();
}
