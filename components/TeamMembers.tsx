import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { Button } from './ui/button';
import { TeamMember, Role } from './types';
import { Mail, UserPlus } from 'lucide-react';

interface TeamMembersProps {
  members: TeamMember[];
  roles: Role[];
  onUpdateRole: (memberId: string, newRole: string) => void;
  onAddMember: () => void;
}

export function TeamMembers({ members, roles, onUpdateRole, onAddMember }: TeamMembersProps) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Integrantes</CardTitle>
          <Button
            onClick={onAddMember}
            size="sm"
            variant="outline"
            className="gap-2"
          >
            <UserPlus className="h-4 w-4" />
            <span className="hidden sm:inline">Añadir</span>
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {members.map((member) => (
            <div key={member.id} className="flex items-center gap-3 p-3 border rounded-lg">
              <Mail className="h-4 w-4 text-muted-foreground flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="truncate text-sm">{member.email}</p>
              </div>
              <Select
                value={member.role}
                onValueChange={(value) => onUpdateRole(member.id, value)}
              >
                <SelectTrigger className="w-[140px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {roles.map((role) => (
                    <SelectItem key={role.id} value={role.name}>
                      {role.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
