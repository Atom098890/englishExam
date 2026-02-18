"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface Annotation {
  sentence: string;
  issue_type: "grammar" | "vocabulary" | "coherence" | "task";
  explanation: string;
  suggestion: string;
}

interface AnnotatedTextProps {
  annotations: Annotation[];
}

const TYPE_COLORS = {
  grammar: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300",
  vocabulary: "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300",
  coherence: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300",
  task: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300",
};

export function AnnotatedText({ annotations }: AnnotatedTextProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-sm">
          Detailed Annotations ({annotations.length})
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {annotations.map((ann, i) => (
          <div key={i} className="space-y-2 rounded-md border p-3">
            <div className="flex items-start justify-between gap-2">
              <p className="text-sm italic text-muted-foreground">
                &ldquo;{ann.sentence}&rdquo;
              </p>
              <Badge className={TYPE_COLORS[ann.issue_type]} variant="outline">
                {ann.issue_type}
              </Badge>
            </div>
            <p className="text-sm">{ann.explanation}</p>
            <p className="text-sm font-medium text-green-700 dark:text-green-400">
              Suggestion: {ann.suggestion}
            </p>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
