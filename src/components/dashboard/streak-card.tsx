"use client";

import { Flame } from "lucide-react";
import { useUserStore } from "@/stores/user-store";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function StreakCard() {
  const streakDays = useUserStore((s) => s.streakDays);

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium">Current Streak</CardTitle>
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gold-light">
          <Flame className="h-4 w-4 text-gold-dark" />
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-3xl font-bold">{streakDays} days</div>
        <p className="text-xs text-muted-foreground mt-1">
          Keep practicing daily to maintain your streak
        </p>
      </CardContent>
    </Card>
  );
}
