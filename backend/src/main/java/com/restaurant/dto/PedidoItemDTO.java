package com.restaurant.dto;

import lombok.*;
import java.math.BigDecimal;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class PedidoItemDTO {
    private Long platoId;
    private Integer cantidad;
    private BigDecimal precioUnit;
}
