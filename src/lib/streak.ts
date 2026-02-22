import type { SupabaseClient } from "@supabase/supabase-js";

/**
 * Update user streak based on last_active_date.
 * - Same day: no change
 * - Yesterday: streak + 1
 * - Older: reset to 1
 *
 * Returns the updated streak_days value.
 */
export async function updateStreak(
  userId: string,
  supabase: SupabaseClient
): Promise<number> {
  const { data: profile } = await supabase
    .from("profiles")
    .select("streak_days, last_active_date")
    .eq("id", userId)
    .single();

  if (!profile) return 0;

  const today = new Date().toISOString().slice(0, 10); // YYYY-MM-DD

  if (profile.last_active_date === today) {
    return profile.streak_days;
  }

  let newStreak: number;

  if (profile.last_active_date) {
    const lastActive = new Date(profile.last_active_date);
    const todayDate = new Date(today);
    const diffMs = todayDate.getTime() - lastActive.getTime();
    const diffDays = Math.round(diffMs / (1000 * 60 * 60 * 24));

    newStreak = diffDays === 1 ? profile.streak_days + 1 : 1;
  } else {
    newStreak = 1;
  }

  await supabase
    .from("profiles")
    .update({ streak_days: newStreak, last_active_date: today })
    .eq("id", userId);

  return newStreak;
}
