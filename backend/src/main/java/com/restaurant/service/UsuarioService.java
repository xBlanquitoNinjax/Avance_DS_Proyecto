package com.restaurant.service;

import com.restaurant.entity.Usuario;

public interface UsuarioService {

    Usuario registrar(Usuario usuario);

    Usuario login(String email, String password);

    Usuario buscarPorDni(String dni);
}
