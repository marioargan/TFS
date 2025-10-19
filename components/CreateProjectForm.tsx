import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { ArrowLeft, FolderPlus } from 'lucide-react';
import { Project } from './types';
import { toast } from 'sonner@2.0.3';
import { ImageWithFallback } from './figma/ImageWithFallback';
import logo from 'figma:asset/dbc7d22260bf6e8e31139224cc93140e8ae6b912.png';

interface CreateProjectFormProps {
  onBack: () => void;
  onProjectCreated: (project: Project) => void;
}

export function CreateProjectForm({ onBack, onProjectCreated }: CreateProjectFormProps) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [teamLeaderEmail, setTeamLeaderEmail] = useState('');
  const [startDate, setStartDate] = useState('');
  const [estimatedEndDate, setEstimatedEndDate] = useState('');

  const generateProjectCode = () => {
    const timestamp = Date.now().toString(36).toUpperCase();
    const random = Math.random().toString(36).substring(2, 6).toUpperCase();
    return `PROJ-${timestamp}-${random}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const project: Project = {
      id: Date.now().toString(),
      name,
      description,
      teamLeaderEmail,
      startDate,
      estimatedEndDate,
      code: generateProjectCode(),
    };

    toast.success('Proyecto creado exitosamente', {
      description: `Código del proyecto: ${project.code}`,
    });

    onProjectCreated(project);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="w-full max-w-2xl mb-4">
        <Button onClick={onBack} variant="ghost" className="gap-2">
          <ArrowLeft className="h-4 w-4" />
          Volver
        </Button>
      </div>
      
      <div className="text-center mb-8">
        <div className="flex justify-center mb-4">
          <ImageWithFallback src={logo} alt="DTE Project" className="h-24 w-24 object-contain" />
        </div>
        <h1 className="mb-2 text-gray-800">DTE Project</h1>
      </div>
      
      <Card className="w-full max-w-2xl">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FolderPlus className="h-5 w-5" />
            Crear Nuevo Proyecto
          </CardTitle>
          <CardDescription>
            Completa la información para iniciar tu proyecto
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="projectName">Nombre del Proyecto *</Label>
              <Input
                id="projectName"
                type="text"
                placeholder="Ej: Desarrollo de Plataforma Web"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="projectDescription">Descripción *</Label>
              <Textarea
                id="projectDescription"
                placeholder="Breve descripción del proyecto y sus objetivos..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={4}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="teamLeaderEmail">Correo del Jefe de Equipo *</Label>
              <Input
                id="teamLeaderEmail"
                type="email"
                placeholder="jefe.equipo@ejemplo.com"
                value={teamLeaderEmail}
                onChange={(e) => setTeamLeaderEmail(e.target.value)}
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="startDate">Fecha de Inicio *</Label>
                <Input
                  id="startDate"
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="estimatedEndDate">Fecha Estimada de Fin *</Label>
                <Input
                  id="estimatedEndDate"
                  type="date"
                  value={estimatedEndDate}
                  onChange={(e) => setEstimatedEndDate(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-sm text-blue-800">
                <strong>Nota:</strong> Se generará automáticamente un código único para el proyecto 
                que podrás compartir con otros equipos para que se unan.
              </p>
            </div>

            <div className="flex gap-2 pt-4">
              <Button type="button" variant="outline" onClick={onBack} className="flex-1">
                Cancelar
              </Button>
              <Button type="submit" className="flex-1 bg-blue-600 hover:bg-blue-700">
                Crear Proyecto
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
