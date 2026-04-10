export type Level = 'A1' | 'A2' | 'B1';
export type Topic = 'Daily life' | 'Food' | 'Weather' | 'School' | 'Hobbies' | 'Daily Routine';

export interface Vocabulary {
  word: string;
  ipa?: string;
  meaning: string;
  example: string;
  audioUrl?: string;
}

export interface Task {
  question?: string;
  instruction?: string;
  sampleAnswer: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string; // Detailed explanation in Vietnamese
}

export interface LearningData {
  level: Level;
  topic: Topic;
  vocabulary: Vocabulary[];
  ideas: string[];
  questions: string[]; // Keep for compatibility or derive from tasks
  speakingTask?: Task;
  writingTask?: Task;
  quiz?: QuizQuestion[];
}

export interface Feedback {
  speaking: {
    pronunciation: number;
    fluency: number;
    grammar: number;
    feedback: string;
    improvedAnswer: string;
  };
  writing: {
    correctedVersion: string;
    mistakesExplanation: string;
    betterVocabulary: string[];
    improvedVersion: string;
  };
}
