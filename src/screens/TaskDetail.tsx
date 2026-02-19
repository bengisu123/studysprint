import React from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, Edit3, Trash2, Calendar, Tag, CheckCircle2, Circle, Share2, Plus, Clock } from 'lucide-react';
import { useStore } from '../store/useStore';
import { Screen } from '../App';
import dayjs from 'dayjs';
import { cn } from '../utils/theme';

interface TaskDetailProps {
  onNavigate: (screen: Screen, taskId?: string) => void;
  taskId: string;
}

export function TaskDetail({ onNavigate, taskId }: TaskDetailProps) {
  const { tasks, toggleTask, deleteTask, updateTask } = useStore();
  const task = tasks.find(t => t.id === taskId);
  const [newCheckItem, setNewCheckItem] = React.useState('');

  if (!task) return null;

  const handleToggleCheck = (checkId: string) => {
    const updatedChecklist = task.checklist.map(c => 
      c.id === checkId ? { ...c, completed: !c.completed } : c
    );
    updateTask(taskId, { checklist: updatedChecklist });
  };

  const handleAddCheckItem = () => {
    if (!newCheckItem.trim()) return;
    const newItem = { id: Math.random().toString(36).substring(7), text: newCheckItem, completed: false };
    updateTask(taskId, { checklist: [...task.checklist, newItem] });
    setNewCheckItem('');
  };

  return (
    <div className="p-6 space-y-8">
      <header className="flex items-center justify-between">
        <button onClick={() => onNavigate('tasks')} className="p-2 bg-neutral-100 dark:bg-neutral-900 rounded-xl">
          <ChevronLeft size={20} />
        </button>
        <div className="flex items-center space-x-2">
          <button 
            onClick={() => onNavigate('add-task', task.id)}
            className="p-2 bg-neutral-100 dark:bg-neutral-900 rounded-xl text-neutral-500"
          >
            <Edit3 size={18} />
          </button>
          <button 
            onClick={() => { deleteTask(task.id); onNavigate('tasks'); }}
            className="p-2 bg-neutral-100 dark:bg-neutral-900 rounded-xl text-primary"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </header>

      <div className="space-y-4">
        <div className="flex items-center space-x-2">
          <span className={cn(
            "px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest",
            task.priority === 'high' ? 'bg-primary/10 text-primary' : 'bg-accent/10 text-accent'
          )}>
            {task.priority} Öncelik
          </span>
          <span className="px-3 py-1 bg-neutral-100 dark:bg-neutral-900 rounded-full text-[10px] font-black uppercase tracking-widest text-neutral-500">
            {task.category}
          </span>
        </div>
        <h1 className="text-3xl font-black tracking-tight">{task.title}</h1>
        <p className="text-sm text-neutral-500 leading-relaxed">{task.description}</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="p-4 bg-neutral-50 dark:bg-neutral-900 rounded-2xl flex items-center space-x-3">
          <Calendar size={20} className="text-primary" />
          <div>
            <p className="text-[8px] font-bold text-neutral-400 uppercase">Deadline</p>
            <p className="text-xs font-bold">{dayjs(task.deadline).format('DD MMMM YYYY')}</p>
          </div>
        </div>
        <div className="p-4 bg-neutral-50 dark:bg-neutral-900 rounded-2xl flex items-center space-x-3">
          <Clock size={20} className="text-accent" />
          <div>
            <p className="text-[8px] font-bold text-neutral-400 uppercase">Oluşturuldu</p>
            <p className="text-xs font-bold">{dayjs(task.createdAt).format('DD MMM')}</p>
          </div>
        </div>
      </div>

      <section className="space-y-4">
        <h2 className="text-sm font-bold uppercase tracking-widest text-neutral-400">Alt Görevler</h2>
        <div className="space-y-2">
          {task.checklist.map((item) => (
            <div 
              key={item.id}
              onClick={() => handleToggleCheck(item.id)}
              className="p-4 bg-white dark:bg-neutral-900 rounded-2xl border border-neutral-100 dark:border-neutral-800 flex items-center space-x-3 cursor-pointer"
            >
              {item.completed ? <CheckCircle2 size={20} className="text-emerald-500" /> : <Circle size={20} className="text-neutral-300" />}
              <span className={cn("text-sm font-medium", item.completed && "line-through text-neutral-400")}>{item.text}</span>
            </div>
          ))}
          <div className="flex items-center space-x-2">
            <input 
              type="text"
              placeholder="Yeni alt görev..."
              value={newCheckItem}
              onChange={(e) => setNewCheckItem(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleAddCheckItem()}
              className="flex-1 px-4 py-3 bg-neutral-100 dark:bg-neutral-900 rounded-xl border-none text-xs font-medium"
            />
            <button 
              onClick={handleAddCheckItem}
              className="p-3 bg-primary text-white rounded-xl"
            >
              <Plus size={18} />
            </button>
          </div>
        </div>
      </section>

      <div className="flex space-x-3 pt-4">
        <button 
          onClick={() => toggleTask(task.id)}
          className={cn(
            "flex-1 py-4 rounded-2xl font-black uppercase tracking-widest text-[10px] transition-all",
            task.completed ? "bg-emerald-500 text-white" : "bg-primary text-white shadow-lg shadow-primary/20"
          )}
        >
          {task.completed ? 'Tamamlandı' : 'Görevi Bitir'}
        </button>
        <button className="p-4 bg-neutral-100 dark:bg-neutral-900 rounded-2xl text-neutral-500">
          <Share2 size={20} />
        </button>
      </div>
    </div>
  );
}
