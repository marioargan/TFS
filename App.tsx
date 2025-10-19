import { useState, useEffect } from 'react';
import { InitialLoginScreen } from './components/InitialLoginScreen';
import { WelcomeScreen } from './components/WelcomeScreen';
import { JoinProjectScreen } from './components/JoinProjectScreen';
import { ForgotPasswordScreen } from './components/ForgotPasswordScreen';
import { CreateProjectForm } from './components/CreateProjectForm';
import { Dashboard } from './components/Dashboard';
import { Header } from './components/Header';
import { Project } from './components/types';
import { Toaster } from './components/ui/sonner';

type Screen = 'initial-login' | 'welcome' | 'join-project' | 'forgot-password' | 'create-project' | 'dashboard';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('initial-login');
  const [currentUser, setCurrentUser] = useState<{
    name: string;
    email: string;
    password?: string;
    projectCode?: string;
  } | null>(null);
  const [currentProject, setCurrentProject] = useState<Project | null>(null);

  // Initialize theme from localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      document.documentElement.classList.add('dark');
    }
  }, []);

  useEffect(() => {
    const handleShowForgotPassword = () => {
      setCurrentScreen('forgot-password');
    };

    window.addEventListener('showForgotPassword', handleShowForgotPassword);
    return () => {
      window.removeEventListener('showForgotPassword', handleShowForgotPassword);
    };
  }, []);

  const handleInitialLogin = (email: string, password: string) => {
    // Simular login inicial
    setCurrentUser({
      name: email.split('@')[0],
      email,
      password,
    });
    setCurrentScreen('welcome');
  };

  const handleCreateProject = () => {
    setCurrentScreen('create-project');
  };

  const handleProjectCreated = (project: Project) => {
    setCurrentProject(project);
    setCurrentScreen('dashboard');
    if (currentUser) {
      setCurrentUser({
        ...currentUser,
        projectCode: project.code,
      });
    }
  };

  const handleJoinProject = () => {
    setCurrentScreen('join-project');
  };

  const handleJoinProjectSubmit = (projectCode: string) => {
    setCurrentScreen('dashboard');
    if (currentUser) {
      setCurrentUser({
        ...currentUser,
        projectCode,
      });
    }
  };

  const handleBack = () => {
    setCurrentScreen('welcome');
  };

  const handleLogout = () => {
    setCurrentScreen('initial-login');
    setCurrentUser(null);
    setCurrentProject(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Toaster position="bottom-left" />
      
      {currentScreen === 'initial-login' && (
        <InitialLoginScreen onLogin={handleInitialLogin} />
      )}
      
      {currentScreen === 'welcome' && (
        <WelcomeScreen
          onCreateProject={handleCreateProject}
          onJoinProject={handleJoinProject}
        />
      )}
      
      {currentScreen === 'create-project' && (
        <CreateProjectForm
          onBack={handleBack}
          onProjectCreated={handleProjectCreated}
        />
      )}
      
      {currentScreen === 'join-project' && (
        <JoinProjectScreen
          onJoin={handleJoinProjectSubmit}
          onBack={handleBack}
        />
      )}
      
      {currentScreen === 'forgot-password' && (
        <ForgotPasswordScreen onBack={() => setCurrentScreen('initial-login')} />
      )}
      
      {currentScreen === 'dashboard' && currentUser && (
        <>
          <Header user={currentUser} onLogout={handleLogout} />
          <Dashboard user={currentUser} project={currentProject} />
        </>
      )}
    </div>
  );
}
