
import React, { useState, useEffect } from 'react';
import { Lesson, GrammarExercise } from '../types';

interface GrammarViewProps {
  lesson: Lesson;
  darkMode: boolean;
}

const GrammarView: React.FC<GrammarViewProps> = ({ lesson, darkMode }) => {
  const [showTranslation, setShowTranslation] = useState(false);
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [feedback, setFeedback] = useState<Record<string, 'correct' | 'wrong' | null>>({});

  useEffect(() => {
    // Reset exercises when lesson changes
    setUserAnswers({});
    setFeedback({});
  }, [lesson]);

  const handleInputChange = (id: string, value: string) => {
    setUserAnswers(prev => ({ ...prev, [id]: value }));
    setFeedback(prev => ({ ...prev, [id]: null }));
  };

  const checkExercise = (ex: GrammarExercise) => {
    const answer = (userAnswers[ex.id] || '').trim().toLowerCase();
    const correct = ex.correctAnswer.toLowerCase();
    
    if (answer === correct) {
      setFeedback(prev => ({ ...prev, [ex.id]: 'correct' }));
    } else {
      setFeedback(prev => ({ ...prev, [ex.id]: 'wrong' }));
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-12">
      <div className="text-center">
        <h2 className="text-3xl font-bold mb-2">Grammar & Context</h2>
        <p className="opacity-70">Topic: {lesson.topic}</p>
      </div>

      {/* Grammar Explanation */}
      <section className={`p-8 rounded-3xl border ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100 shadow-xl shadow-sky-100/50'}`}>
        <div className="flex items-center gap-4 mb-6">
          <div className="w-12 h-12 bg-amber-100 flex items-center justify-center rounded-2xl text-2xl">📝</div>
          <div>
            <h3 className="text-xl font-bold">Focus: {lesson.grammarFocus}</h3>
            <p className="text-sm opacity-70">Grammar Rule (Ngữ pháp)</p>
          </div>
        </div>
        <div className={`p-6 rounded-2xl border-l-4 border-amber-400 ${darkMode ? 'bg-slate-700/50' : 'bg-amber-50'}`}>
          <p className="text-lg leading-relaxed">{lesson.grammarExplanation}</p>
        </div>
      </section>

      {/* Story Section */}
      <section className={`p-8 rounded-3xl border ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-sky-50 border-sky-100 shadow-xl shadow-sky-100/20'}`}>
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-sky-200 flex items-center justify-center rounded-2xl text-2xl">📖</div>
            <h3 className="text-2xl font-bold">Reading Story</h3>
          </div>
          <button 
            onClick={() => setShowTranslation(!showTranslation)}
            className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${
              showTranslation 
              ? 'bg-sky-500 text-white shadow-lg' 
              : `bg-white ${darkMode ? 'text-slate-900' : 'text-sky-600 shadow-sm border border-sky-100'}`
            }`}
          >
            {showTranslation ? 'Hide Translation' : 'Translate to VI'}
          </button>
        </div>

        <div className="space-y-6">
          {lesson.story.english.map((sentence, idx) => (
            <div key={idx} className="group">
              <p className={`text-xl leading-relaxed font-medium transition-colors ${darkMode ? 'hover:text-sky-300' : 'hover:text-sky-600'}`}>
                {sentence}
              </p>
              {showTranslation && (
                <p className="mt-1 text-sm opacity-60 font-medium text-sky-700 dark:text-sky-300 animate-fade-in">
                  {lesson.story.translation[idx]}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Grammar Exercises Section */}
      <section className={`p-8 rounded-3xl border ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100 shadow-xl'}`}>
        <div className="flex items-center gap-4 mb-8">
          <div className="w-12 h-12 bg-emerald-100 flex items-center justify-center rounded-2xl text-2xl">✅</div>
          <h3 className="text-2xl font-bold">Check Your Understanding</h3>
        </div>

        <div className="space-y-10">
          {lesson.grammarExercises.map((ex, idx) => (
            <div key={ex.id} className={`p-6 rounded-2xl border-2 transition-all ${
              feedback[ex.id] === 'correct' ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20' : 
              feedback[ex.id] === 'wrong' ? 'border-rose-500 bg-rose-50 dark:bg-rose-900/20' : 
              darkMode ? 'border-slate-700 bg-slate-900/40' : 'border-slate-100 bg-slate-50'
            }`}>
              <div className="flex justify-between items-start mb-4">
                <span className="text-xs font-bold uppercase tracking-widest text-slate-400">Exercise {idx + 1}</span>
                {feedback[ex.id] === 'correct' && <span className="text-emerald-500 font-bold text-sm">Correct! ✨</span>}
                {feedback[ex.id] === 'wrong' && <span className="text-rose-500 font-bold text-sm">Try again! ❌</span>}
              </div>

              <div className="mb-4">
                <p className="text-xl font-bold mb-1">{ex.question}</p>
                {showTranslation && (
                  <p className="text-sm opacity-60 italic text-sky-600 dark:text-sky-400">{ex.vietnameseQuestion}</p>
                )}
              </div>

              {ex.type === 'choice' ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {ex.options?.map(opt => (
                    <button
                      key={opt}
                      onClick={() => handleInputChange(ex.id, opt)}
                      className={`px-4 py-3 rounded-xl border-2 font-bold transition-all ${
                        userAnswers[ex.id] === opt 
                        ? 'bg-sky-500 text-white border-sky-600' 
                        : darkMode ? 'bg-slate-800 border-slate-700 hover:border-sky-500' : 'bg-white border-slate-200 hover:border-sky-300'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              ) : (
                <input
                  type="text"
                  placeholder="Type your answer here..."
                  className={`w-full px-4 py-3 rounded-xl border-2 font-bold outline-none transition-all ${
                    darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200 focus:border-sky-500'
                  }`}
                  value={userAnswers[ex.id] || ''}
                  onChange={(e) => handleInputChange(ex.id, e.target.value)}
                />
              )}

              <div className="mt-6 flex gap-3">
                <button 
                  onClick={() => checkExercise(ex)}
                  className="px-6 py-2 bg-sky-500 text-white rounded-xl font-bold shadow-md hover:bg-sky-600 transition-all active:scale-95"
                >
                  Check
                </button>
                {feedback[ex.id] === 'wrong' && (
                   <p className="text-sm self-center text-rose-500 font-medium">Answer: {ex.correctAnswer}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default GrammarView;
