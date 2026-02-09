
import React from 'react';
import { AppView } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  view: AppView;
  setView: (view: AppView) => void;
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  timeLeft: number | null;
  stopTimer: () => void;
}

const Layout: React.FC<LayoutProps> = ({ 
  children, 
  view, 
  setView, 
  darkMode, 
  setDarkMode, 
  timeLeft,
  stopTimer
}) => {
  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'flashcards', label: 'Flashcards' },
    { id: 'grammar', label: 'Grammar' },
    { id: 'rearrange', label: 'Practice' },
    { id: 'about', label: 'About' },
  ];

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'bg-slate-900 text-slate-100' : 'bg-slate-50 text-slate-800'}`}>
      <header className={`sticky top-0 z-50 backdrop-blur-md shadow-sm border-b ${darkMode ? 'bg-slate-900/80 border-slate-700' : 'bg-white/80 border-slate-200'}`}>
        <div className="max-w-5xl mx-auto px-4 py-4 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2" onClick={() => setView('home')}>
            <div className="w-10 h-10 bg-sky-400 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg cursor-pointer">L</div>
            <h1 className="text-xl font-bold tracking-tight cursor-pointer">LinguistLite</h1>
          </div>
          
          <nav className="flex gap-2 sm:gap-4 flex-wrap justify-center">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setView(item.id as AppView)}
                className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                  view === item.id 
                  ? 'bg-sky-500 text-white shadow-md' 
                  : `hover:bg-sky-100 ${darkMode ? 'hover:text-slate-900' : 'text-slate-500'}`
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            {timeLeft !== null && (
              <div className="flex items-center gap-2 px-3 py-1.5 bg-rose-100 text-rose-600 rounded-full font-bold animate-pulse">
                <span className="text-xs uppercase">Session:</span>
                <span>{formatTime(timeLeft)}</span>
                <button onClick={stopTimer} className="hover:text-rose-800 ml-1">✕</button>
              </div>
            )}
            <button 
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2 rounded-full transition-colors ${darkMode ? 'bg-slate-800 text-yellow-400' : 'bg-slate-100 text-slate-600'}`}
            >
              {darkMode ? '☀️' : '🌙'}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8">
        {children}
      </main>

      <footer className={`mt-auto py-12 border-t ${darkMode ? 'border-slate-800 bg-slate-900' : 'border-slate-200 bg-white'}`}>
        <div className="max-w-5xl mx-auto px-4 text-center">
          <p className="text-sm opacity-60">© 2024 LinguistLite. Designed for English Beginners.</p>
          <div className="mt-4 flex justify-center gap-6">
            <span className="text-xl">📚</span>
            <span className="text-xl">☕</span>
            <span className="text-xl">🌍</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
