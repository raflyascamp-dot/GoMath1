export interface SubTopic {
  id: string; // e.g. "pengantar-boolean"
  title: string;
  isCompleted: boolean;
}

export interface Module {
  id: string; // "boolean" | "probability" | "graph"
  title: string;
  badge: string;
  level: string;
  description: string;
  subTopics: SubTopic[];
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number; // Index
  explanation: string;
}

export interface Quiz {
  moduleId: string;
  title: string;
  questions: QuizQuestion[];
}

export interface UserProgress {
  completedTopics: string[]; // List of topic IDs
  quizScores: Record<string, number>; // moduleId -> score (0-100)
  studentName: string;
}
