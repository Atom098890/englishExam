"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface ScoreEntry {
  date: string;
  task_response: number;
  coherence: number;
  lexical: number;
  grammar: number;
  overall: number;
}

interface ProgressChartProps {
  scores: ScoreEntry[];
}

const CRITERIA = [
  { key: "task_response" as const, label: "Task Response", color: "bg-gold" },
  { key: "coherence" as const, label: "Coherence", color: "bg-gold-dark" },
  { key: "lexical" as const, label: "Lexical Resource", color: "bg-chart-4" },
  { key: "grammar" as const, label: "Grammar", color: "bg-chart-5" },
];

export function ProgressChart({ scores }: ProgressChartProps) {
  const latest = scores[scores.length - 1];

  if (!latest) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-medium">Score Progress</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            No reviews yet. Complete a practice or exam to see your scores.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-sm font-medium">Latest Scores</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {CRITERIA.map((c) => (
          <div key={c.key} className="space-y-1.5">
            <div className="flex justify-between text-sm">
              <span>{c.label}</span>
              <span className="font-semibold">{latest[c.key]}</span>
            </div>
            <div className="h-3 rounded-full bg-secondary border border-border/30">
              <div
                className={`h-3 rounded-full ${c.color} transition-all`}
                style={{ width: `${(latest[c.key] / 9) * 100}%` }}
              />
            </div>
          </div>
        ))}
        <div className="pt-3 border-t">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Overall Band</span>
            <span className="inline-flex items-center justify-center h-10 w-10 rounded-full bg-gold text-lg font-bold">
              {latest.overall}
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
