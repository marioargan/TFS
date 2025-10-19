export type TaskStatus = 'pending' | 'in-progress' | 'blocked' | 'completed';

export interface Task {
  id: string;
  description: string;
  assignedRole: string;
  status: TaskStatus;
  startDate: string;
  endDate: string;
  teamId?: string;
}

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: string;
  teamId: string;
}

export interface Team {
  id: string;
  name: string;
  code: string;
  isMainTeam: boolean;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  teamLeaderEmail: string;
  startDate: string;
  estimatedEndDate: string;
  code: string;
}

export interface TimeEntry {
  id: string;
  userId: string;
  checkIn: string;
  checkOut?: string;
  date: string;
}

export interface Role {
  id: string;
  name: string;
  permissions: {
    createTask: boolean;
    deleteTask: boolean;
    archiveTask: boolean;
    modifyRoles: boolean;
    validateTask: boolean;
  };
}

export interface Comment {
  id: string;
  author: string;
  content: string;
  timestamp: string;
  taskId: string;
}
