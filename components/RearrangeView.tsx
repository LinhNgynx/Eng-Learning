
import React, { useState, useEffect } from 'react';
import { Lesson } from '../types';

interface RearrangeViewProps {
  lesson: Lesson;
  darkMode: boolean;
}

const RearrangeView: React.FC<RearrangeViewProps> = ({ lesson, darkMode }) => {
  const [exerciseIndex, setExerciseIndex] = useState(0);
  const [availableWords, setAvailableWords] = useState<string[]>([]);
  const [selectedWords, setSelectedWords] = useState<string[]>([]);
  const [result, setResult] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [showTranslation, setShowTranslation] = useState(false);

  const currentExercise = lesson.rearrangeExercises[exerciseIndex];

  useEffect(() => {
    initExercise();
  }, [exerciseIndex, lesson]);

  const initExercise = () => {
    const words = currentExercise.correct.split(' ');
    const shuffled = [...words].sort(() => Math.random() - 0.5);
    setAvailableWords(shuffled);
    setSelectedWords([]);
    setResult('idle');
    setShowTranslation(false);
  };

  const handleWordClick = (word: string, fromAvailable: boolean) => {
    if (result !== 'idle') return;

    if (fromAvailable) {
      const index = availableWords.indexOf(word);
      const newAvailable = [...availableWords];
      newAvailable.splice(index, 1);
      setAvailableWords(newAvailable);
      setSelectedWords([...selectedWords, word]);
    } else {
      const index = selectedWords.lastIndexOf(word);
      const newSelected = [...selectedWords];
      newSelected.splice(index, 1);
      setSelectedWords(newSelected);
      setAvailableWords([...availableWords, word]);
    }
  };

  const checkAnswer = () => {
    const userSentence = selectedWords.join(' ');
    if (userSentence === currentExercise.correct) {
      setResult('correct');
    } else {
      setResult('wrong');
    }
  };

  const nextExercise = () => {
    setExerciseIndex((prev) => (prev + 1) % lesson.rearrangeExercises.length);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-10">
      <div className="text-center">
        <h2 className="text-3xl font-bold mb-2">Build the Sentence</h2>
        <p className="opacity-70">Rearrange the words to match the meaning.</p>
      </div>

      <div className={`p-8 rounded-3xl border min-h-[450px] flex flex-col justify-between ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100 shadow-xl'}`}>
        
        <div>
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-3">
              <span className="text-2xl">🗣️</span>
              <p className={`text-xl font-bold ${showTranslation ? 'text-sky-600 dark:text-sky-400' : ''}`}>
                {showTranslation ? currentExercise.translation : 'Show the hint?'}
              </p>
            </div>
            <button 
              onClick={() => setShowTranslation(!showTranslation)}
              className="text-xs font-bold uppercase tracking-widest text-sky-500 hover:underline"
            >
              {showTranslation ? 'Hide Hint' : 'Show VI Hint'}
            </button>
          </div>

          <div className={`min-h-[120px] p-6 rounded-2xl border-2 border-dashed flex flex-wrap gap-3 items-center mb-8 ${darkMode ? 'border-slate-700 bg-slate-900/30' : 'border-slate-200 bg-slate-50/50'}`}>
            {selectedWords.length === 0 && <p className="text-slate-400 font-medium">Click buttons to build your answer...</p>}
            {selectedWords.map((word, idx) => (
              <button
                key={`${word}-${idx}`}
                onClick={() => handleWordClick(word, false)}
                className={`px-4 py-2 rounded-xl font-bold shadow-md transition-all scale-105 active:scale-95 ${
                  darkMode ? 'bg-sky-700 text-white' : 'bg-sky-500 text-white'
                }`}
              >
                {word}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-3 justify-center mb-8">
            {availableWords.map((word, idx) => (
              <button
                key={`${word}-${idx}`}
                onClick={() => handleWordClick(word, true)}
                className={`px-4 py-2 rounded-xl font-medium shadow-sm border transition-all hover:scale-105 active:scale-95 ${
                  darkMode ? 'bg-slate-700 border-slate-600 hover:bg-slate-600' : 'bg-white border-slate-200 hover:border-sky-300'
                }`}
              >
                {word}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          {result === 'correct' && (
            <div className="p-4 bg-emerald-100 text-emerald-700 rounded-2xl flex items-center gap-3 animate-bounce">
              <span className="text-2xl">✨</span>
              <p className="font-bold">Correct! You're doing great.</p>
            </div>
          )}
          {result === 'wrong' && (
            <div className="p-4 bg-rose-100 text-rose-700 rounded-2xl flex flex-col gap-1">
              <div className="flex items-center gap-3">
                <span className="text-2xl">❌</span>
                <p className="font-bold">Oops! Try again.</p>
              </div>
              <p className="text-sm ml-9 opacity-80">Target: {currentExercise.correct}</p>
            </div>
          )}

          <div className="flex gap-4">
            {result === 'idle' ? (
              <button 
                disabled={selectedWords.length === 0}
                onClick={checkAnswer}
                className={`flex-1 py-4 rounded-2xl font-bold text-lg shadow-lg transition-all active:scale-95 ${
                  selectedWords.length === 0 ? 'bg-slate-300 text-slate-500 cursor-not-allowed' : 'bg-sky-500 text-white hover:bg-sky-600'
                }`}
              >
                Check Answer
              </button>
            ) : (
              <button 
                onClick={nextExercise}
                className="flex-1 py-4 bg-sky-500 text-white rounded-2xl font-bold text-lg shadow-lg hover:bg-sky-600 transition-all"
              >
                Next Challenge
              </button>
            )}
            <button 
              onClick={initExercise}
              className={`px-6 py-4 rounded-2xl font-bold border transition-all ${darkMode ? 'border-slate-700 hover:bg-slate-700' : 'border-slate-200 hover:bg-slate-50'}`}
            >
              Reset
            </button>
          </div>
        </div>
      </div>

      <div className="text-center text-sm opacity-50 font-bold">
        Step {exerciseIndex + 1} of {lesson.rearrangeExercises.length}
      </div>
    </div>
  );
};

export default RearrangeView;
