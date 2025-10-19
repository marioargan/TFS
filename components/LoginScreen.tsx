import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { ArrowLeft } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import logo from 'figma:asset/dbc7d22260bf6e8e31139224cc93140e8ae6b912.png';

interface LoginScreenProps {
  onLogin: (projectCode: string, username: string, password: string) => void;
  onBack: () => void;
}

export function LoginScreen({ onLogin, onBack }: LoginScreenProps) {
  const [projectCode, setProjectCode] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (projectCode && username && password) {
      onLogin(projectCode, username, password);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 bg-gradient-to-br from-blue-50 to-indigo-100">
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
        <h1 className="mb-2 text-gray-800">DTE Project</h1>
      </div>
      
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Iniciar Sesión</CardTitle>
          <CardDescription>Ingresa a un proyecto existente</CardDescription>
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
            
            <div className="space-y-2">
              <Label htmlFor="username">Usuario</Label>
              <Input
                id="username"
                type="text"
                placeholder="Tu nombre de usuario"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="password">Contraseña</Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            
            <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700">
              Iniciar Sesión
            </Button>
            
            <div className="text-center">
              <Button
                type="button"
                variant="link"
                onClick={() => window.dispatchEvent(new CustomEvent('showForgotPassword'))}
                className="text-sm text-blue-600 hover:text-blue-700"
              >
                ¿Olvidaste tu contraseña?
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
