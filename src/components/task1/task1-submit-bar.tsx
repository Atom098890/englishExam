"use client";

import { useEditorStore } from "@/stores/editor-store";
import { useUserStore } from "@/stores/user-store";
import { useReviewStore } from "@/stores/review-store";
import { Button } from "@/components/ui/button";
import { LoadingSpinner } from "@/components/shared/loading-spinner";

export function Task1SubmitBar() {
  const text = useEditorStore((s) => s.text);
  const wordCount = useEditorStore((s) => s.wordCount);
  const selectedPrompt = useEditorStore((s) => s.selectedPrompt);
  const targetBand = useUserStore((s) => s.targetBand);
  const setStreakDays = useUserStore((s) => s.setStreakDays);
  const isLoading = useReviewStore((s) => s.isLoading);
  const setReview = useReviewStore((s) => s.setReview);
  const setLocalMetrics = useReviewStore((s) => s.setLocalMetrics);
  const setLoading = useReviewStore((s) => s.setLoading);
  const setError = useReviewStore((s) => s.setError);
  const setRemainingReviews = useReviewStore((s) => s.setRemainingReviews);
  const remainingReviews = useReviewStore((s) => s.remainingReviews);

  async function handleReview(mode: "economical" | "deep") {
    if (!text.trim() || wordCount < 50) return;
    setLoading(true);

    try {
      const response = await fetch("/api/review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          essayText: text,
          targetBand,
          reviewMode: mode,
          promptId: selectedPrompt?.id,
          taskType: 1,
          taskData: selectedPrompt?.body ?? "",
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error ?? "Review failed");
        if (data.remainingReviews) setRemainingReviews(data.remainingReviews);
        return;
      }

      setReview(data.review, mode);
      if (data.localMetrics) setLocalMetrics(data.localMetrics);
      if (data.remainingReviews) setRemainingReviews(data.remainingReviews);
      if (data.streakDays !== undefined) setStreakDays(data.streakDays);
    } catch {
      setError("Failed to connect to review service");
    } finally {
      setLoading(false);
    }
  }

  const minWords = 150;
  const canSubmit = text.trim().length > 0 && wordCount >= 50 && !isLoading;
  const meetsMinimum = wordCount >= minWords;

  return (
    <div className="flex items-center gap-3 rounded-2xl border bg-card p-4">
      {isLoading ? (
        <LoadingSpinner text="Reviewing your response..." />
      ) : (
        <>
          <Button
            onClick={() => handleReview("economical")}
            disabled={!canSubmit}
            className="rounded-xl bg-gold hover:bg-gold-dark text-foreground"
          >
            Quick Review
          </Button>
          <Button
            variant="outline"
            onClick={() => handleReview("deep")}
            disabled={!canSubmit}
            className="rounded-xl"
          >
            Deep Review
          </Button>
          <span className={`text-xs ml-2 ${meetsMinimum ? "text-muted-foreground" : "text-amber-500"}`}>
            {wordCount} / {minWords} words minimum
          </span>
          {remainingReviews && (
            <span className="text-xs text-muted-foreground ml-auto">
              Remaining: {remainingReviews.economical} quick / {remainingReviews.deep} deep
            </span>
          )}
        </>
      )}
    </div>
  );
}
