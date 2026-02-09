
export interface Vocabulary {
  id: string;
  word: string;
  meaning: string;
  example: string;
  translation: string; // Vietnamese translation
}

export type GrammarExerciseType = 'choice' | 'fill';

export interface GrammarExercise {
  id: string;
  type: GrammarExerciseType;
  question: string;
  vietnameseQuestion: string;
  options?: string[]; // For multiple choice
  correctAnswer: string;
}

export interface SentenceExercise {
  id: string;
  correct: string;
  translation: string; // Vietnamese translation
}

export interface Lesson {
  id: string;
  title: string;
  topic: string;
  grammarFocus: string;
  grammarExplanation: string;
  vocab: Vocabulary[];
  story: {
    english: string[];
    translation: string[]; // Vietnamese translation
  };
  grammarExercises: GrammarExercise[];
  rearrangeExercises: SentenceExercise[];
}

export type AppView = 'home' | 'flashcards' | 'grammar' | 'rearrange' | 'about';
