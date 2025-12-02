package com.dte.api.repository;

import com.dte.api.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    boolean existsByEmail(String email);
    
    // NUEVO: Método para encontrar usuario por email
    Optional<User> findByEmail(String email);
}