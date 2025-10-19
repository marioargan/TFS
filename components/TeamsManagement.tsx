import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import { Badge } from './ui/badge';
import { Users, Plus, Copy, ChevronDown, ChevronUp } from 'lucide-react';
import { Team, TeamMember } from './types';
import { toast } from 'sonner@2.0.3';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from './ui/collapsible';

interface TeamsManagementProps {
  teams: Team[];
  members: TeamMember[];
  onAddTeam: (team: Omit<Team, 'id' | 'code'>) => void;
}

export function TeamsManagement({ teams, members, onAddTeam }: TeamsManagementProps) {
  const [showAddTeam, setShowAddTeam] = useState(false);
  const [newTeamName, setNewTeamName] = useState('');
  const [expandedTeams, setExpandedTeams] = useState<string[]>([]);

  const handleAddTeam = () => {
    if (newTeamName.trim()) {
      onAddTeam({
        name: newTeamName,
        isMainTeam: false,
      });
      setNewTeamName('');
      setShowAddTeam(false);
      toast.success('Equipo creado', {
        description: 'Se ha generado un código para que otros se unan',
      });
    }
  };

  const copyTeamCode = (code: string) => {
    navigator.clipboard.writeText(code);
    toast.success('Código copiado', {
      description: 'El código ha sido copiado al portapapeles',
    });
  };

  const toggleTeam = (teamId: string) => {
    setExpandedTeams((prev) =>
      prev.includes(teamId) ? prev.filter((id) => id !== teamId) : [...prev, teamId]
    );
  };

  const getTeamMembers = (teamId: string) => {
    return members.filter((member) => member.teamId === teamId);
  };

  return (
    <>
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              Equipos y Departamentos
            </CardTitle>
            <Button onClick={() => setShowAddTeam(true)} size="sm" className="gap-2">
              <Plus className="h-4 w-4" />
              Nuevo Equipo
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          {teams.map((team) => {
            const teamMembers = getTeamMembers(team.id);
            const isExpanded = expandedTeams.includes(team.id);

            return (
              <Collapsible key={team.id} open={isExpanded} onOpenChange={() => toggleTeam(team.id)}>
                <Card className="border-2">
                  <CollapsibleTrigger asChild>
                    <CardHeader className="cursor-pointer hover:bg-gray-50 transition-colors p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <h4 className="text-base">{team.name}</h4>
                          {team.isMainTeam && (
                            <Badge variant="default" className="bg-blue-600">
                              Principal
                            </Badge>
                          )}
                          <Badge variant="outline">{teamMembers.length} miembros</Badge>
                        </div>
                        {isExpanded ? (
                          <ChevronUp className="h-4 w-4" />
                        ) : (
                          <ChevronDown className="h-4 w-4" />
                        )}
                      </div>
                      {!team.isMainTeam && (
                        <div className="flex items-center gap-2 mt-2">
                          <code className="text-xs bg-gray-100 px-2 py-1 rounded">
                            {team.code}
                          </code>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={(e) => {
                              e.stopPropagation();
                              copyTeamCode(team.code);
                            }}
                          >
                            <Copy className="h-3 w-3" />
                          </Button>
                        </div>
                      )}
                    </CardHeader>
                  </CollapsibleTrigger>
                  <CollapsibleContent>
                    <CardContent className="pt-0">
                      <div className="space-y-2">
                        {teamMembers.length === 0 ? (
                          <p className="text-sm text-muted-foreground">
                            No hay miembros en este equipo
                          </p>
                        ) : (
                          teamMembers.map((member) => (
                            <div
                              key={member.id}
                              className="flex items-center justify-between p-2 bg-gray-50 rounded"
                            >
                              <div>
                                <p className="text-sm">{member.name}</p>
                                <p className="text-xs text-muted-foreground">{member.email}</p>
                              </div>
                              <Badge variant="outline" className="text-xs">
                                {member.role}
                              </Badge>
                            </div>
                          ))
                        )}
                      </div>
                    </CardContent>
                  </CollapsibleContent>
                </Card>
              </Collapsible>
            );
          })}
        </CardContent>
      </Card>

      <Dialog open={showAddTeam} onOpenChange={setShowAddTeam}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Crear Nuevo Equipo</DialogTitle>
            <DialogDescription>
              Crea un equipo adicional para el proyecto. Se generará un código único.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="teamName">Nombre del Equipo</Label>
              <Input
                id="teamName"
                placeholder="Ej: Equipo de Backend"
                value={newTeamName}
                onChange={(e) => setNewTeamName(e.target.value)}
              />
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setShowAddTeam(false)}>
                Cancelar
              </Button>
              <Button onClick={handleAddTeam} className="bg-blue-600 hover:bg-blue-700">
                Crear Equipo
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
