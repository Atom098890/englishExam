import { createClient } from "@/lib/supabase/server";
import { BandSelector } from "@/components/dashboard/band-selector";
import { StreakCard } from "@/components/dashboard/streak-card";
import { ProgressChart } from "@/components/dashboard/progress-chart";
import { RecentSubmissions } from "@/components/dashboard/recent-submissions";

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  let submissions: {
    id: string;
    mode: string;
    word_count: number;
    overall_band: number | null;
    submitted_at: string;
  }[] = [];

  let scores: {
    date: string;
    task_response: number;
    coherence: number;
    lexical: number;
    grammar: number;
    overall: number;
  }[] = [];

  if (user) {
    // Fetch recent submissions
    const { data: subs } = await supabase
      .from("submissions")
      .select("id, mode, word_count, submitted_at")
      .eq("user_id", user.id)
      .order("submitted_at", { ascending: false })
      .limit(10) as { data: { id: string; mode: string; word_count: number; submitted_at: string }[] | null };

    if (subs) {
      // Fetch review scores for these submissions
      const subIds = subs.map((s) => s.id);
      const { data: reviews } = await supabase
        .from("ai_reviews")
        .select(
          "submission_id, overall_band, task_response_score, coherence_score, lexical_score, grammar_score, created_at"
        )
        .in("submission_id", subIds) as { data: { submission_id: string; overall_band: number | null; task_response_score: number | null; coherence_score: number | null; lexical_score: number | null; grammar_score: number | null; created_at: string }[] | null };

      const reviewMap = new Map(
        (reviews ?? []).map((r) => [r.submission_id, r])
      );

      submissions = subs.map((s) => ({
        ...s,
        overall_band: reviewMap.get(s.id)?.overall_band ?? null,
      }));

      scores = (reviews ?? [])
        .filter((r) => r.overall_band !== null)
        .map((r) => ({
          date: r.created_at,
          task_response: r.task_response_score ?? 0,
          coherence: r.coherence_score ?? 0,
          lexical: r.lexical_score ?? 0,
          grammar: r.grammar_score ?? 0,
          overall: r.overall_band ?? 0,
        }));
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">
          Track your IELTS Writing progress
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <BandSelector />
        <StreakCard />
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <ProgressChart scores={scores} />
        <RecentSubmissions submissions={submissions} />
      </div>
    </div>
  );
}
