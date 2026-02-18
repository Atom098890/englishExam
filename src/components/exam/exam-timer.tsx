"use client";

import { useTimerStore } from "@/stores/timer-store";
import { cn } from "@/lib/utils";

export function ExamTimer() {
  const seconds = useTimerStore((s) => s.secondsRemaining);
  const isRunning = useTimerStore((s) => s.isRunning);

  const minutes = Math.floor(seconds / 60);
  const secs = seconds % 60;

  const isWarning = seconds <= 300 && seconds > 60; // last 5 min
  const isCritical = seconds <= 60; // last 1 min

  return (
    <div
      className={cn(
        "font-mono text-2xl font-bold tabular-nums",
        isCritical
          ? "text-red-500 animate-pulse"
          : isWarning
            ? "text-yellow-500"
            : "text-foreground"
      )}
    >
      {isRunning || seconds > 0
        ? `${String(minutes).padStart(2, "0")}:${String(secs).padStart(2, "0")}`
        : "Time's up!"}
    </div>
  );
}
