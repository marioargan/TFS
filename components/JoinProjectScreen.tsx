import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { ArrowLeft } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import logo from 'figma:asset/dbc7d22260bf6e8e31139224cc93140e8ae6b912.png';

interface JoinProjectScreenProps {
  onJoin: (projectCode: string) => void;
  onBack: () => void;
}

export function JoinProjectScreen({ onJoin, onBack }: JoinProjectScreenProps) {
  const [projectCode, setProjectCode] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (projectCode) {
      onJoin(projectCode);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <div className="w-full max-w-md mb-4">
        <Button
          onClick={onBack}
          variant="ghost"
          className="gap-2"
        >
          <ArrowLeft className="h-4 w-4" />
          Volver
        </Button>
      </div>
      
      <div className="text-center mb-8">
        <div className="flex justify-center mb-4">
          <ImageWithFallback src={logo} alt="DTE Project" className="h-24 w-24 object-contain" />
        </div>
        <h1 className="mb-2 text-gray-800 dark:text-gray-100">DTE Project</h1>
      </div>
      
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Unirse a un Proyecto</CardTitle>
          <CardDescription>Ingresa el código del proyecto</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="projectCode">Código de Proyecto</Label>
              <Input
                id="projectCode"
                type="text"
                placeholder="Ej: PROJ-2025-001"
                value={projectCode}
                onChange={(e) => setProjectCode(e.target.value)}
                required
              />
            </div>
            
            <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700">
              Unirse al Proyecto
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
