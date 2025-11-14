// Types para o Cuidar.me

export type QuizType = "trauma" | "tdah" | "eq" | "wellbeing";

export type QuestionType = "scale" | "multiple" | "yesno";

export interface Question {
  id: string;
  text: string;
  type: QuestionType;
  category: string;
  weight: number;
  options?: string[];
  scaleLabels?: {
    min: string;
    max: string;
  };
}

export interface QuizAnswer {
  questionId: string;
  value: number | string;
}

export interface QuizResult {
  quizType: QuizType;
  score: number;
  level: "low" | "medium" | "high";
  categories: {
    [key: string]: number;
  };
  strengths: string[];
  challenges: string[];
  recommendations: string[];
  timestamp: Date;
}

export interface DailyExercise {
  id: string;
  title: string;
  description: string;
  duration: string;
  category: string;
  completed: boolean;
}

export interface UserProfile {
  id: string;
  email?: string;
  name?: string;
  completedQuizzes: QuizType[];
  results: QuizResult[];
  dailyProgress: {
    date: string;
    exercisesCompleted: number;
    streak: number;
  }[];
}
