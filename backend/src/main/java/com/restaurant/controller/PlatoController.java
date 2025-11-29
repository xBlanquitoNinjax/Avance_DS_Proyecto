package com.restaurant.controller;

import com.restaurant.entity.Plato;
import com.restaurant.service.PlatoService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/platos")
@CrossOrigin(origins = "http://localhost:5173")
public class PlatoController {

    private final PlatoService platoService;

    public PlatoController(PlatoService platoService) {
        this.platoService = platoService;
    }

    // Para clientes (solo disponibles)
    @GetMapping("/disponibles")
    public ResponseEntity<List<Plato>> listarDisponibles() {
        return ResponseEntity.ok(platoService.listarDisponibles());
    }

    // Para admin (todos)
    @GetMapping
    public ResponseEntity<List<Plato>> listarTodos() {
        return ResponseEntity.ok(platoService.listarTodos());
    }

    @PostMapping
    public ResponseEntity<Plato> crear(@RequestBody Plato plato) {
        return ResponseEntity.ok(platoService.crear(plato));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Plato> actualizar(@PathVariable Long id,
                                            @RequestBody Plato plato) {
        return ResponseEntity.ok(platoService.actualizar(id, plato));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminar(@PathVariable Long id) {
        platoService.eliminar(id);
        return ResponseEntity.noContent().build();
    }
}
