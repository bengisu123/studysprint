import React from 'react';
import { motion } from 'motion/react';
import { Search, Bell, Flame, Calendar, ChevronRight, CheckCircle2, Clock, Plus } from 'lucide-react';
import { useStore } from '../store/useStore';
import { Screen } from '../App';
import dayjs from 'dayjs';
import { cn } from '../utils/theme';

interface DashboardProps {
  onNavigate: (screen: Screen, taskId?: string) => void;
}

export function Dashboard({ onNavigate }: DashboardProps) {
  const { userName, streak, tasks } = useStore();
  const todayTasks = tasks.filter(t => !t.completed && dayjs(t.deadline).isBefore(dayjs().endOf('day')));
  const upcomingTasks = tasks.filter(t => !t.completed && dayjs(t.deadline).isAfter(dayjs().endOf('day'))).slice(0, 3);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-6 space-y-8"
    >
      {/* Header */}
      <header className="flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold text-neutral-400 uppercase tracking-widest">Günaydın,</p>
          <h1 className="text-2xl font-bold">{userName}</h1>
        </div>
        <div className="flex items-center space-x-3">
          <button className="p-2 bg-neutral-100 dark:bg-neutral-900 rounded-xl">
            <Search size={20} className="text-neutral-500" />
          </button>
          <button className="p-2 bg-neutral-100 dark:bg-neutral-900 rounded-xl relative">
            <Bell size={20} className="text-neutral-500" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full border-2 border-white dark:border-neutral-900" />
          </button>
        </div>
      </header>

      {/* Stats Cards */}
      <section className="grid grid-cols-2 gap-4">
        <div className="p-4 bg-primary rounded-3xl text-white space-y-2 shadow-xl shadow-primary/20">
          <div className="flex items-center justify-between">
            <Flame size={24} />
            <span className="text-xs font-bold bg-white/20 px-2 py-1 rounded-full">SERİ</span>
          </div>
          <div>
            <p className="text-3xl font-black">{streak}</p>
            <p className="text-[10px] font-medium uppercase opacity-80">Gündür Aktifsin</p>
          </div>
        </div>
        <div className="p-4 bg-neutral-900 dark:bg-neutral-800 rounded-3xl text-white space-y-2">
          <div className="flex items-center justify-between">
            <Calendar size={24} />
            <span className="text-xs font-bold bg-white/10 px-2 py-1 rounded-full">BUGÜN</span>
          </div>
          <div>
            <p className="text-3xl font-black">{todayTasks.length}</p>
            <p className="text-[10px] font-medium uppercase opacity-80">Bekleyen Görev</p>
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold uppercase tracking-widest text-neutral-400">Hızlı Aksiyonlar</h2>
        </div>
        <div className="flex space-x-3 overflow-x-auto pb-2 scrollbar-hide">
          <button 
            onClick={() => onNavigate('timer')}
            className="flex-shrink-0 px-6 py-3 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl flex items-center space-x-2 shadow-sm"
          >
            <Clock size={18} className="text-primary" />
            <span className="text-sm font-bold">Sprint Başlat</span>
          </button>
          <button 
            onClick={() => onNavigate('add-task')}
            className="flex-shrink-0 px-6 py-3 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl flex items-center space-x-2 shadow-sm"
          >
            <Plus size={18} className="text-accent" />
            <span className="text-sm font-bold">Görev Ekle</span>
          </button>
        </div>
      </section>

      {/* Upcoming Tasks */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold uppercase tracking-widest text-neutral-400">Yaklaşanlar</h2>
          <button onClick={() => onNavigate('tasks')} className="text-xs font-bold text-primary">Tümünü Gör</button>
        </div>
        
        {upcomingTasks.length === 0 ? (
          <div className="p-8 bg-neutral-50 dark:bg-neutral-900/50 rounded-3xl border-2 border-dashed border-neutral-200 dark:border-neutral-800 flex flex-col items-center justify-center text-center space-y-2">
            <CheckCircle2 size={40} className="text-neutral-300" />
            <p className="text-sm font-medium text-neutral-500">Harika! Yakın zamanda bekleyen görevin yok.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {upcomingTasks.map((task) => (
              <motion.div
                key={task.id}
                whileTap={{ scale: 0.98 }}
                onClick={() => onNavigate('task-detail', task.id)}
                className="p-4 bg-white dark:bg-neutral-900 rounded-2xl border border-neutral-100 dark:border-neutral-800 flex items-center justify-between shadow-sm"
              >
                <div className="flex items-center space-x-4">
                  <div className={cn(
                    "w-2 h-10 rounded-full",
                    task.priority === 'high' ? 'bg-primary' : task.priority === 'medium' ? 'bg-accent' : 'bg-emerald-500'
                  )} />
                  <div>
                    <h3 className="font-bold text-sm">{task.title}</h3>
                    <p className="text-[10px] text-neutral-400 font-medium uppercase tracking-wider">
                      {dayjs(task.deadline).format('DD MMM, HH:mm')} • {task.category}
                    </p>
                  </div>
                </div>
                <ChevronRight size={18} className="text-neutral-300" />
              </motion.div>
            ))}
          </div>
        )}
      </section>
    </motion.div>
  );
}
