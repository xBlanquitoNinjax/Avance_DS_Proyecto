package com.restaurant.entity;

import jakarta.persistence.*;
import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "pagos")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Pago {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "pedido_id")
    private Pedido pedido;

    private String metodo;      // TARJETA, EFECTIVO, YAPE
    private String estado;      // PENDIENTE, PAGADO, RECHAZADO
    private BigDecimal monto;

    private LocalDateTime fecha = LocalDateTime.now();

    private Boolean autorizado = false; // admin confirma DNI en mesa
}
