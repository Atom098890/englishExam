"use client";

import { useReviewStore } from "@/stores/review-store";
import { useEditorStore } from "@/stores/editor-store";
import type {
  EconomicalReviewJson,
  DeepReviewJson,
} from "@/lib/supabase/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AnnotatedText } from "./annotated-text";

const CRITERIA_LABELS = {
  task_response: "Task Response",
  coherence: "Coherence & Cohesion",
  lexical_resource: "Lexical Resource",
  grammar: "Grammar",
};

function isDeepReview(
  review: EconomicalReviewJson | DeepReviewJson
): review is DeepReviewJson {
  return "annotations" in review;
}

function getBandColor(score: number): string {
  if (score >= 7) return "text-green-600 dark:text-green-400";
  if (score >= 6) return "text-gold-dark dark:text-gold";
  if (score >= 5) return "text-orange-600 dark:text-orange-400";
  return "text-red-600 dark:text-red-400";
}

export function ReviewDisplay() {
  const review = useReviewStore((s) => s.review);
  const reviewMode = useReviewStore((s) => s.reviewMode);
  const error = useReviewStore((s) => s.error);
  const clearReview = useReviewStore((s) => s.clear);
  const resetEditor = useEditorStore((s) => s.reset);

  function handleNewEssay() {
    clearReview();
    resetEditor();
  }

  if (error) {
    return (
      <Card className="border-red-200 dark:border-red-800">
        <CardContent className="pt-6">
          <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
        </CardContent>
      </Card>
    );
  }

  if (!review) return null;

  return (
    <div className="space-y-4">
      {/* Overall Band */}
      <Card>
        <CardContent className="flex items-center justify-between pt-6">
          <div>
            <p className="text-sm text-muted-foreground">Overall Band Score</p>
            <p className={`text-3xl font-bold ${getBandColor(review.overall_band)}`}>
              {review.overall_band}
            </p>
          </div>
          <Badge className="rounded-full bg-gold-light text-foreground border-gold/30">
            {reviewMode === "deep" ? "Deep Review" : "Quick Review"}
          </Badge>
        </CardContent>
      </Card>

      {/* Criteria Scores */}
      <div className="grid gap-4 md:grid-cols-2">
        {(Object.keys(CRITERIA_LABELS) as (keyof typeof CRITERIA_LABELS)[]).map(
          (key) => {
            const criterion = review[key];
            return (
              <Card key={key}>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm flex items-center justify-between">
                    {CRITERIA_LABELS[key]}
                    <span className={`text-lg font-bold ${getBandColor(criterion.score)}`}>
                      {criterion.score}
                    </span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {isDeepReview(review) ? (
                    <div className="space-y-2 text-sm">
                      <p>
                        <span className="font-medium text-green-600">+</span>{" "}
                        {(criterion as DeepReviewJson["task_response"]).strengths}
                      </p>
                      <p>
                        <span className="font-medium text-red-600">-</span>{" "}
                        {(criterion as DeepReviewJson["task_response"]).weaknesses}
                      </p>
                      <p className="text-muted-foreground">
                        {(criterion as DeepReviewJson["task_response"]).suggestions}
                      </p>
                    </div>
                  ) : (
                    <p className="text-sm text-muted-foreground">
                      {(criterion as EconomicalReviewJson["task_response"]).comment}
                    </p>
                  )}
                </CardContent>
              </Card>
            );
          }
        )}
      </div>

      {/* Top Fixes */}
      {review.top_fixes.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Top Fixes</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {review.top_fixes.map((fix, i) => (
              <div key={i} className="rounded-xl bg-accent border border-border/50 p-3 space-y-1">
                <p className="text-sm font-medium">{fix.issue}</p>
                <p className="text-sm text-muted-foreground">{fix.fix}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Annotations (Deep mode only) */}
      {isDeepReview(review) && review.annotations.length > 0 && (
        <AnnotatedText annotations={review.annotations} />
      )}

      {/* Summary */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm">Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm">{review.summary}</p>
        </CardContent>
      </Card>

      {/* Start new session */}
      <Button
        onClick={handleNewEssay}
        className="w-full rounded-xl bg-gold hover:bg-gold-dark text-foreground"
      >
        Write New Essay
      </Button>
    </div>
  );
}
