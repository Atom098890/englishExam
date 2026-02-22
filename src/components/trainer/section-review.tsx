"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface SectionReviewProps {
  review: {
    score: number;
    feedback: string;
    improved_version: string;
    tips: string[];
  };
}

export function SectionReview({ review }: SectionReviewProps) {
  return (
    <div className="space-y-3">
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm flex items-center justify-between">
            Feedback
            <span className="inline-flex items-center justify-center h-9 w-9 rounded-full bg-gold text-sm font-bold">
              {review.score}
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm">{review.feedback}</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm">Improved Version</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="rounded-xl bg-accent border border-border/50 p-4">
            <p className="text-sm italic text-muted-foreground whitespace-pre-wrap">
              {review.improved_version}
            </p>
          </div>
        </CardContent>
      </Card>

      {review.tips.length > 0 && (
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Tips</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {review.tips.map((tip, i) => (
                <li key={i} className="flex gap-2 text-sm text-muted-foreground">
                  <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold-light text-xs font-medium text-foreground">
                    {i + 1}
                  </span>
                  {tip}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
