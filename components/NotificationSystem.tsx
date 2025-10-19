import { useEffect } from 'react';
import { toast } from 'sonner@2.0.3';
import { Task } from './types';

interface NotificationSystemProps {
  tasks: Task[];
}

export function NotificationSystem({ tasks }: NotificationSystemProps) {
  // Check for tasks due soon
  useEffect(() => {
    const checkDueTasks = () => {
      const now = new Date();
      const twoDaysFromNow = new Date(now.getTime() + 2 * 24 * 60 * 60 * 1000);

      tasks.forEach((task) => {
        const dueDate = new Date(task.endDate);
        const timeDiff = dueDate.getTime() - now.getTime();
        const daysUntilDue = Math.ceil(timeDiff / (1000 * 3600 * 24));

        // Alert if task is due within 2 days and not completed
        if (daysUntilDue <= 2 && daysUntilDue >= 0 && task.status !== 'completed') {
          toast.warning('Tarea próxima a vencer', {
            description: `"${task.description}" vence el ${dueDate.toLocaleDateString('es-ES')}`,
            duration: 5000,
          });
        }
      });
    };

    // Check on mount
    checkDueTasks();

    // Check every hour
    const interval = setInterval(checkDueTasks, 60 * 60 * 1000);

    return () => clearInterval(interval);
  }, [tasks]);

  // Listen for mention events
  useEffect(() => {
    const handleMention = (event: CustomEvent) => {
      const { taskId, mentionedBy, username } = event.detail;
      
      toast.info('Te han mencionado', {
        description: `${mentionedBy} te mencionó en una tarea`,
        duration: 5000,
      });
    };

    window.addEventListener('taskMention' as any, handleMention);

    return () => {
      window.removeEventListener('taskMention' as any, handleMention);
    };
  }, []);

  return null;
}
