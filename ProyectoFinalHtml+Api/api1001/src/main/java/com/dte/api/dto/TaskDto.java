package com.dte.api.dto;

import lombok.Data;

@Data
public class TaskDto {
    private Long id;
    private String title;
    private String description;
    private Boolean isCompleted;
    private Long userId; // Solo devolvemos el ID, no el objeto User entero
}