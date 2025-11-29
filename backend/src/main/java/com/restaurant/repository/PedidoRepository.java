package com.restaurant.repository;

import com.restaurant.entity.Pedido;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface PedidoRepository extends JpaRepository<Pedido, Long> {
    List<Pedido> findByTipo(String tipo);
    List<Pedido> findByMesaId(Long mesaId);
    List<Pedido> findByUsuarioId(Long usuarioId);
}
