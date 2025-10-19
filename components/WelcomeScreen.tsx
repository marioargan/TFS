import { Button } from './ui/button';
import { FolderPlus, Users } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import logo from 'figma:asset/dbc7d22260bf6e8e31139224cc93140e8ae6b912.png';

interface WelcomeScreenProps {
  onCreateProject: () => void;
  onJoinProject: () => void;
}

export function WelcomeScreen({ onCreateProject, onJoinProject }: WelcomeScreenProps) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="text-center mb-12">
        <div className="flex justify-center mb-4">
          <ImageWithFallback src={logo} alt="DTE Project" className="h-32 w-32 object-contain" />
        </div>
        <h1 className="mb-2 text-gray-800">DTE Project</h1>
        <p className="text-muted-foreground">Gestión de proyectos y tareas colaborativas</p>
      </div>
      
      <div className="flex flex-col sm:flex-row gap-6">
        <Button
          onClick={onCreateProject}
          className="h-40 w-64 flex flex-col gap-4 bg-blue-600 hover:bg-blue-700 text-white"
          size="lg"
        >
          <FolderPlus className="h-12 w-12" />
          <span>Crear Proyecto</span>
        </Button>
        
        <Button
          onClick={onJoinProject}
          className="h-40 w-64 flex flex-col gap-4 bg-indigo-600 hover:bg-indigo-700 text-white"
          size="lg"
        >
          <Users className="h-12 w-12" />
          <span>Unirse a un Proyecto</span>
        </Button>
      </div>
    </div>
  );
}
