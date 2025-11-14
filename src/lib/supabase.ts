import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Tipos para o banco de dados
export type Profile = {
  id: string;
  email: string | null;
  full_name: string | null;
  created_at: string;
  updated_at: string;
};

export type QuizResult = {
  id: string;
  user_id: string;
  quiz_type: string;
  score: number;
  level: string;
  categories: Record<string, number>;
  strengths: string[];
  challenges: string[];
  recommendations: string[];
  created_at: string;
};

export type QuizAnswer = {
  id: string;
  quiz_result_id: string;
  question_id: string;
  answer_value: string;
  created_at: string;
};

export type Payment = {
  id: string;
  user_id: string;
  amount: number;
  status: string;
  stripe_session_id: string | null;
  created_at: string;
};
