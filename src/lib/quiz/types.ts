export interface QuizAnswer {
  questionId: string;
  selectedIndex: number;
  correctIndex: number;
}

export interface QuizResult {
  total: number;
  correct: number;
  incorrect: number;
  percentage: number;
  answers: QuizAnswer[];
}

export interface QuizQuestion {
  id: string;
  text: string;
  codeSnippet: string | null;
  options: string[];
  correctAnswer: number;
  explanation: string;
  category: string;
  difficulty: string;
}
