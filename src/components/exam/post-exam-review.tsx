"use client";

import { useState } from "react";
import { useUserStore } from "@/stores/user-store";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LoadingSpinner } from "@/components/shared/loading-spinner";
import { ReviewDisplay } from "@/components/practice/review-display";
import { useReviewStore } from "@/stores/review-store";

interface PostExamReviewProps {
  essayText: string;
  wordCount: number;
  timeSpent: number;
}

export function PostExamReview({
  essayText,
  wordCount,
  timeSpent,
}: PostExamReviewProps) {
  const targetBand = useUserStore((s) => s.targetBand);
  const setStreakDays = useUserStore((s) => s.setStreakDays);
  const review = useReviewStore((s) => s.review);
  const isLoading = useReviewStore((s) => s.isLoading);
  const setReview = useReviewStore((s) => s.setReview);
  const setLoading = useReviewStore((s) => s.setLoading);
  const setError = useReviewStore((s) => s.setError);
  const setRemainingReviews = useReviewStore((s) => s.setRemainingReviews);
  const [reviewed, setReviewed] = useState(false);

  const minutes = Math.floor(timeSpent / 60);
  const seconds = timeSpent % 60;

  async function handleReview(mode: "economical" | "deep") {
    setLoading(true);
    try {
      const response = await fetch("/api/review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          essayText,
          targetBand,
          reviewMode: mode,
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        setError(data.error ?? "Review failed");
      } else {
        setReview(data.review, mode);
        setReviewed(true);
      }
      if (data.remainingReviews) {
        setRemainingReviews(data.remainingReviews);
      }
      if (data.streakDays !== undefined) {
        setStreakDays(data.streakDays);
      }
    } catch {
      setError("Failed to connect to review service");
    }
  }

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>Exam Complete</CardTitle>
        </CardHeader>
        <CardContent className="flex gap-6">
          <div className="flex flex-col items-center rounded-xl bg-accent border border-border/40 px-6 py-3">
            <span className="text-2xl font-bold">{minutes}m {seconds}s</span>
            <span className="text-xs text-muted-foreground">Time</span>
          </div>
          <div className="flex flex-col items-center rounded-xl bg-accent border border-border/40 px-6 py-3">
            <span className="text-2xl font-bold">{wordCount}</span>
            <span className="text-xs text-muted-foreground">Words</span>
          </div>
        </CardContent>
      </Card>

      {!reviewed && !isLoading && (
        <div className="flex gap-3">
          <Button onClick={() => handleReview("economical")} className="rounded-xl bg-gold hover:bg-gold-dark text-foreground">
            Get Quick Review
          </Button>
          <Button variant="outline" onClick={() => handleReview("deep")} className="rounded-xl">
            Get Deep Review
          </Button>
        </div>
      )}

      {isLoading && <LoadingSpinner text="Analyzing your exam essay..." />}

      {review && <ReviewDisplay />}
    </div>
  );
}
