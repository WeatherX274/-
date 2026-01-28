
export interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface LessonContent {
  title: string;
  content: string;
  formula?: string;
  example?: {
    problem: string;
    solution: string[];
  };
}

export enum AppTab {
  LEARN = 'learn',
  FORMULAS = 'formulas',
  QUIZ = 'quiz',
  AI_TUTOR = 'ai_tutor'
}
