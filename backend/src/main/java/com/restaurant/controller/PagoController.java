package com.restaurant.controller;

import com.restaurant.dto.PagoDTO;
import com.restaurant.entity.Pago;
import com.restaurant.service.PagoService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/pagos")
@RequiredArgsConstructor
public class PagoController {

    private final PagoService pagoService;

    @PostMapping("/registrar")
    public ResponseEntity<Pago> registrarPago(@RequestBody PagoDTO dto) {
        Pago pago = pagoService.registrarPago(dto);
        return ResponseEntity.ok(pago);
    }

    @GetMapping("/pendientes")
    public ResponseEntity<List<Pago>> listarPendientes() {
        return ResponseEntity.ok(pagoService.listarPendientes());
    }

    @PutMapping("/{id}/estado")
    public ResponseEntity<Pago> actualizarEstado(
            @PathVariable Long id,
            @RequestParam String estado
    ) {
        return ResponseEntity.ok(pagoService.actualizarEstado(id, estado));
    }

    @PutMapping("/{id}/autorizar")
    public ResponseEntity<Pago> autorizarPago(
            @PathVariable Long id,
            @RequestParam boolean autorizado
    ) {
        Pago pago = pagoService.autorizarPago(id, autorizado);
        return ResponseEntity.ok(pago);
    }
}
