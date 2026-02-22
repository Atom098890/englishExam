"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface SubmissionSummary {
  id: string;
  mode: string;
  word_count: number;
  overall_band: number | null;
  submitted_at: string;
}

interface RecentSubmissionsProps {
  submissions: SubmissionSummary[];
}

export function RecentSubmissions({ submissions }: RecentSubmissionsProps) {
  if (submissions.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-medium">
            Recent Submissions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            No submissions yet. Start practicing!
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-sm font-medium">
          Recent Submissions
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {submissions.map((sub) => (
            <div
              key={sub.id}
              className="flex items-center justify-between rounded-xl bg-secondary border border-border/40 p-4"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Badge className="rounded-full bg-gold-light text-foreground border-gold/30 text-xs">
                    {sub.mode}
                  </Badge>
                  <span className="text-sm text-muted-foreground">
                    {sub.word_count} words
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">
                  {new Date(sub.submitted_at).toLocaleDateString()}
                </p>
              </div>
              {sub.overall_band !== null && (
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gold text-sm font-bold">
                  {sub.overall_band}
                </div>
              )}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
