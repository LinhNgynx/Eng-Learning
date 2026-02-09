
import React, { useState, useEffect, useRef } from 'react';
import { LESSONS } from './constants';
import { AppView } from './types';
import Layout from './components/Layout';
import FlashcardView from './components/FlashcardView';
import GrammarView from './components/GrammarView';
import RearrangeView from './components/RearrangeView';

const App: React.FC = () => {
  const [view, setView] = useState<AppView>('home');
  const [darkMode, setDarkMode] = useState(false);
  const [currentLessonIndex, setCurrentLessonIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState<number | null>(null);
  const [showSessionEnd, setShowSessionEnd] = useState(false);
  
  const timerRef = useRef<number | null>(null);

  const currentLesson = LESSONS[currentLessonIndex];

  useEffect(() => {
    if (timeLeft !== null && timeLeft > 0) {
      timerRef.current = window.setInterval(() => {
        setTimeLeft((prev) => (prev !== null && prev > 0 ? prev - 1 : 0));
      }, 1000);
    } else if (timeLeft === 0) {
      if (timerRef.current) clearInterval(timerRef.current);
      setShowSessionEnd(true);
      setTimeLeft(null);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [timeLeft]);

  const startTimer = (minutes: number) => {
    setTimeLeft(minutes * 60);
    setShowSessionEnd(false);
  };

  const stopTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    setTimeLeft(null);
  };

  const changeLesson = (dir: 'next' | 'prev') => {
    if (dir === 'next') {
      setCurrentLessonIndex((prev) => (prev + 1) % LESSONS.length);
    } else {
      setCurrentLessonIndex((prev) => (prev - 1 + LESSONS.length) % LESSONS.length);
    }
  };

  const renderContent = () => {
    if (showSessionEnd) {
      return (
        <div className="flex flex-col items-center justify-center py-20 text-center animate-fade-in">
          <div className="w-24 h-24 bg-rose-100 rounded-full flex items-center justify-center text-4xl mb-6">⏰</div>
          <h2 className="text-4xl font-bold mb-2">Great job! Session finished.</h2>
          <p className="text-xl opacity-70 mb-8 max-w-md">Bạn đã hoàn thành phiên học! Hãy tiếp tục rèn luyện nhé.</p>
          <button 
            onClick={() => setShowSessionEnd(false)}
            className="px-8 py-3 bg-sky-500 text-white rounded-2xl font-bold shadow-lg hover:bg-sky-600 transition-all"
          >
            Back to Lessons
          </button>
        </div>
      );
    }

    switch (view) {
      case 'home':
        return (
          <div className="space-y-12 animate-fade-in">
            <section className="text-center py-12">
              <h2 className="text-5xl font-extrabold mb-4 tracking-tight">Learn English <span className="text-sky-500">with LinguistLite.</span></h2>
              <p className="text-xl opacity-70 max-w-2xl mx-auto">Master basic English through vocabulary, grammar stories, and interactive practice. Designed for Vietnamese learners.</p>
              <button 
                onClick={() => setView('flashcards')}
                className="mt-8 px-10 py-4 bg-sky-500 text-white rounded-2xl font-bold text-xl shadow-xl hover:bg-sky-600 hover:scale-105 transition-all active:scale-95"
              >
                Start Learning Now!
              </button>
            </section>

            <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className={`p-8 rounded-3xl border transition-all hover:scale-105 cursor-pointer ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100 shadow-sm'}`} onClick={() => setView('flashcards')}>
                <div className="text-4xl mb-4">🗂️</div>
                <h3 className="text-xl font-bold mb-2">Vocabulary</h3>
                <p className="opacity-70">Flashcards with EN-VI translations to build your core word list.</p>
              </div>
              <div className={`p-8 rounded-3xl border transition-all hover:scale-105 cursor-pointer ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100 shadow-sm'}`} onClick={() => setView('grammar')}>
                <div className="text-4xl mb-4">📖</div>
                <h3 className="text-xl font-bold mb-2">Grammar Story</h3>
                <p className="opacity-70">Read stories and complete exercises to master grammar rules naturally.</p>
              </div>
              <div className={`p-8 rounded-3xl border transition-all hover:scale-105 cursor-pointer ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100 shadow-sm'}`} onClick={() => setView('rearrange')}>
                <div className="text-4xl mb-4">🧩</div>
                <h3 className="text-xl font-bold mb-2">Word Practice</h3>
                <p className="opacity-70">Rearrange words Duolingo-style to master English sentence structure.</p>
              </div>
            </section>

            <section className={`p-8 rounded-3xl border ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-sky-50 border-sky-100'}`}>
              <div className="flex flex-col md:flex-row items-center gap-8">
                <div className="flex-1">
                  <h3 className="text-2xl font-bold mb-2">Session Timer (Hẹn giờ)</h3>
                  <p className="opacity-70 mb-6">Choose a focused time for your study session today.</p>
                  <div className="flex gap-4">
                    <button 
  onClick={() => startTimer(5)} 
  className="px-6 py-2 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-800 rounded-xl font-bold shadow-sm hover:shadow-md hover:bg-slate-50 dark:hover:bg-slate-800 active:scale-95 transition-all"
>
  5 Min Session
</button>
                    <button onClick={() => startTimer(10)} className="px-6 py-2 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-800 rounded-xl font-bold shadow-sm hover:shadow-md hover:bg-slate-50 dark:hover:bg-slate-800 active:scale-95 transition-all">10 Min Session</button>
                  </div>
                </div>
                <div className="text-70xl md:text-8xl opacity-20">⏲️</div>
              </div>
            </section>

            <section className="space-y-6">
              <h3 className="text-2xl font-bold">Current Lessons (Bài học)</h3>
              <div className="flex flex-col gap-4">
                {LESSONS.map((lesson, idx) => (
                  <div 
                    key={lesson.id}
                    onClick={() => setCurrentLessonIndex(idx)}
                    className={`p-6 rounded-2xl border flex justify-between items-center cursor-pointer transition-all ${
                      currentLessonIndex === idx 
                      ? 'bg-sky-500 text-white shadow-lg border-sky-600 scale-[1.02]' 
                      : `hover:bg-sky-100 ${darkMode ? 'bg-slate-800 border-slate-700 hover:text-slate-900' : 'bg-white border-slate-100'}`
                    }`}
                  >
                    <div>
                      <p className={`text-xs uppercase font-bold mb-1 ${currentLessonIndex === idx ? 'text-sky-100' : 'text-sky-500'}`}>Lesson {idx + 1}</p>
                      <h4 className="text-lg font-bold">{lesson.title}</h4>
                      <p className={`text-sm ${currentLessonIndex === idx ? 'text-sky-100 opacity-80' : 'opacity-60'}`}>Topic: {lesson.topic}</p>
                    </div>
                    {currentLessonIndex === idx && <span className="text-2xl">★</span>}
                  </div>
                ))}
              </div>
            </section>
          </div>
        );
      case 'flashcards':
        return <FlashcardView lesson={currentLesson} darkMode={darkMode} />;
      case 'grammar':
        return <GrammarView lesson={currentLesson} darkMode={darkMode} />;
      case 'rearrange':
        return <RearrangeView lesson={currentLesson} darkMode={darkMode} />;
      case 'about':
        return (
          <div className="max-w-2xl mx-auto py-12 space-y-8 animate-fade-in">
             <div className="text-center">
              <div className="w-20 h-20 bg-sky-100 rounded-full flex items-center justify-center text-4xl mx-auto mb-6">ℹ️</div>
              <h2 className="text-4xl font-bold mb-4">About the App</h2>
              <p className="text-xl opacity-70">English learning for Beginners (EN-VI).</p>
            </div>
            
            <div className={`p-8 rounded-3xl space-y-6 ${darkMode ? 'bg-slate-800' : 'bg-white shadow-xl'}`}>
              <div>
                <h4 className="text-xl font-bold mb-2">Learn at your own pace</h4>
                <p className="opacity-80">This app is designed to help you master basic English through context. No data is stored, allowing you to repeat lessons as often as you like.</p>
              </div>
              <div className="h-px bg-slate-200 dark:bg-slate-700"></div>
              <div>
                <h4 className="text-xl font-bold mb-2">Translation (Dịch thuật)</h4>
                <p className="opacity-80">Every section includes an optional Vietnamese translation to bridge the gap between English and your native language.</p>
              </div>
              <p className="text-center font-bold text-sky-500">Chúc bạn học tập vui vẻ!</p>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <Layout 
      view={view} 
      setView={setView} 
      darkMode={darkMode} 
      setDarkMode={setDarkMode}
      timeLeft={timeLeft}
      stopTimer={stopTimer}
    >
      {view !== 'home' && view !== 'about' && !showSessionEnd && (
        <div className={`flex justify-between items-center mb-10 p-4 rounded-2xl border transition-all ${
  darkMode 
    ? 'bg-slate-800/50 border-slate-700' 
    : 'bg-white border-slate-200 shadow-sm'
}`}>
  
  {/* Prev Button - Now identical to Next */}
  <button 
    onClick={() => changeLesson('prev')}
    className={`px-5 py-2 rounded-xl font-bold transition-all active:scale-95 ${
      darkMode 
        ? 'bg-slate-700 text-slate-200 hover:bg-slate-600' 
        : 'bg-slate-100 text-slate-700 hover:bg-sky-100 hover:text-sky-700'
    }`}
  >
    ← Prev
  </button>

  <div className="text-center">
    <p className={`text-[10px] tracking-widest uppercase font-black mb-1 ${
      darkMode ? 'text-slate-500' : 'text-slate-400'
    }`}>
      LinguistLite EN-VI
    </p>
    <h3 className={`font-bold text-lg ${darkMode ? 'text-white' : 'text-slate-800'}`}>
      {currentLesson.title}
    </h3>
  </div>

  {/* Next Button - Now identical to Prev */}
  <button 
    onClick={() => changeLesson('next')}
    className={`px-5 py-2 rounded-xl font-bold transition-all active:scale-95 ${
      darkMode 
        ? 'bg-slate-700 text-slate-200 hover:bg-slate-600' 
        : 'bg-slate-100 text-slate-700 hover:bg-sky-100 hover:text-sky-700'
    }`}
  >
    Next →
  </button>
</div>
      )}

      {renderContent()}
    </Layout>
  );
};

export default App;
