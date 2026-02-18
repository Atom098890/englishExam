"use client";

import { useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import { useUserStore } from "@/stores/user-store";

export function AuthHydrator() {
  const setUser = useUserStore((s) => s.setUser);
  const clear = useUserStore((s) => s.clear);

  useEffect(() => {
    const supabase = createClient();

    async function hydrate() {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) return;

      const { data: profile } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .single();

      if (profile) {
        setUser({
          userId: user.id,
          email: user.email ?? "",
          targetBand: profile.target_band as 5 | 6 | 7 | 8,
          streakDays: profile.streak_days,
        });
      }
    }

    hydrate();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event) => {
      if (event === "SIGNED_OUT") {
        clear();
      } else if (event === "SIGNED_IN") {
        hydrate();
      }
    });

    return () => subscription.unsubscribe();
  }, [setUser, clear]);

  return null;
}
