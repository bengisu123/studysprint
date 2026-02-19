import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

export type Priority = 'low' | 'medium' | 'high';

export interface Task {
  id: string;
  title: string;
  description: string;
  priority: Priority;
  deadline: string;
  completed: boolean;
  category: string;
  checklist: { id: string; text: string; completed: boolean }[];
  createdAt: string;
}

export interface SprintSession {
  id: string;
  duration: number; // minutes
  date: string;
  taskId?: string;
}

interface AppState {
  tasks: Task[];
  sessions: SprintSession[];
  isDarkMode: boolean;
  userName: string;
  streak: number;
  
  // Actions
  addTask: (task: Omit<Task, 'id' | 'createdAt' | 'completed'>) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  toggleTask: (id: string) => void;
  addSession: (session: Omit<SprintSession, 'id' | 'date'>) => void;
  setDarkMode: (val: boolean) => void;
  resetData: () => void;
}

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      tasks: [
        {
          id: '1',
          title: 'Matematik Ödevi',
          description: 'Türev ve integral soruları çözülecek.',
          priority: 'high',
          deadline: new Date(Date.now() + 86400000).toISOString(),
          completed: false,
          category: 'Ders',
          checklist: [
            { id: 'c1', text: 'Sayfa 45-50 arası', completed: true },
            { id: 'c2', text: 'Test 3 çözülecek', completed: false },
          ],
          createdAt: new Date().toISOString(),
        },
        {
          id: '2',
          title: 'Kitap Oku',
          description: 'Sefiller - 20 sayfa.',
          priority: 'medium',
          deadline: new Date().toISOString(),
          completed: true,
          category: 'Alışkanlık',
          checklist: [],
          createdAt: new Date().toISOString(),
        }
      ],
      sessions: [],
      isDarkMode: false,
      userName: 'Esra Tiryaki',
      streak: 5,

      addTask: (taskData) => set((state) => ({
        tasks: [
          ...state.tasks,
          {
            ...taskData,
            id: Math.random().toString(36).substring(7),
            createdAt: new Date().toISOString(),
            completed: false,
          }
        ]
      })),

      updateTask: (id, updates) => set((state) => ({
        tasks: state.tasks.map((t) => (t.id === id ? { ...t, ...updates } : t))
      })),

      deleteTask: (id) => set((state) => ({
        tasks: state.tasks.filter((t) => t.id !== id)
      })),

      toggleTask: (id) => set((state) => ({
        tasks: state.tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
      })),

      addSession: (sessionData) => set((state) => ({
        sessions: [
          ...state.sessions,
          {
            ...sessionData,
            id: Math.random().toString(36).substring(7),
            date: new Date().toISOString(),
          }
        ],
        streak: state.streak + 1
      })),

      setDarkMode: (val) => set({ isDarkMode: val }),

      resetData: () => set({ tasks: [], sessions: [], streak: 0 }),
    }),
    {
      name: 'studysprint-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
);
