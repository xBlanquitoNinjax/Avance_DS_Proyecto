package com.restaurant.controller;

import com.restaurant.entity.Mesa;
import com.restaurant.entity.Pago;
import com.restaurant.entity.Pedido;
import com.restaurant.service.MesaService;
import com.restaurant.service.PagoService;
import com.restaurant.service.PedidoService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = "http://localhost:5173")
public class AdminController {

    private final MesaService mesaService;
    private final PedidoService pedidoService;
    private final PagoService pagoService;

    public AdminController(MesaService mesaService,
                           PedidoService pedidoService,
                           PagoService pagoService) {
        this.mesaService = mesaService;
        this.pedidoService = pedidoService;
        this.pagoService = pagoService;
    }

    @GetMapping("/mesas")
    public ResponseEntity<List<Mesa>> verTodasLasMesas() {
        return ResponseEntity.ok(mesaService.listarTodas());
    }

    @GetMapping("/pedidos/delivery")
    public ResponseEntity<List<Pedido>> pedidosDelivery() {
        return ResponseEntity.ok(pedidoService.listarPorTipo("DELIVERY"));
    }

    @GetMapping("/pedidos/local")
    public ResponseEntity<List<Pedido>> pedidosLocal() {
        return ResponseEntity.ok(pedidoService.listarPorTipo("LOCAL"));
    }

    @GetMapping("/pagos/pendientes")
    public ResponseEntity<List<Pago>> pagosPendientes() {
        return ResponseEntity.ok(pagoService.listarPendientes());
    }
}
