import React from 'react';
import { motion } from 'motion/react';
import { Home, List, Timer, User, Plus } from 'lucide-react';
import { Screen } from '../App';
import { cn } from '../utils/theme';

interface LayoutProps {
  children: React.ReactNode;
  currentScreen: Screen;
  onNavigate: (screen: Screen) => void;
}

export function Layout({ children, currentScreen, onNavigate }: LayoutProps) {
  const tabs = [
    { id: 'dashboard', icon: Home, label: 'Ana Sayfa' },
    { id: 'tasks', icon: List, label: 'Görevler' },
    { id: 'timer', icon: Timer, label: 'Sprint' },
    { id: 'profile', icon: User, label: 'Profil' },
  ];

  return (
    <div className="flex flex-col h-screen max-w-md mx-auto relative overflow-hidden bg-white dark:bg-neutral-950 shadow-2xl">
      {/* Content Area */}
      <main className="flex-1 overflow-y-auto pb-24 scrollbar-hide">
        {children}
      </main>

      {/* Floating Action Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => onNavigate('add-task')}
        className="absolute bottom-24 right-6 w-14 h-14 bg-primary rounded-full flex items-center justify-center text-white shadow-lg z-20"
      >
        <Plus size={28} />
      </motion.button>

      {/* Bottom Navigation */}
      <nav className="h-20 bg-white/80 dark:bg-neutral-900/80 backdrop-blur-lg border-t border-neutral-200 dark:border-neutral-800 flex items-center justify-around px-4 pb-4 z-10">
        {tabs.map((tab) => {
          const isActive = currentScreen === tab.id;
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => onNavigate(tab.id as Screen)}
              className={cn(
                "flex flex-col items-center justify-center space-y-1 transition-colors",
                isActive ? "text-primary" : "text-neutral-400 dark:text-neutral-600"
              )}
            >
              <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
              <span className="text-[10px] font-medium uppercase tracking-wider">{tab.label}</span>
              {isActive && (
                <motion.div
                  layoutId="activeTab"
                  className="w-1 h-1 bg-primary rounded-full"
                />
              )}
            </button>
          );
        })}
      </nav>
    </div>
  );
}
