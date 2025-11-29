package com.restaurant.controller;

import com.restaurant.entity.Mesa;
import com.restaurant.service.MesaService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/mesas")
@CrossOrigin(origins = "http://localhost:5173")
public class MesaController {

    private final MesaService mesaService;

    public MesaController(MesaService mesaService) {
        this.mesaService = mesaService;
    }

    @GetMapping
    public ResponseEntity<List<Mesa>> listarTodas() {
        return ResponseEntity.ok(mesaService.listarTodas());
    }

    @GetMapping("/estado/{estado}")
    public ResponseEntity<List<Mesa>> listarPorEstado(@PathVariable String estado) {
        return ResponseEntity.ok(mesaService.listarPorEstado(estado));
    }

    @PutMapping("/{id}/estado")
    public ResponseEntity<Mesa> actualizarEstado(@PathVariable Long id,
                                                 @RequestParam String estado) {
        return ResponseEntity.ok(mesaService.actualizarEstado(id, estado));
    }
}
