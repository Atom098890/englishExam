export interface GrammarExercise {
  id: string;
  topic: string;
  subtopic: string | null;
  exercise_type: "fill_blank" | "multiple_choice" | "error_correction";
  instruction: string;
  question: string;
  options: string[] | null;
  correct_answer: string;
  explanation: string;
  band_level: 5 | 6 | 7 | 8;
  created_at: string;
}

export interface GrammarAttempt {
  id: string;
  user_id: string;
  exercise_id: string;
  user_answer: string;
  is_correct: boolean;
  created_at: string;
}

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: Profile;
        Insert: Omit<Profile, "created_at" | "updated_at">;
        Update: Partial<Omit<Profile, "id" | "created_at">>;
      };
      prompts: {
        Row: Prompt;
        Insert: Omit<Prompt, "id" | "created_at">;
        Update: Partial<Omit<Prompt, "id" | "created_at">>;
      };
      submissions: {
        Row: Submission;
        Insert: Omit<Submission, "id" | "submitted_at">;
        Update: Partial<Omit<Submission, "id" | "submitted_at">>;
      };
      ai_reviews: {
        Row: AiReview;
        Insert: Omit<AiReview, "id" | "created_at">;
        Update: Partial<Omit<AiReview, "id" | "created_at">>;
      };
      phrase_bank: {
        Row: PhraseEntry;
        Insert: Omit<PhraseEntry, "id" | "created_at">;
        Update: Partial<Omit<PhraseEntry, "id" | "created_at">>;
      };
      user_limits: {
        Row: UserLimit;
        Insert: Omit<UserLimit, "id">;
        Update: Partial<Omit<UserLimit, "id">>;
      };
    };
  };
}

export interface Profile {
  id: string;
  email: string;
  display_name: string | null;
  target_band: 5 | 6 | 7 | 8;
  streak_days: number;
  last_active_date: string | null;
  created_at: string;
  updated_at: string;
}

export interface Prompt {
  id: string;
  task_type: 1 | 2;
  title: string;
  body: string;
  difficulty: 5 | 6 | 7 | 8;
  tags: string[];
  created_at: string;
}

export interface Submission {
  id: string;
  user_id: string;
  prompt_id: string | null;
  essay_text: string;
  word_count: number;
  mode: "practice" | "exam" | "section";
  section_type: "intro" | "body" | "conclusion" | null;
  target_band: number;
  time_spent_seconds: number | null;
  submitted_at: string;
}

export interface AiReview {
  id: string;
  submission_id: string;
  user_id: string;
  review_mode: "economical" | "deep";
  cache_key: string;
  rubric_version: number;
  task_response_score: number | null;
  coherence_score: number | null;
  lexical_score: number | null;
  grammar_score: number | null;
  overall_band: number | null;
  review_json: EconomicalReviewJson | DeepReviewJson;
  local_metrics: Record<string, unknown> | null;
  tokens_used: number | null;
  created_at: string;
}

export interface PhraseEntry {
  id: string;
  category: "linking" | "opener" | "collocation" | "paraphrase" | "structure" | "cliche";
  subcategory: string | null;
  phrase: string;
  band_min: number;
  band_max: number;
  essay_type: string | null;
  is_cliche: boolean;
  example_sentence: string | null;
  created_at: string;
}

export interface UserLimit {
  id: string;
  user_id: string;
  date: string;
  economical_reviews_used: number;
  deep_reviews_used: number;
}

// AI review JSON structures
export interface EconomicalReviewJson {
  task_response: { score: number; comment: string };
  coherence: { score: number; comment: string };
  lexical_resource: { score: number; comment: string };
  grammar: { score: number; comment: string };
  overall_band: number;
  top_fixes: { issue: string; fix: string }[];
  summary: string;
}

export interface DeepReviewJson {
  task_response: {
    score: number;
    strengths: string;
    weaknesses: string;
    suggestions: string;
  };
  coherence: {
    score: number;
    strengths: string;
    weaknesses: string;
    suggestions: string;
  };
  lexical_resource: {
    score: number;
    strengths: string;
    weaknesses: string;
    suggestions: string;
  };
  grammar: {
    score: number;
    strengths: string;
    weaknesses: string;
    suggestions: string;
  };
  overall_band: number;
  annotations: {
    sentence: string;
    issue_type: "grammar" | "vocabulary" | "coherence" | "task";
    explanation: string;
    suggestion: string;
  }[];
  top_fixes: { issue: string; fix: string }[];
  summary: string;
}
