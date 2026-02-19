import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Filter, Trash2, CheckCircle, Circle, ChevronRight, Inbox } from 'lucide-react';
import { useStore, Priority } from '../store/useStore';
import { Screen } from '../App';
import dayjs from 'dayjs';
import { cn } from '../utils/theme';

interface TaskListProps {
  onNavigate: (screen: Screen, taskId?: string) => void;
}

export function TaskList({ onNavigate }: TaskListProps) {
  const { tasks, toggleTask, deleteTask } = useStore();
  const [search, setSearch] = React.useState('');
  const [filter, setFilter] = React.useState<'all' | 'today' | 'high' | 'completed'>('all');

  const filteredTasks = tasks.filter(t => {
    const matchesSearch = t.title.toLowerCase().includes(search.toLowerCase());
    if (!matchesSearch) return false;
    
    if (filter === 'today') return dayjs(t.deadline).isSame(dayjs(), 'day');
    if (filter === 'high') return t.priority === 'high';
    if (filter === 'completed') return t.completed;
    return true;
  });

  const filters = [
    { id: 'all', label: 'Tümü' },
    { id: 'today', label: 'Bugün' },
    { id: 'high', label: 'Yüksek' },
    { id: 'completed', label: 'Bitenler' },
  ];

  return (
    <div className="p-6 space-y-6">
      <header className="space-y-4">
        <h1 className="text-2xl font-bold">Görevlerim</h1>
        
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400" size={18} />
          <input 
            type="text"
            placeholder="Görev ara..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-neutral-100 dark:bg-neutral-900 rounded-2xl border-none focus:ring-2 focus:ring-primary/20 text-sm font-medium"
          />
        </div>

        {/* Filters */}
        <div className="flex space-x-2 overflow-x-auto pb-2 scrollbar-hide">
          {filters.map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id as any)}
              className={cn(
                "px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all",
                filter === f.id 
                  ? "bg-primary text-white shadow-lg shadow-primary/20" 
                  : "bg-neutral-100 dark:bg-neutral-900 text-neutral-500"
              )}
            >
              {f.label}
            </button>
          ))}
        </div>
      </header>

      {/* List */}
      <div className="space-y-4">
        <AnimatePresence mode="popLayout">
          {filteredTasks.length === 0 ? (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="py-20 flex flex-col items-center justify-center text-center space-y-4"
            >
              <div className="w-20 h-20 bg-neutral-100 dark:bg-neutral-900 rounded-full flex items-center justify-center">
                <Inbox size={32} className="text-neutral-300" />
              </div>
              <div>
                <p className="font-bold text-neutral-400">Sonuç bulunamadı</p>
                <p className="text-xs text-neutral-500">Filtreleri değiştirmeyi dene.</p>
              </div>
            </motion.div>
          ) : (
            filteredTasks.map((task) => (
              <motion.div
                layout
                key={task.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className={cn(
                  "group relative p-4 bg-white dark:bg-neutral-900 rounded-3xl border border-neutral-100 dark:border-neutral-800 shadow-sm transition-all",
                  task.completed && "opacity-60"
                )}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-4">
                    <button 
                      onClick={() => toggleTask(task.id)}
                      className="mt-1 text-primary"
                    >
                      {task.completed ? <CheckCircle size={22} /> : <Circle size={22} />}
                    </button>
                    <div onClick={() => onNavigate('task-detail', task.id)} className="cursor-pointer">
                      <h3 className={cn(
                        "font-bold text-sm transition-all",
                        task.completed && "line-through text-neutral-400"
                      )}>
                        {task.title}
                      </h3>
                      <p className="text-[10px] text-neutral-400 font-medium uppercase tracking-wider mt-1">
                        {dayjs(task.deadline).format('DD MMMM')} • {task.category}
                      </p>
                      <div className="flex items-center space-x-2 mt-2">
                        <span className={cn(
                          "px-2 py-0.5 rounded-full text-[8px] font-black uppercase tracking-tighter",
                          task.priority === 'high' ? 'bg-primary/10 text-primary' : 'bg-accent/10 text-accent'
                        )}>
                          {task.priority}
                        </span>
                        {task.checklist.length > 0 && (
                          <span className="text-[8px] font-bold text-neutral-400 uppercase">
                            {task.checklist.filter(c => c.completed).length}/{task.checklist.length} Alt Görev
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <button 
                    onClick={() => deleteTask(task.id)}
                    className="p-2 text-neutral-300 hover:text-primary transition-colors"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
