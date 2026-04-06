export interface Option {
  label: string;
  scores: Record<string, number>;
}

export interface Question {
  situation?: string;
  text: string;
  options: Option[];
}

export interface ResultType {
  type: string;
  emoji: string;
  title: string;
  description: string;
  traits: string[];
  gradient: string;
  compatibleWith?: string;
}

export interface QuizData {
  slug: string;
  title: string;
  description: string;
  emoji: string;
  category: string;
  estimatedMinutes: number;
  questions: Question[];
  results: Record<string, ResultType>;
  scoreTypes: string[];
  calculateResult: (scores: Record<string, number>) => string;
}

export interface TestMeta {
  slug: string;
  title: string;
  description: string;
  emoji: string;
  category: string;
  estimatedMinutes: number;
  participantCount?: number;
}

// Supabase DB 타입
export interface Profile {
  id: string;
  username: string | null;
  avatar_emoji: string;
  created_at: string;
}

export interface TestResult {
  id: string;
  test_slug: string;
  user_id: string | null;
  result_type: string;
  scores: Record<string, number>;
  is_public: boolean;
  created_at: string;
}

export interface Post {
  id: string;
  result_id: string;
  user_id: string;
  comment: string | null;
  like_count: number;
  comment_count: number;
  created_at: string;
  // join 데이터
  profiles?: Profile;
  test_results?: TestResult;
  user_liked?: boolean;
}

export interface Comment {
  id: string;
  post_id: string;
  user_id: string;
  content: string;
  created_at: string;
  profiles?: Profile;
}

export interface ChatRoom {
  id: string;
  name: string;
  created_by: string;
  message_count: number;
  created_at: string;
}

export interface ChatMessage {
  id: string;
  room_id: string;
  user_id: string | null;
  nickname: string;
  content: string;
  created_at: string;
}
