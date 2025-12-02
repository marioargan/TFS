package com.dte.api.dto;

import lombok.Data;

@Data
public class UserDto {
    private Long id;
    private String name;
    private String email;
    // No incluimos password aquí por seguridad al devolver datos
    // Si necesitamos recibir password para crear, podríamos usar un UserCreateDto separado
    // Pero para este MVP, usaremos este mismo o la entidad en el Controller de entrada.
}
