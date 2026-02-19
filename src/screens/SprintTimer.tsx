import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, RotateCcw, CheckCircle2, Trophy, Clock } from 'lucide-react';
import { useStore } from '../store/useStore';
import { Screen } from '../App';
import { cn } from '../utils/theme';

interface SprintTimerProps {
  onNavigate: (screen: Screen) => void;
}

export function SprintTimer({ onNavigate }: SprintTimerProps) {
  const { addSession } = useStore();
  const [timeLeft, setTimeLeft] = React.useState(25 * 60);
  const [isActive, setIsActive] = React.useState(false);
  const [isFinished, setIsFinished] = React.useState(false);

  React.useEffect(() => {
    let interval: any = null;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsActive(false);
      setIsFinished(true);
      addSession({ duration: 25 });
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft, addSession]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const resetTimer = () => {
    setIsActive(false);
    setTimeLeft(25 * 60);
    setIsFinished(false);
  };

  return (
    <div className="h-full flex flex-col items-center justify-center p-6 space-y-12 bg-neutral-950 text-white">
      <AnimatePresence mode="wait">
        {!isFinished ? (
          <motion.div
            key="timer"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            className="flex flex-col items-center space-y-12 w-full"
          >
            <div className="text-center space-y-2">
              <h1 className="text-3xl font-black tracking-tighter uppercase">Odaklanma Zamanı</h1>
              <p className="text-neutral-500 text-xs font-bold uppercase tracking-widest">Sprint Modu: Pomodoro</p>
            </div>

            {/* Timer Circle */}
            <div className="relative w-64 h-64 flex items-center justify-center">
              <svg className="absolute w-full h-full -rotate-90">
                <circle
                  cx="128"
                  cy="128"
                  r="120"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="8"
                  className="text-neutral-900"
                />
                <motion.circle
                  cx="128"
                  cy="128"
                  r="120"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="8"
                  strokeDasharray="754"
                  animate={{ strokeDashoffset: 754 - (754 * (timeLeft / (25 * 60))) }}
                  className="text-primary"
                />
              </svg>
              <div className="text-6xl font-black tabular-nums">{formatTime(timeLeft)}</div>
            </div>

            {/* Controls */}
            <div className="flex items-center space-x-8">
              <button 
                onClick={resetTimer}
                className="p-4 bg-neutral-900 rounded-full text-neutral-400 hover:text-white transition-colors"
              >
                <RotateCcw size={24} />
              </button>
              <button 
                onClick={() => setIsActive(!isActive)}
                className="w-20 h-20 bg-primary rounded-full flex items-center justify-center text-white shadow-2xl shadow-primary/40"
              >
                {isActive ? <Pause size={32} fill="currentColor" /> : <Play size={32} fill="currentColor" className="ml-1" />}
              </button>
              <button className="p-4 bg-neutral-900 rounded-full text-neutral-400">
                <Clock size={24} />
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center text-center space-y-8"
          >
            <div className="w-32 h-32 bg-emerald-500 rounded-full flex items-center justify-center shadow-2xl shadow-emerald-500/20">
              <Trophy size={64} className="text-white" />
            </div>
            <div className="space-y-2">
              <h2 className="text-3xl font-black">Tebrikler!</h2>
              <p className="text-neutral-400 text-sm max-w-[200px]">25 dakikalık odaklanma seansını başarıyla tamamladın.</p>
            </div>
            <button 
              onClick={resetTimer}
              className="px-8 py-4 bg-white text-black font-black rounded-2xl uppercase tracking-widest text-xs"
            >
              Yeni Sprint Başlat
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
