import type { SupabaseClient } from "@supabase/supabase-js";

const DAILY_LIMITS = {
  economical: 10,
  deep: 3,
};

export async function checkAndIncrementLimit(
  userId: string,
  reviewMode: "economical" | "deep",
  supabase: SupabaseClient
): Promise<{ allowed: boolean; remaining: number }> {
  const today = new Date().toISOString().split("T")[0];
  const column =
    reviewMode === "economical"
      ? "economical_reviews_used"
      : "deep_reviews_used";
  const limit = DAILY_LIMITS[reviewMode];

  // Upsert today's record
  const { data: existing } = await supabase
    .from("user_limits")
    .select("*")
    .eq("user_id", userId)
    .eq("date", today)
    .single();

  if (!existing) {
    // Create today's record
    await supabase.from("user_limits").insert({
      user_id: userId,
      date: today,
      economical_reviews_used: 0,
      deep_reviews_used: 0,
    });
  }

  const currentUsed = existing
    ? (existing[column] as number)
    : 0;

  if (currentUsed >= limit) {
    return { allowed: false, remaining: 0 };
  }

  // Increment
  await supabase
    .from("user_limits")
    .update({ [column]: currentUsed + 1 })
    .eq("user_id", userId)
    .eq("date", today);

  return { allowed: true, remaining: limit - currentUsed - 1 };
}

export async function getRemainingLimits(
  userId: string,
  supabase: SupabaseClient
): Promise<{ economical: number; deep: number }> {
  const today = new Date().toISOString().split("T")[0];

  const { data } = await supabase
    .from("user_limits")
    .select("*")
    .eq("user_id", userId)
    .eq("date", today)
    .single();

  return {
    economical: DAILY_LIMITS.economical - (data?.economical_reviews_used ?? 0),
    deep: DAILY_LIMITS.deep - (data?.deep_reviews_used ?? 0),
  };
}

export { DAILY_LIMITS };
