package com.restaurant.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "usuarios")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Usuario {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String nombres;
    private String apellidoP;
    private String apellidoM;

    @Column(nullable = false, unique = true)
    private String email;

    @Column(nullable = false, unique = true)
    private String dni;

    private String telefono;

    // CAMPO QUE COINCIDE CON LA BD: password
    @Column(name = "password", nullable = false)
    private String password;

    private String tipoUsuario;

    private LocalDateTime registradoEn;
}
