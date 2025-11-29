package com.restaurant.dto;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MesaDTO {
    private Long id;
    private Integer numero;
    private Integer capacidad;
    private String ubicacion;
    private String estado;
}
