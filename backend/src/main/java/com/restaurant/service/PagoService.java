package com.restaurant.service;

import com.restaurant.entity.Pago;
import com.restaurant.dto.PagoDTO;

import java.util.List;

public interface PagoService {

    Pago registrarPago(PagoDTO dto);

    List<Pago> listarPendientes();

    Pago actualizarEstado(Long id, String estado);

    Pago autorizarPago(Long id, boolean autorizado);  // ← AGREGADO
}
