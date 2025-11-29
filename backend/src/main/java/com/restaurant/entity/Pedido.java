package com.restaurant.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "pedidos")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Pedido {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // null si es local y no se logueó
    @ManyToOne
    @JoinColumn(name = "usuario_id")
    private Usuario usuario;

    // null si es delivery
    @ManyToOne
    @JoinColumn(name = "mesa_id")
    private Mesa mesa;

    @Column(nullable = false)
    private String tipo;  // DELIVERY o LOCAL

    private String estado; // EN_PREPARACION, EMPAQUETANDO, EN_CAMINO, COMPLETADO

    private LocalDateTime fecha = LocalDateTime.now();

    private String observaciones;

    @OneToMany(mappedBy = "pedido", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<PedidoItem> items;
}
