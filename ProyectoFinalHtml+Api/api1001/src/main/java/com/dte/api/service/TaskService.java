package com.dte.api.service;


import com.dte.api.dto.TaskDto;
import com.dte.api.entity.Task;
import com.dte.api.entity.User;
import com.dte.api.repository.TaskRepository;
import com.dte.api.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class TaskService {

    @Autowired
    private TaskRepository taskRepository;

    @Autowired
    private UserRepository userRepository;

    // Crear tarea vinculada a un usuario
    public TaskDto createTask(Long userId, Task taskData) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));

        taskData.setUser(user); // Vinculación
        Task savedTask = taskRepository.save(taskData);
        return mapToDto(savedTask);
    }

    public List<TaskDto> getTasksByUserId(Long userId) {
        return taskRepository.findByUserId(userId).stream()
                .map(this::mapToDto)
                .collect(Collectors.toList());
    }
    
    public TaskDto updateTask(Long taskId, Task taskDetails) {
        Task task = taskRepository.findById(taskId)
                .orElseThrow(() -> new RuntimeException("Tarea no encontrada"));
        
        task.setTitle(taskDetails.getTitle());
        task.setDescription(taskDetails.getDescription());
        task.setIsCompleted(taskDetails.getIsCompleted());
        
        return mapToDto(taskRepository.save(task));
    }

    public void deleteTask(Long taskId) {
        taskRepository.deleteById(taskId);
    }

    // Método auxiliar para convertir Entidad a DTO
    private TaskDto mapToDto(Task task) {
        TaskDto dto = new TaskDto();
        dto.setId(task.getId());
        dto.setTitle(task.getTitle());
        dto.setDescription(task.getDescription());
        dto.setIsCompleted(task.getIsCompleted());
        dto.setUserId(task.getUser().getId());
        return dto;
    }
}