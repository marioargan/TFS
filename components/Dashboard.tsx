import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Button } from './ui/button';
import { Plus, Settings } from 'lucide-react';
import { TaskList } from './TaskList';
import { TeamMembers } from './TeamMembers';
import { ProgressChart } from './ProgressChart';
import { AddTaskModal } from './AddTaskModal';
import { RoleManagementModal } from './RoleManagementModal';
import { AddMemberModal } from './AddMemberModal';
import { TimeClockWidget } from './TimeClockWidget';
import { KanbanBoard } from './KanbanBoard';
import { TeamsManagement } from './TeamsManagement';
import { NotificationSystem } from './NotificationSystem';
import { Task, TeamMember, Role, Team, Project } from './types';

interface DashboardProps {
  user: {
    name: string;
    email: string;
  };
  project: Project | null;
}

export function Dashboard({ user, project }: DashboardProps) {
  const [showAddTask, setShowAddTask] = useState(false);
  const [showRoleManagement, setShowRoleManagement] = useState(false);
  const [showAddMember, setShowAddMember] = useState(false);
  const [activeTab, setActiveTab] = useState('kanban');

  const generateTeamCode = () => {
    const timestamp = Date.now().toString(36).toUpperCase();
    const random = Math.random().toString(36).substring(2, 6).toUpperCase();
    return `TEAM-${timestamp}-${random}`;
  };

  const [tasks, setTasks] = useState<Task[]>([
    {
      id: '1',
      description: 'Diseñar la interfaz de usuario principal',
      assignedRole: 'Designer',
      status: 'in-progress',
      startDate: '2025-01-15',
      endDate: '2025-01-25',
      teamId: '1',
    },
    {
      id: '2',
      description: 'Implementar autenticación de usuarios',
      assignedRole: 'Developer',
      status: 'completed',
      startDate: '2025-01-10',
      endDate: '2025-01-20',
      teamId: '1',
    },
    {
      id: '3',
      description: 'Configurar base de datos',
      assignedRole: 'Developer',
      status: 'blocked',
      startDate: '2025-01-18',
      endDate: '2025-01-28',
      teamId: '1',
    },
    {
      id: '4',
      description: 'Crear documentación del proyecto',
      assignedRole: 'Manager',
      status: 'pending',
      startDate: '2025-01-20',
      endDate: '2025-02-05',
      teamId: '1',
    },
    {
      id: '5',
      description: 'Instalar plugins de analytics',
      assignedRole: 'Developer',
      status: 'pending',
      startDate: '2025-01-22',
      endDate: '2025-02-01',
      teamId: '1',
    },
    {
      id: '6',
      description: 'Actualizar diseño de invoice',
      assignedRole: 'Designer',
      status: 'in-progress',
      startDate: '2025-01-23',
      endDate: '2025-02-03',
      teamId: '1',
    },
  ]);

  const [teams, setTeams] = useState<Team[]>([
    {
      id: '1',
      name: 'Equipo Principal',
      code: project?.code || 'MAIN-001',
      isMainTeam: true,
    },
  ]);

  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([
    { id: '1', name: 'Juan Pérez', email: 'juan.perez@proyecto.com', role: 'Jefe de Equipo', teamId: '1' },
    { id: '2', name: 'María García', email: 'maria.garcia@proyecto.com', role: 'Developer', teamId: '1' },
    { id: '3', name: 'Carlos López', email: 'carlos.lopez@proyecto.com', role: 'Designer', teamId: '1' },
    { id: '4', name: 'Ana Martínez', email: 'ana.martinez@proyecto.com', role: 'Manager', teamId: '1' },
  ]);

  const [roles, setRoles] = useState<Role[]>([
    {
      id: '1',
      name: 'Jefe de Equipo',
      permissions: {
        createTask: true,
        deleteTask: true,
        archiveTask: true,
        modifyRoles: true,
        validateTask: true,
      },
    },
    {
      id: '2',
      name: 'Manager',
      permissions: {
        createTask: true,
        deleteTask: false,
        archiveTask: true,
        modifyRoles: false,
        validateTask: true,
      },
    },
    {
      id: '3',
      name: 'Developer',
      permissions: {
        createTask: true,
        deleteTask: false,
        archiveTask: false,
        modifyRoles: false,
        validateTask: false,
      },
    },
    {
      id: '4',
      name: 'Designer',
      permissions: {
        createTask: true,
        deleteTask: false,
        archiveTask: false,
        modifyRoles: false,
        validateTask: false,
      },
    },
  ]);

  const handleAddTask = (task: Omit<Task, 'id'>) => {
    const newTask: Task = {
      ...task,
      id: Date.now().toString(),
    };
    setTasks((prevTasks) => [...prevTasks, newTask]);
    setShowAddTask(false);
  };

  const handleUpdateTask = (updatedTask: Task) => {
    setTasks((prevTasks) => 
      prevTasks.map((task) => (task.id === updatedTask.id ? updatedTask : task))
    );
  };

  const handleDeleteTask = (taskId: string) => {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== taskId));
  };

  const handleUpdateMemberRole = (memberId: string, newRole: string) => {
    setTeamMembers((prevMembers) =>
      prevMembers.map((member) =>
        member.id === memberId ? { ...member, role: newRole } : member
      )
    );
  };

  const handleAddMember = (member: Omit<TeamMember, 'id'>) => {
    const newMember: TeamMember = {
      ...member,
      id: Date.now().toString(),
      name: member.email.split('@')[0],
      teamId: teams[0].id,
    };
    setTeamMembers((prevMembers) => [...prevMembers, newMember]);
  };

  const handleAddTeam = (team: Omit<Team, 'id' | 'code'>) => {
    const newTeam: Team = {
      ...team,
      id: Date.now().toString(),
      code: generateTeamCode(),
    };
    setTeams((prevTeams) => [...prevTeams, newTeam]);
  };

  const blockedTasks = tasks.filter((t) => t.status === 'blocked');
  const completedTasks = tasks.filter((t) => t.status === 'completed');

  return (
    <div className="container mx-auto p-4 md:p-8 space-y-6">
      <NotificationSystem tasks={tasks} />
      
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1>{project?.name || 'Dashboard del Proyecto'}</h1>
          <p className="text-muted-foreground">
            {project?.description || 'Gestiona tareas, integrantes y progreso'}
          </p>
        </div>
        <div className="flex gap-2">
          <Button onClick={() => setShowRoleManagement(true)} variant="outline">
            <Settings className="mr-2 h-4 w-4" />
            Roles
          </Button>
          <Button onClick={() => setShowAddTask(true)} className="bg-blue-600 hover:bg-blue-700">
            <Plus className="mr-2 h-4 w-4" />
            Nueva Tarea
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-3 max-w-lg mb-6">
              <TabsTrigger value="kanban">Tareas</TabsTrigger>
              <TabsTrigger value="teams">Equipos</TabsTrigger>
              <TabsTrigger value="blocked">Bloqueadas ({blockedTasks.length})</TabsTrigger>
            </TabsList>

            <TabsContent value="kanban" className="mt-6 space-y-6">
              <ProgressChart tasks={tasks} />
              <KanbanBoard tasks={tasks} roles={roles} onUpdateTask={handleUpdateTask} />
            </TabsContent>

            <TabsContent value="teams" className="mt-6">
              <TeamsManagement
                teams={teams}
                members={teamMembers}
                onAddTeam={handleAddTeam}
              />
            </TabsContent>

            <TabsContent value="blocked" className="mt-6">
              <TaskList
                title="Tareas Bloqueadas"
                tasks={blockedTasks}
                onUpdateTask={handleUpdateTask}
                onDeleteTask={handleDeleteTask}
                roles={roles}
              />
            </TabsContent>
          </Tabs>
        </div>

        <div className="space-y-6">
          <TimeClockWidget userId={user.email} />
          <TeamMembers
            members={teamMembers.filter((m) => m.teamId === teams[0].id)}
            roles={roles}
            onUpdateRole={handleUpdateMemberRole}
            onAddMember={() => setShowAddMember(true)}
          />
        </div>
      </div>

      <AddTaskModal
        open={showAddTask}
        onOpenChange={setShowAddTask}
        roles={roles}
        onAddTask={handleAddTask}
      />

      <RoleManagementModal
        open={showRoleManagement}
        onOpenChange={setShowRoleManagement}
        roles={roles}
        onUpdateRoles={setRoles}
      />

      <AddMemberModal
        open={showAddMember}
        onOpenChange={setShowAddMember}
        roles={roles}
        onAddMember={handleAddMember}
      />
    </div>
  );
}
