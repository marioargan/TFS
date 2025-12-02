// URL de tu API en Docker
const API_URL = "http://localhost:8080/api";

// Estado de la aplicación
let currentUserId = null;
let currentTasks = [];

// Elementos del DOM - Pantallas
const loginScreen = document.getElementById("login-screen");
const dashboardScreen = document.getElementById("dashboard-screen");

// Elementos del DOM - Registro
const registerModal = document.getElementById("register-modal");
const btnOpenRegister = document.getElementById("btn-open-register");
const registerForm = document.getElementById("register-form");

// Elementos del DOM - Tareas
const pendingList = document.getElementById("pending-tasks");
const completedList = document.getElementById("completed-tasks");
const taskModal = document.getElementById("task-modal");
const taskForm = document.getElementById("task-form");

// ==========================================
// 1. SISTEMA DE LOGIN
// ==========================================
document.getElementById("login-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    
    const email = document.getElementById("login-email").value;
    const password = document.getElementById("login-pass").value;
    
    const loginData = { email, password };

    try {
        // Llamamos al nuevo endpoint /login
        const response = await fetch(`${API_URL}/users/login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(loginData)
        });

        if (response.ok) {
            const user = await response.json();
            currentUserId = user.id; // Guardamos el ID que nos devuelve la API
            
            // Actualizar interfaz
            document.getElementById("user-name-display").innerText = user.name;
            document.querySelector(".avatar").innerText = user.name.charAt(0).toUpperCase();
            
            // Cambiar pantalla
            loginScreen.classList.add("hidden");
            dashboardScreen.classList.remove("hidden");
            
            // Limpiar formulario
            document.getElementById("login-form").reset();
            
            // Cargar tareas del usuario logueado
            fetchTasks();
        } else {
            // Si el backend devuelve 401 (Error)
            alert("Credenciales incorrectas. Verifica tu email y contraseña.");
        }
    } catch (error) {
        console.error("Error conectando a la API:", error);
        alert("Error de conexión. Asegúrate de que Docker está corriendo.");
    }
});

// Logout
document.getElementById("btn-logout").addEventListener("click", (e) => {
    e.preventDefault();
    location.reload();
});

// ==========================================
// 2. SISTEMA DE REGISTRO (NUEVO)
// ==========================================

// Abrir modal
btnOpenRegister.addEventListener("click", (e) => {
    e.preventDefault();
    registerModal.classList.remove("hidden");
});

// Cerrar modal registro
document.querySelectorAll(".register-close").forEach(btn => {
    btn.addEventListener("click", () => registerModal.classList.add("hidden"));
});

// Enviar formulario registro
registerForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.getElementById("reg-name").value;
    const email = document.getElementById("reg-email").value;
    const password = document.getElementById("reg-pass").value;

    const newUserData = { name, email, password };

    try {
        const response = await fetch(`${API_URL}/users`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(newUserData)
        });

        if (response.ok) {
            const createdUser = await response.json();
            
            // Éxito
            registerModal.classList.add("hidden");
            registerForm.reset();

            // Mensaje importante con el ID
            alert(`¡Cuenta creada con éxito!\n\nTU ID DE ACCESO ES: ${createdUser.id}\n\nPor favor, úsalo para iniciar sesión.`);
            
            // Autorellenar login para facilitar
            document.getElementById("login-id").value = createdUser.id;
        } else {
            alert("Error al crear usuario. Es posible que el email ya exista.");
        }
    } catch (error) {
        console.error("Error registro:", error);
        alert("Error de conexión al registrar usuario.");
    }
});

// ==========================================
// 3. GESTIÓN DE TAREAS (CRUD)
// ==========================================

// Obtener tareas del servidor
async function fetchTasks() {
    try {
        const response = await fetch(`${API_URL}/tasks/user/${currentUserId}`);
        currentTasks = await response.json();
        renderTasks();
        updateStats();
    } catch (error) {
        console.error("Error cargando tareas:", error);
    }
}

// Pintar tareas en el Kanban
function renderTasks() {
    pendingList.innerHTML = "";
    completedList.innerHTML = "";

    currentTasks.forEach(task => {
        const taskCard = document.createElement("div");
        taskCard.className = `task-card ${task.isCompleted ? 'task-completed' : 'task-pending'}`;
        
        taskCard.innerHTML = `
            <h4>${task.title}</h4>
            <p style="font-size: 0.9rem; margin-top: 5px; color: #ccc;">${task.description || ''}</p>
            <div class="task-footer">
                <span><i class="far fa-calendar"></i> ID: ${task.id}</span>
                <div class="task-actions">
                    <i class="fas fa-edit" onclick="openEditModal(${task.id})"></i>
                    <i class="fas fa-trash" onclick="deleteTask(${task.id})"></i>
                    <i class="fas ${task.isCompleted ? 'fa-undo' : 'fa-check'}" 
                       onclick="toggleTaskStatus(${task.id}, ${!task.isCompleted})"
                       title="${task.isCompleted ? 'Marcar Pendiente' : 'Completar'}"></i>
                </div>
            </div>
        `;

        if (task.isCompleted) {
            completedList.appendChild(taskCard);
        } else {
            pendingList.appendChild(taskCard);
        }
    });
}

// Actualizar contadores
function updateStats() {
    const total = currentTasks.length;
    const completed = currentTasks.filter(t => t.isCompleted).length;
    const pending = total - completed;

    document.getElementById("stat-total").innerText = total;
    document.getElementById("stat-pending").innerText = pending;
    document.getElementById("stat-completed").innerText = completed;
    document.getElementById("count-pending").innerText = pending;
    document.getElementById("count-completed").innerText = completed;
}

// ==========================================
// 4. CREAR Y EDITAR TAREAS
// ==========================================

// Abrir modal Crear
document.getElementById("btn-open-modal").addEventListener("click", () => {
    document.getElementById("modal-title").innerText = "Nueva Tarea";
    document.getElementById("task-id").value = "";
    taskForm.reset();
    taskModal.classList.remove("hidden");
});

// Abrir modal Editar
window.openEditModal = (id) => {
    const task = currentTasks.find(t => t.id === id);
    if (!task) return;

    document.getElementById("modal-title").innerText = "Editar Tarea";
    document.getElementById("task-id").value = task.id;
    document.getElementById("task-title").value = task.title;
    document.getElementById("task-desc").value = task.description;
    document.getElementById("task-status").value = task.isCompleted.toString();
    
    taskModal.classList.remove("hidden");
};

// Cerrar modal tareas
document.querySelectorAll(".task-close").forEach(btn => {
    btn.addEventListener("click", () => taskModal.classList.add("hidden"));
});

// Guardar (POST o PUT)
taskForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    
    const taskId = document.getElementById("task-id").value;
    const title = document.getElementById("task-title").value;
    const description = document.getElementById("task-desc").value;
    const isCompleted = document.getElementById("task-status").value === "true";

    const taskData = { title, description, isCompleted };

    try {
        if (taskId) {
            // EDITAR (PUT)
            await fetch(`${API_URL}/tasks/${taskId}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(taskData)
            });
        } else {
            // CREAR (POST)
            await fetch(`${API_URL}/tasks/user/${currentUserId}`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(taskData)
            });
        }
        taskModal.classList.add("hidden");
        fetchTasks(); // Recargar tablero
    } catch (error) {
        console.error("Error guardando tarea:", error);
    }
});

// ==========================================
// 5. ACCIONES RÁPIDAS (Borrar / Toggle)
// ==========================================

window.deleteTask = async (id) => {
    if (!confirm("¿Seguro que quieres borrar esta tarea?")) return;
    try {
        await fetch(`${API_URL}/tasks/${id}`, { method: "DELETE" });
        fetchTasks();
    } catch (error) {
        console.error("Error borrando:", error);
    }
};

window.toggleTaskStatus = async (id, newStatus) => {
    const task = currentTasks.find(t => t.id === id);
    const updatedTask = { ...task, isCompleted: newStatus };
    
    try {
        await fetch(`${API_URL}/tasks/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(updatedTask)
        });
        fetchTasks();
    } catch (error) {
        console.error("Error actualizando estado:", error);
    }
};