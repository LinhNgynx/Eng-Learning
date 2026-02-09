
import React, { useState } from 'react';
import { Lesson } from '../types';

interface FlashcardViewProps {
  lesson: Lesson;
  darkMode: boolean;
}

const FlashcardView: React.FC<FlashcardViewProps> = ({ lesson, darkMode }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [showTranslation, setShowTranslation] = useState(false);

  const currentWord = lesson.vocab[currentIndex];

  const handleNext = () => {
    setIsFlipped(false);
    setShowTranslation(false);
    setCurrentIndex((prev) => (prev + 1) % lesson.vocab.length);
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setShowTranslation(false);
    setCurrentIndex((prev) => (prev - 1 + lesson.vocab.length) % lesson.vocab.length);
  };

  return (
    <div className="flex flex-col items-center gap-8 max-w-lg mx-auto">
      <div className="text-center">
        <h2 className="text-3xl font-bold mb-2">Vocabulary Builder</h2>
        <p className="opacity-70">Lesson: {lesson.title} (Học từ vựng)</p>
      </div>

      <div className="w-full h-80 perspective-1000 relative group cursor-pointer" onClick={() => setIsFlipped(!isFlipped)}>
        <div className={`relative w-full h-full text-center transition-transform-700 shadow-xl rounded-3xl ${isFlipped ? 'rotate-y-180' : ''} preserve-3d`} style={{ transformStyle: 'preserve-3d' }}>
          
          {/* Front */}
          <div className={`absolute inset-0 backface-hidden flex flex-col items-center justify-center p-8 rounded-3xl border-2 ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-sky-100'}`}>
            <span className="text-sky-500 font-bold mb-4 uppercase text-xs tracking-widest">Front</span>
            <h3 className="text-5xl font-extrabold tracking-tight">{currentWord.word}</h3>
            <p className="mt-8 text-sm opacity-40 italic">Click to flip / Nhấn để lật</p>
          </div>

          {/* Back */}
          <div className={`absolute inset-0 backface-hidden rotate-y-180 flex flex-col items-center justify-center p-8 rounded-3xl border-2 ${darkMode ? 'bg-slate-700 border-slate-600' : 'bg-sky-50 border-sky-100'}`}>
            <span className="text-rose-400 font-bold mb-4 uppercase text-xs tracking-widest">Meaning</span>
            <p className="text-2xl font-semibold mb-2">{currentWord.meaning}</p>
            <div className="w-16 h-1 bg-sky-200 rounded-full my-4"></div>
            <p className="text-center italic opacity-80 mb-4 px-4">"{currentWord.example}"</p>
            
            {showTranslation && (
              <div className="p-3 bg-white/60 dark:bg-slate-800/60 rounded-2xl animate-fade-in border border-sky-200 dark:border-slate-500">
                 <p className="text-lg font-bold text-sky-600 dark:text-sky-400">{currentWord.translation}</p>
              </div>
            )}
            
            <p className="mt-8 text-sm opacity-40 italic">Click to flip / Nhấn để lật</p>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap justify-center gap-4 w-full">
        <button 
          onClick={(e) => { e.stopPropagation(); handlePrev(); }}
          className={`px-6 py-2 rounded-2xl font-semibold shadow-sm transition-all ${darkMode ? 'bg-slate-800 hover:bg-slate-700' : 'bg-white hover:bg-slate-100'}`}
        >
          ← Prev
        </button>
        <button 
          onClick={(e) => { e.stopPropagation(); setShowTranslation(!showTranslation); }}
          className="px-6 py-2 rounded-2xl font-bold bg-sky-500 text-white shadow-lg hover:bg-sky-600 active:scale-95 transition-all"
        >
          {showTranslation ? "Hide VI" : "Show VI Translation"}
        </button>
        <button 
          onClick={(e) => { e.stopPropagation(); handleNext(); }}
          className={`px-6 py-2 rounded-2xl font-semibold shadow-sm transition-all ${darkMode ? 'bg-slate-800 hover:bg-slate-700' : 'bg-white hover:bg-slate-100'}`}
        >
          Next →
        </button>
      </div>

      <div className="flex gap-2">
        {lesson.vocab.map((_, i) => (
          <div 
            key={i} 
            className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${i === currentIndex ? 'bg-sky-500 w-8' : 'bg-slate-300'}`}
          />
        ))}
      </div>
    </div>
  );
};

export default FlashcardView;
