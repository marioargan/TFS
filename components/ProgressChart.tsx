import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Task } from './types';

interface ProgressChartProps {
  tasks: Task[];
}

export function ProgressChart({ tasks }: ProgressChartProps) {
  const statusCounts = {
    pending: tasks.filter((t) => t.status === 'pending').length,
    'in-progress': tasks.filter((t) => t.status === 'in-progress').length,
    blocked: tasks.filter((t) => t.status === 'blocked').length,
    completed: tasks.filter((t) => t.status === 'completed').length,
  };

  const data = [
    {
      name: 'Tareas',
      Pendientes: statusCounts.pending,
      'En Proceso': statusCounts['in-progress'],
      Bloqueadas: statusCounts.blocked,
      Completadas: statusCounts.completed,
    },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Gráfica de Progreso</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="Pendientes" fill="#6b7280" />
            <Bar dataKey="En Proceso" fill="#3b82f6" />
            <Bar dataKey="Bloqueadas" fill="#ef4444" />
            <Bar dataKey="Completadas" fill="#22c55e" />
          </BarChart>
        </ResponsiveContainer>
        
        <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded bg-gray-500" />
            <span className="text-muted-foreground">Pendientes: {statusCounts.pending}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded bg-blue-500" />
            <span className="text-muted-foreground">En Proceso: {statusCounts['in-progress']}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded bg-red-500" />
            <span className="text-muted-foreground">Bloqueadas: {statusCounts.blocked}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded bg-green-500" />
            <span className="text-muted-foreground">Completadas: {statusCounts.completed}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
