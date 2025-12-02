package com.dte.api.entity;

import jakarta.persistence.*;
import lombok.Data;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Data // Lombok genera Getters, Setters, ToString, etc.
@Entity
@Table(name = "users") // "user" es palabra reservada en SQL, mejor usar "users"
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY) // Mapea al SERIAL de Postgres
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false, unique = true)
    private String email;

    @Column(nullable = false)
    private String password;

    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    // Relación inversa: Un usuario tiene muchas tareas
    @OneToMany(mappedBy = "user", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<Task> tasks = new ArrayList<>();
}
