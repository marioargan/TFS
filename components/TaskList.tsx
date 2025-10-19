import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Checkbox } from './ui/checkbox';
import { Edit, Trash2, MessageSquare } from 'lucide-react';
import { Task, Role } from './types';
import { EditTaskModal } from './EditTaskModal';
import { CommentsDrawer } from './CommentsDrawer';

interface TaskListProps {
  title: string;
  tasks: Task[];
  onUpdateTask: (task: Task) => void;
  onDeleteTask: (taskId: string) => void;
  roles: Role[];
}

export function TaskList({ title, tasks, onUpdateTask, onDeleteTask, roles }: TaskListProps) {
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [commentsTaskId, setCommentsTaskId] = useState<string | null>(null);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-gray-500';
      case 'in-progress':
        return 'bg-blue-500';
      case 'blocked':
        return 'bg-red-500';
      case 'completed':
        return 'bg-green-500';
      default:
        return 'bg-gray-500';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'pending':
        return 'Pendiente';
      case 'in-progress':
        return 'En Proceso';
      case 'blocked':
        return 'Bloqueado';
      case 'completed':
        return 'Completada';
      default:
        return status;
    }
  };

  const handleToggleComplete = (task: Task) => {
    onUpdateTask({
      ...task,
      status: task.status === 'completed' ? 'pending' : 'completed',
    });
  };

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>{title}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {tasks.length === 0 ? (
              <p className="text-muted-foreground text-center py-8">No hay tareas</p>
            ) : (
              tasks.map((task) => (
                <div
                  key={task.id}
                  className="flex items-start gap-3 p-4 border rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <Checkbox
                    checked={task.status === 'completed'}
                    onCheckedChange={() => handleToggleComplete(task)}
                    className="mt-1"
                  />
                  
                  <div className="flex-1 min-w-0">
                    <p className={task.status === 'completed' ? 'line-through text-muted-foreground' : ''}>
                      {task.description}
                    </p>
                    <div className="flex flex-wrap gap-2 mt-2">
                      <Badge variant="outline" className="text-xs">
                        {task.assignedRole}
                      </Badge>
                      <Badge className={`${getStatusColor(task.status)} text-white text-xs`}>
                        {getStatusLabel(task.status)}
                      </Badge>
                      <span className="text-xs text-muted-foreground">
                        {new Date(task.startDate).toLocaleDateString('es-ES')} - {new Date(task.endDate).toLocaleDateString('es-ES')}
                      </span>
                    </div>
                  </div>
                  
                  <div className="flex gap-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setCommentsTaskId(task.id)}
                    >
                      <MessageSquare className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setEditingTask(task)}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onDeleteTask(task.id)}
                      className="text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>

      {editingTask && (
        <EditTaskModal
          open={!!editingTask}
          onOpenChange={(open) => !open && setEditingTask(null)}
          task={editingTask}
          roles={roles}
          onUpdateTask={(updatedTask) => {
            onUpdateTask(updatedTask);
            setEditingTask(null);
          }}
        />
      )}

      {commentsTaskId && (
        <CommentsDrawer
          open={!!commentsTaskId}
          onOpenChange={(open) => !open && setCommentsTaskId(null)}
          taskId={commentsTaskId}
        />
      )}
    </>
  );
}
