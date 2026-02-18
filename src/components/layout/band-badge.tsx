"use client";

import { useUserStore } from "@/stores/user-store";
import { Badge } from "@/components/ui/badge";

export function BandBadge() {
  const targetBand = useUserStore((s) => s.targetBand);

  return (
    <Badge className="rounded-full bg-gold-light text-foreground border-gold/30">
      Target: Band {targetBand}
    </Badge>
  );
}
