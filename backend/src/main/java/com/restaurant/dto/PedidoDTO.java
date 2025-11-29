package com.restaurant.dto;

import lombok.*;

import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class PedidoDTO {
    private Long id;
    private Long usuarioId; // opcional en local
    private Long mesaId;    // null en delivery
    private String tipo;    // DELIVERY o LOCAL
    private String estado;
    private String observaciones;
    private List<PedidoItemDTO> items;
}
