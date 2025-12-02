-- =====================================================
-- LIMPIEZA
-- Borramos las tablas si existen para evitar errores al volver a crear
-- =====================================================
DROP TABLE IF EXISTS tasks;
DROP TABLE IF EXISTS users;

-- =====================================================
-- TABLA: USERS
-- =====================================================
CREATE TABLE users (
    id SERIAL PRIMARY KEY, -- SERIAL crea un entero que aumenta solo (1, 2, 3...)
    name VARCHAR(100) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- =====================================================
-- TABLA: TASKS
-- =====================================================
CREATE TABLE tasks (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL, -- Debe ser INTEGER para coincidir con el ID de usuarios
    title VARCHAR(255) NOT NULL,
    description TEXT,
    is_completed BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    
    -- Relación: Vincula esta tarea con el ID de la tabla users
    CONSTRAINT fk_user FOREIGN KEY (user_id) 
        REFERENCES users(id) ON DELETE CASCADE
);

-- =====================================================
-- DATOS DE PRUEBA
-- No hace falta especificar el 'id', la base de datos lo pone sola
-- =====================================================

-- 1. Crear un usuario (Recibirá automáticamente el ID: 1)
INSERT INTO users (name, email, password) 
VALUES ('Usuario Demo', 'demo@test.com', 'password123');

-- 2. Crear tareas para el usuario con ID 1
INSERT INTO tasks (user_id, title, description, is_completed) 
VALUES 
(1, 'Configurar proyecto', 'Instalar dependencias de Node.js', TRUE),
(1, 'Crear base de datos', 'Ejecutar script SQL', FALSE);
