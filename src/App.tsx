import React from 'react';
import { useStore } from './store/useStore';
import { Dashboard } from './screens/Dashboard';
import { TaskList } from './screens/TaskList';
import { SprintTimer } from './screens/SprintTimer';
import { Profile } from './screens/Profile';
import { TaskForm } from './screens/TaskForm';
import { TaskDetail } from './screens/TaskDetail';
import { Layout } from './components/Layout';

export type Screen = 'dashboard' | 'tasks' | 'timer' | 'profile' | 'add-task' | 'task-detail';

export default function App() {
  const [currentScreen, setCurrentScreen] = React.useState<Screen>('dashboard');
  const [selectedTaskId, setSelectedTaskId] = React.useState<string | null>(null);
  const isDarkMode = useStore((state) => state.isDarkMode);

  const navigateTo = (screen: Screen, taskId?: string) => {
    if (taskId) setSelectedTaskId(taskId);
    setCurrentScreen(screen);
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'dashboard':
        return <Dashboard onNavigate={navigateTo} />;
      case 'tasks':
        return <TaskList onNavigate={navigateTo} />;
      case 'timer':
        return <SprintTimer onNavigate={navigateTo} />;
      case 'profile':
        return <Profile onNavigate={navigateTo} />;
      case 'add-task':
        return <TaskForm onNavigate={navigateTo} taskId={selectedTaskId} />;
      case 'task-detail':
        return <TaskDetail onNavigate={navigateTo} taskId={selectedTaskId!} />;
      default:
        return <Dashboard onNavigate={navigateTo} />;
    }
  };

  return (
    <div className={isDarkMode ? 'dark' : ''}>
      <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 font-sans transition-colors duration-300">
        <Layout currentScreen={currentScreen} onNavigate={navigateTo}>
          {renderScreen()}
        </Layout>
      </div>
    </div>
  );
}
