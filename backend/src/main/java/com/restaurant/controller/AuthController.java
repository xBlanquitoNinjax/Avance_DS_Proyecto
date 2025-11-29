package com.restaurant.controller;

import com.restaurant.entity.Usuario;
import com.restaurant.repository.UsuarioRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final UsuarioRepository usuarioRepository;

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> req) {

        String email = req.get("email");
        String password = req.get("password");

        Usuario usuario = usuarioRepository.findByEmail(email);

        if (usuario == null) {
            return ResponseEntity.status(401).body("Email incorrecto");
        }

        if (!usuario.getPassword().equals(password)) {
            return ResponseEntity.status(401).body("Contraseña incorrecta");
        }

        return ResponseEntity.ok(usuario);
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody Usuario u) {

        if (usuarioRepository.findByEmail(u.getEmail()) != null) {
            return ResponseEntity.badRequest().body("El email ya está registrado");
        }

        if (usuarioRepository.findByDni(u.getDni()) != null) {
            return ResponseEntity.badRequest().body("El DNI ya está registrado");
        }

        u.setTipoUsuario("CLIENTE");
        u.setRegistradoEn(LocalDateTime.now());

        usuarioRepository.save(u);

        return ResponseEntity.ok(u);
    }
}
