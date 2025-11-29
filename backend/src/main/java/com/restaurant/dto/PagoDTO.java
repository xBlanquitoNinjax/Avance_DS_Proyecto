package com.restaurant.dto;

import lombok.*;

import java.math.BigDecimal;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class PagoDTO {
    private Long pedidoId;
    private String metodo;
    private BigDecimal monto;
}

