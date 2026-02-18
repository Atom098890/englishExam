import { create } from "zustand";
import type { EconomicalReviewJson, DeepReviewJson } from "@/lib/supabase/types";

export interface LocalMetrics {
  wordCount: number;
  sentenceCount: number;
  paragraphCount: number;
  avgSentenceLength: number;
  typeTokenRatio: number;
  repeatedWords: { word: string; count: number }[];
  linkingWordCount: number;
  hasIntroduction: boolean;
  hasConclusion: boolean;
  checklistItems: { id: string; label: string; passed: boolean; severity: "error" | "warning" | "info" }[];
}

interface ReviewState {
  review: EconomicalReviewJson | DeepReviewJson | null;
  reviewMode: "economical" | "deep" | null;
  localMetrics: LocalMetrics | null;
  isLoading: boolean;
  error: string | null;
  remainingReviews: { economical: number; deep: number } | null;
  setReview: (review: EconomicalReviewJson | DeepReviewJson, mode: "economical" | "deep") => void;
  setLocalMetrics: (metrics: LocalMetrics) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  setRemainingReviews: (remaining: { economical: number; deep: number }) => void;
  clear: () => void;
}

export const useReviewStore = create<ReviewState>((set) => ({
  review: null,
  reviewMode: null,
  localMetrics: null,
  isLoading: false,
  error: null,
  remainingReviews: null,
  setReview: (review, mode) => set({ review, reviewMode: mode, isLoading: false, error: null }),
  setLocalMetrics: (metrics) => set({ localMetrics: metrics }),
  setLoading: (loading) => set({ isLoading: loading, error: null }),
  setError: (error) => set({ error, isLoading: false }),
  setRemainingReviews: (remaining) => set({ remainingReviews: remaining }),
  clear: () =>
    set({
      review: null,
      reviewMode: null,
      localMetrics: null,
      isLoading: false,
      error: null,
      remainingReviews: null,
    }),
}));
