import React from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, Calendar, Tag, AlertCircle, Check, X } from 'lucide-react';
import { useStore, Priority, Task } from '../store/useStore';
import { Screen } from '../App';
import { cn } from '../utils/theme';

interface TaskFormProps {
  onNavigate: (screen: Screen) => void;
  taskId?: string | null;
}

export function TaskForm({ onNavigate, taskId }: TaskFormProps) {
  const { tasks, addTask, updateTask } = useStore();
  const existingTask = tasks.find(t => t.id === taskId);

  const [formData, setFormData] = React.useState({
    title: existingTask?.title || '',
    description: existingTask?.description || '',
    priority: (existingTask?.priority || 'medium') as Priority,
    category: existingTask?.category || 'Ders',
    deadline: existingTask?.deadline ? existingTask.deadline.split('T')[0] : new Date().toISOString().split('T')[0],
  });

  const [error, setError] = React.useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title.trim()) {
      setError('Başlık boş olamaz');
      return;
    }

    if (taskId) {
      updateTask(taskId, { ...formData, deadline: new Date(formData.deadline).toISOString() });
    } else {
      addTask({
        ...formData,
        deadline: new Date(formData.deadline).toISOString(),
        checklist: [],
      });
    }
    onNavigate('tasks');
  };

  return (
    <div className="p-6 space-y-8">
      <header className="flex items-center space-x-4">
        <button onClick={() => onNavigate('tasks')} className="p-2 bg-neutral-100 dark:bg-neutral-900 rounded-xl">
          <ChevronLeft size={20} />
        </button>
        <h1 className="text-xl font-bold">{taskId ? 'Görevi Düzenle' : 'Yeni Görev'}</h1>
      </header>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Title */}
        <div className="space-y-2">
          <label className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">Görev Başlığı</label>
          <input 
            type="text"
            value={formData.title}
            onChange={(e) => { setFormData({ ...formData, title: e.target.value }); setError(''); }}
            placeholder="Örn: Matematik Ödevi"
            className={cn(
              "w-full px-4 py-4 bg-neutral-100 dark:bg-neutral-900 rounded-2xl border-none focus:ring-2 text-sm font-bold",
              error ? "ring-2 ring-primary/50" : "focus:ring-primary/20"
            )}
          />
          {error && <p className="text-[10px] font-bold text-primary flex items-center space-x-1"><AlertCircle size={12} /> <span>{error}</span></p>}
        </div>

        {/* Description */}
        <div className="space-y-2">
          <label className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">Açıklama</label>
          <textarea 
            rows={3}
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            placeholder="Detayları buraya yaz..."
            className="w-full px-4 py-4 bg-neutral-100 dark:bg-neutral-900 rounded-2xl border-none focus:ring-2 focus:ring-primary/20 text-sm font-medium"
          />
        </div>

        {/* Category & Deadline */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">Kategori</label>
            <select 
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="w-full px-4 py-4 bg-neutral-100 dark:bg-neutral-900 rounded-2xl border-none focus:ring-2 focus:ring-primary/20 text-sm font-bold"
            >
              <option>Ders</option>
              <option>Alışkanlık</option>
              <option>Kişisel</option>
              <option>Spor</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">Deadline</label>
            <input 
              type="date"
              value={formData.deadline}
              onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
              className="w-full px-4 py-4 bg-neutral-100 dark:bg-neutral-900 rounded-2xl border-none focus:ring-2 focus:ring-primary/20 text-sm font-bold"
            />
          </div>
        </div>

        {/* Priority */}
        <div className="space-y-2">
          <label className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">Öncelik</label>
          <div className="flex space-x-2">
            {(['low', 'medium', 'high'] as Priority[]).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setFormData({ ...formData, priority: p })}
                className={cn(
                  "flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all",
                  formData.priority === p 
                    ? "bg-primary text-white shadow-lg shadow-primary/20" 
                    : "bg-neutral-100 dark:bg-neutral-900 text-neutral-500"
                )}
              >
                {p === 'low' ? 'Düşük' : p === 'medium' ? 'Orta' : 'Yüksek'}
              </button>
            ))}
          </div>
        </div>

        {/* Submit */}
        <button 
          type="submit"
          className="w-full py-5 bg-primary text-white rounded-3xl font-black uppercase tracking-widest text-xs shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
        >
          {taskId ? 'Güncelle' : 'Görevi Kaydet'}
        </button>
      </form>
    </div>
  );
}
