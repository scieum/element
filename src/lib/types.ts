export type AppPhase = 'landing' | 'quiz' | 'recommending' | 'result' | 'chat';

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  category: 'branch' | 'interest' | 'hobby' | 'career' | 'personality' | 'preference';
}

export interface QuizAnswer {
  questionId: number;
  answer: string;
}

export interface ElementRecommendation {
  rank: number;
  symbol: string;
  name: string;
  atomicNumber: number;
  reason: string;
}

export interface SelectedElement {
  symbol: string;
  name: string;
  atomicNumber: number;
}

export interface ParsedResponse {
  stage: number | null;
  options: string[];
  cleanText: string;
}
