"use client";

import { cn } from "@/lib/utils";

interface WordCounterProps {
  count: number;
  minimum?: number;
  target?: number;
}

export function WordCounter({ count, minimum = 250, target = 280 }: WordCounterProps) {
  const color =
    count < minimum * 0.8
      ? "text-red-500"
      : count < minimum
        ? "text-yellow-500"
        : count >= target
          ? "text-green-500"
          : "text-muted-foreground";

  return (
    <span className={cn("text-sm font-mono tabular-nums", color)}>
      {count} words
    </span>
  );
}
