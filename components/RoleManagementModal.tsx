import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Checkbox } from './ui/checkbox';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Role } from './types';
import { Plus } from 'lucide-react';

interface RoleManagementModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  roles: Role[];
  onUpdateRoles: (roles: Role[]) => void;
}

export function RoleManagementModal({ open, onOpenChange, roles, onUpdateRoles }: RoleManagementModalProps) {
  const [newRoleName, setNewRoleName] = useState('');

  const handleAddRole = () => {
    if (newRoleName.trim()) {
      const newRole: Role = {
        id: Date.now().toString(),
        name: newRoleName,
        permissions: {
          createTask: false,
          deleteTask: false,
          archiveTask: false,
          modifyRoles: false,
          validateTask: false,
        },
      };
      onUpdateRoles([...roles, newRole]);
      setNewRoleName('');
    }
  };

  const handleTogglePermission = (roleId: string, permission: keyof Role['permissions']) => {
    onUpdateRoles(
      roles.map((role) =>
        role.id === roleId
          ? {
              ...role,
              permissions: {
                ...role.permissions,
                [permission]: !role.permissions[permission],
              },
            }
          : role
      )
    );
  };

  const permissionLabels = {
    createTask: 'Crear Tarea',
    deleteTask: 'Eliminar Tarea',
    archiveTask: 'Archivar Tarea',
    modifyRoles: 'Modificar Roles',
    validateTask: 'Validar Tarea',
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Gestión de Roles y Permisos</DialogTitle>
          <DialogDescription>
            Configura los roles y sus permisos en el proyecto
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="flex gap-2">
            <Input
              placeholder="Nombre del nuevo rol"
              value={newRoleName}
              onChange={(e) => setNewRoleName(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleAddRole()}
            />
            <Button onClick={handleAddRole} className="bg-blue-600 hover:bg-blue-700">
              <Plus className="h-4 w-4 mr-2" />
              Añadir Rol
            </Button>
          </div>

          <div className="space-y-3">
            {roles.map((role) => (
              <Card key={role.id}>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">{role.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {Object.entries(permissionLabels).map(([key, label]) => (
                      <div key={key} className="flex items-center space-x-2">
                        <Checkbox
                          id={`${role.id}-${key}`}
                          checked={role.permissions[key as keyof Role['permissions']]}
                          onCheckedChange={() =>
                            handleTogglePermission(role.id, key as keyof Role['permissions'])
                          }
                        />
                        <label
                          htmlFor={`${role.id}-${key}`}
                          className="text-sm leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                        >
                          {label}
                        </label>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="flex justify-end pt-4">
          <Button onClick={() => onOpenChange(false)}>Cerrar</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
