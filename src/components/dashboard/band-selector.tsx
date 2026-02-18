"use client";

import { Target } from "lucide-react";
import { useUserStore } from "@/stores/user-store";
import { createClient } from "@/lib/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function BandSelector() {
  const targetBand = useUserStore((s) => s.targetBand);
  const userId = useUserStore((s) => s.userId);
  const setTargetBand = useUserStore((s) => s.setTargetBand);

  async function handleChange(value: string) {
    const band = parseInt(value) as 5 | 6 | 7 | 8;
    setTargetBand(band);

    if (userId) {
      const supabase = createClient();
      await supabase
        .from("profiles")
        .update({ target_band: band })
        .eq("id", userId);
    }
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium">Target Band</CardTitle>
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gold-light">
          <Target className="h-4 w-4 text-gold-dark" />
        </div>
      </CardHeader>
      <CardContent>
        <Select value={String(targetBand)} onValueChange={handleChange}>
          <SelectTrigger className="w-full rounded-xl">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="rounded-xl">
            <SelectItem value="5">Band 5 - Basic</SelectItem>
            <SelectItem value="6">Band 6 - Competent</SelectItem>
            <SelectItem value="7">Band 7 - Good</SelectItem>
            <SelectItem value="8">Band 8 - Very Good</SelectItem>
          </SelectContent>
        </Select>
      </CardContent>
    </Card>
  );
}
