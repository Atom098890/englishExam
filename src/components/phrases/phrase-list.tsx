"use client";

import { useState, useMemo } from "react";
import type { PhraseEntry } from "@/lib/supabase/types";
import { useUserStore } from "@/stores/user-store";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { PhraseFilters } from "./phrase-filters";
import { ClicheAlert } from "./cliche-alert";

interface PhraseListProps {
  phrases: PhraseEntry[];
}

export function PhraseList({ phrases }: PhraseListProps) {
  const targetBand = useUserStore((s) => s.targetBand);
  const [category, setCategory] = useState("all");
  const [bandMin, setBandMin] = useState(5);

  const filtered = useMemo(() => {
    return phrases.filter((p) => {
      if (category !== "all" && p.category !== category) return false;
      if (p.band_min > bandMin) return false;
      return true;
    });
  }, [phrases, category, bandMin]);

  // Group by subcategory
  const grouped = useMemo(() => {
    const map = new Map<string, PhraseEntry[]>();
    for (const p of filtered) {
      const key = p.subcategory ?? p.category;
      if (!map.has(key)) map.set(key, []);
      map.get(key)!.push(p);
    }
    return Array.from(map.entries());
  }, [filtered]);

  return (
    <div className="space-y-4">
      <PhraseFilters
        category={category}
        bandMin={bandMin}
        onCategoryChange={setCategory}
        onBandChange={(v) => setBandMin(parseInt(v))}
      />

      {targetBand >= 7 && <ClicheAlert />}

      <ScrollArea className="h-[calc(100vh-18rem)]">
        <div className="space-y-6">
          {grouped.map(([group, items]) => (
            <div key={group}>
              <h3 className="text-sm font-semibold mb-3 capitalize">{group}</h3>
              <div className="grid gap-2">
                {items.map((phrase) => (
                  <div
                    key={phrase.id}
                    className={`rounded-xl border bg-card p-4 ${
                      phrase.is_cliche
                        ? "border-gold/50"
                        : ""
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1">
                        <p className="text-sm font-medium">
                          {phrase.phrase}
                          {phrase.is_cliche && (
                            <Badge
                              className="ml-2 rounded-full bg-gold-light text-foreground border-gold/30 text-xs"
                            >
                              cliche
                            </Badge>
                          )}
                        </p>
                        {phrase.example_sentence && (
                          <p className="text-xs text-muted-foreground mt-1.5 italic">
                            {phrase.example_sentence}
                          </p>
                        )}
                      </div>
                      <Badge className="rounded-full bg-gold-light text-foreground border-gold/30 text-xs shrink-0">
                        Band {phrase.band_min}-{phrase.band_max}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}

          {grouped.length === 0 && (
            <p className="text-sm text-muted-foreground text-center py-8">
              No phrases match your filters
            </p>
          )}
        </div>
      </ScrollArea>
    </div>
  );
}
