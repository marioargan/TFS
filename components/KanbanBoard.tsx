import { useState, useCallback } from 'react';
import { DndProvider, useDrag, useDrop } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Task, TaskStatus, Role } from './types';
import { EditTaskModal } from './EditTaskModal';
import { CommentsDrawer } from './CommentsDrawer';
import { Button } from './ui/button';
import { Edit, MessageSquare } from 'lucide-react';

interface KanbanBoardProps {
  tasks: Task[];
  roles: Role[];
  onUpdateTask: (task: Task) => void;
}

const COLUMNS: { id: TaskStatus; title: string; color: string }[] = [
  { id: 'pending', title: 'PENDIENTE', color: 'bg-gray-400' },
  { id: 'in-progress', title: 'EN PROCESO', color: 'bg-blue-400' },
  { id: 'blocked', title: 'BLOQUEADO', color: 'bg-red-400' },
  { id: 'completed', title: 'COMPLETADO', color: 'bg-green-400' },
];

interface TaskCardProps {
  task: Task;
  onDrop: (task: Task, newStatus: TaskStatus) => void;
  onTaskClick: (task: Task) => void;
}

function TaskCard({ task, onDrop, onTaskClick }: TaskCardProps) {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: 'TASK',
    item: { id: task.id, task: task }, // Pasa una copia del objeto task
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
    canDrag: true, // Siempre permite arrastrar la tarea
  }), [task]); // Actualiza cuando task cambia

  const getTaskColor = (status: TaskStatus) => {
    switch (status) {
      case 'pending':
        return 'bg-gray-100 border-gray-300 dark:bg-gray-700 dark:border-gray-600';
      case 'in-progress':
        return 'bg-blue-100 border-blue-300 dark:bg-blue-900/30 dark:border-blue-600';
      case 'blocked':
        return 'bg-red-100 border-red-300 dark:bg-red-900/30 dark:border-red-600';
      case 'completed':
        return 'bg-green-100 border-green-300 dark:bg-green-900/30 dark:border-green-600';
      default:
        return 'bg-gray-100 border-gray-300 dark:bg-gray-700 dark:border-gray-600';
    }
  };

  return (
    <div
      ref={drag}
      onClick={(e) => {
        // Evita abrir el modal si se está arrastrando
        if (!isDragging) {
          onTaskClick(task);
        }
      }}
      className={`p-3 rounded-lg border-2 cursor-grab active:cursor-grabbing transition-all hover:shadow-lg hover:scale-[1.02] ${getTaskColor(
        task.status
      )} ${isDragging ? 'opacity-40 scale-95 rotate-2' : 'opacity-100'}`}
    >
      <p className="text-sm mb-2 line-clamp-2">{task.description}</p>
      <div className="flex items-center justify-between">
        <Badge variant="outline" className="text-xs">
          {task.assignedRole}
        </Badge>
        <span className="text-xs text-muted-foreground">
          {new Date(task.endDate).toLocaleDateString('es-ES', { day: '2-digit', month: 'short' })}
        </span>
      </div>
    </div>
  );
}

interface ColumnProps {
  column: { id: TaskStatus; title: string; color: string };
  tasks: Task[];
  onDrop: (task: Task, newStatus: TaskStatus) => void;
  onTaskClick: (task: Task) => void;
}

function Column({ column, tasks, onDrop, onTaskClick }: ColumnProps) {
  const [{ isOver, canDrop }, drop] = useDrop(() => ({
    accept: 'TASK',
    drop: (item: { id: string; task: Task }) => {
      // Permite mover a cualquier estado
      onDrop(item.task, column.id);
    },
    canDrop: () => true, // Siempre permite soltar tareas
    collect: (monitor) => ({
      isOver: monitor.isOver(),
      canDrop: monitor.canDrop(),
    }),
  }), [column.id, onDrop]); // Actualiza cuando cambia la columna o el handler

  const columnTasks = tasks.filter((task) => task.status === column.id);

  return (
    <div
      ref={drop}
      className={`flex-1 min-w-[250px] ${
        isOver && canDrop ? 'bg-blue-50 dark:bg-blue-900/20 ring-2 ring-blue-400' : ''
      } transition-all`}
    >
      <div className={`${column.color} text-white p-3 text-center flex items-center justify-center gap-2`}>
        <h3 className="text-sm">{column.title}</h3>
        <span className="text-xs opacity-90 bg-white/20 px-2 py-0.5 rounded-full">
          {columnTasks.length}
        </span>
      </div>
      <div className="p-3 space-y-3 min-h-[400px] max-h-[calc(100vh-400px)] overflow-y-auto bg-white dark:bg-gray-800 scrollbar-thin">
        {columnTasks.length === 0 ? (
          <div className="flex items-center justify-center h-32">
            <p className="text-sm text-muted-foreground text-center">
              Arrastra tareas aquí
            </p>
          </div>
        ) : (
          columnTasks.map((task) => (
            <TaskCard key={task.id} task={task} onDrop={onDrop} onTaskClick={onTaskClick} />
          ))
        )}
      </div>
    </div>
  );
}

export function KanbanBoard({ tasks, roles, onUpdateTask }: KanbanBoardProps) {
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [showEdit, setShowEdit] = useState(false);
  const [showComments, setShowComments] = useState(false);

  const handleDrop = useCallback((task: Task, newStatus: TaskStatus) => {
    // Solo actualiza si el estado es diferente para evitar renders innecesarios
    if (task.status !== newStatus) {
      // Log para debugging
      console.log(`Moviendo tarea "${task.description}" de ${task.status} a ${newStatus}`);
      
      // Crear una nueva copia del task con el nuevo estado
      const updatedTask: Task = { 
        ...task, 
        status: newStatus 
      };
      onUpdateTask(updatedTask);
    }
  }, [onUpdateTask]);

  const handleTaskClick = useCallback((task: Task) => {
    setSelectedTask(task);
    setShowEdit(true);
  }, []);

  const handleShowComments = useCallback(() => {
    setShowEdit(false);
    setShowComments(true);
  }, []);

  return (
    <DndProvider backend={HTML5Backend}>
      <Card>
        <CardHeader>
          <CardTitle>Tablero Kanban</CardTitle>
          <p className="text-sm text-muted-foreground">
            Arrastra tareas libremente entre columnas • Haz clic para editar • Sin límite de tareas por columna
          </p>
        </CardHeader>
        <CardContent className="p-0">
          <div className="flex gap-0 border-t overflow-x-auto">
            {COLUMNS.map((column) => (
              <Column
                key={column.id}
                column={column}
                tasks={tasks}
                onDrop={handleDrop}
                onTaskClick={handleTaskClick}
              />
            ))}
          </div>
        </CardContent>
      </Card>

      {selectedTask && showEdit && (
        <EditTaskModal
          open={showEdit}
          onOpenChange={(open) => {
            setShowEdit(open);
            if (!open) setSelectedTask(null);
          }}
          task={selectedTask}
          roles={roles}
          onUpdateTask={(updatedTask) => {
            onUpdateTask(updatedTask);
            setShowEdit(false);
            setSelectedTask(null);
          }}
          onShowComments={handleShowComments}
        />
      )}

      {selectedTask && showComments && (
        <CommentsDrawer
          open={showComments}
          onOpenChange={(open) => {
            setShowComments(open);
            if (!open) {
              setSelectedTask(null);
            }
          }}
          taskId={selectedTask.id}
        />
      )}
    </DndProvider>
  );
}
