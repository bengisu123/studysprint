import React from 'react';
import { motion } from 'motion/react';
import { Moon, Sun, Shield, Bell, Trash2, LogOut, ChevronRight, Award, Zap } from 'lucide-react';
import { useStore } from '../store/useStore';
import { Screen } from '../App';
import { cn } from '../utils/theme';

interface ProfileProps {
  onNavigate: (screen: Screen) => void;
}

export function Profile({ onNavigate }: ProfileProps) {
  const { userName, streak, isDarkMode, setDarkMode, resetData, sessions } = useStore();
  const totalFocusTime = sessions.reduce((acc, s) => acc + s.duration, 0);

  return (
    <div className="p-6 space-y-8">
      <header className="flex flex-col items-center space-y-4 text-center">
        <div className="relative">
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-accent p-1">
            <img 
              src="https://picsum.photos/seed/user/200" 
              className="w-full h-full rounded-full border-4 border-white dark:border-neutral-950 object-cover"
              alt="Profile"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-emerald-500 rounded-full border-4 border-white dark:border-neutral-950 flex items-center justify-center">
            <Zap size={14} className="text-white fill-current" />
          </div>
        </div>
        <div>
          <h1 className="text-2xl font-black tracking-tight">{userName}</h1>
          <p className="text-xs font-bold text-neutral-400 uppercase tracking-widest">Premium Üye</p>
        </div>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4">
        <div className="p-4 bg-neutral-50 dark:bg-neutral-900 rounded-3xl space-y-1">
          <p className="text-[10px] font-bold text-neutral-400 uppercase">Toplam Odaklanma</p>
          <p className="text-xl font-black">{totalFocusTime} dk</p>
        </div>
        <div className="p-4 bg-neutral-50 dark:bg-neutral-900 rounded-3xl space-y-1">
          <p className="text-[10px] font-bold text-neutral-400 uppercase">Başarı Puanı</p>
          <p className="text-xl font-black">1,240</p>
        </div>
      </div>

      {/* Settings Sections */}
      <section className="space-y-4">
        <h2 className="text-sm font-bold uppercase tracking-widest text-neutral-400">Ayarlar</h2>
        <div className="space-y-2">
          <div className="p-4 bg-white dark:bg-neutral-900 rounded-2xl border border-neutral-100 dark:border-neutral-800 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-indigo-500/10 text-indigo-500 rounded-xl">
                {isDarkMode ? <Moon size={18} /> : <Sun size={18} />}
              </div>
              <span className="text-sm font-bold">Karanlık Mod</span>
            </div>
            <button 
              onClick={() => setDarkMode(!isDarkMode)}
              className={cn(
                "w-12 h-6 rounded-full relative transition-colors",
                isDarkMode ? "bg-primary" : "bg-neutral-200"
              )}
            >
              <div className={cn(
                "absolute top-1 w-4 h-4 bg-white rounded-full transition-all",
                isDarkMode ? "left-7" : "left-1"
              )} />
            </button>
          </div>

          <button className="w-full p-4 bg-white dark:bg-neutral-900 rounded-2xl border border-neutral-100 dark:border-neutral-800 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-emerald-500/10 text-emerald-500 rounded-xl">
                <Bell size={18} />
              </div>
              <span className="text-sm font-bold">Bildirimler</span>
            </div>
            <ChevronRight size={18} className="text-neutral-300" />
          </button>

          <button className="w-full p-4 bg-white dark:bg-neutral-900 rounded-2xl border border-neutral-100 dark:border-neutral-800 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-blue-500/10 text-blue-500 rounded-xl">
                <Shield size={18} />
              </div>
              <span className="text-sm font-bold">Gizlilik ve Güvenlik</span>
            </div>
            <ChevronRight size={18} className="text-neutral-300" />
          </button>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-sm font-bold uppercase tracking-widest text-neutral-400">Hesap</h2>
        <div className="space-y-2">
          <button 
            onClick={() => { if(confirm('Tüm veriler silinecek, emin misin?')) resetData(); }}
            className="w-full p-4 bg-white dark:bg-neutral-900 rounded-2xl border border-neutral-100 dark:border-neutral-800 flex items-center justify-between text-primary"
          >
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-primary/10 rounded-xl">
                <Trash2 size={18} />
              </div>
              <span className="text-sm font-bold">Verileri Sıfırla</span>
            </div>
          </button>

          <button className="w-full p-4 bg-white dark:bg-neutral-900 rounded-2xl border border-neutral-100 dark:border-neutral-800 flex items-center justify-between text-neutral-400">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-neutral-100 dark:bg-neutral-800 rounded-xl">
                <LogOut size={18} />
              </div>
              <span className="text-sm font-bold">Çıkış Yap</span>
            </div>
          </button>
        </div>
      </section>

      <div className="text-center py-4">
        <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">StudySprint v1.0.4</p>
      </div>
    </div>
  );
}
