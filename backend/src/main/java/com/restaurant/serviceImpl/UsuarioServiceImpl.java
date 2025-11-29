package com.restaurant.serviceImpl;

import com.restaurant.entity.Usuario;
import com.restaurant.repository.UsuarioRepository;
import com.restaurant.service.UsuarioService;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
public class UsuarioServiceImpl implements UsuarioService {

    private final UsuarioRepository usuarioRepository;

    public UsuarioServiceImpl(UsuarioRepository usuarioRepository) {
        this.usuarioRepository = usuarioRepository;
    }

    @Override
    public Usuario registrar(Usuario usuario) {

        usuario.setRegistradoEn(LocalDateTime.now());
        usuario.setTipoUsuario("CLIENTE"); // por defecto

        return usuarioRepository.save(usuario);
    }

    @Override
    public Usuario login(String email, String password) {

        Usuario u = usuarioRepository.findByEmail(email);

        if (u == null) {
            return null;
        }

        if (!u.getPassword().equals(password)) {  // SE USA PASSWORD
            return null;
        }

        return u;
    }

    @Override
    public Usuario buscarPorDni(String dni) {
        return usuarioRepository.findByDni(dni);
    }
}
