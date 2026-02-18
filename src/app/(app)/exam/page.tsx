import { createClient } from "@/lib/supabase/server";
import { ExamContainer } from "@/components/exam/exam-container";

export default async function ExamPage() {
  const supabase = await createClient();

  // Get a random prompt at the user's band level
  const {
    data: { user },
  } = await supabase.auth.getUser();

  let prompt = null;

  if (user) {
    const { data: profile } = await supabase
      .from("profiles")
      .select("target_band")
      .eq("id", user.id)
      .single();

    const targetBand = profile?.target_band ?? 6;

    // Get a random prompt near the user's band level
    const { data: prompts } = await supabase
      .from("prompts")
      .select("*")
      .eq("task_type", 2)
      .gte("difficulty", Math.max(5, targetBand - 1))
      .lte("difficulty", Math.min(8, targetBand + 1))
      .limit(10);

    if (prompts && prompts.length > 0) {
      prompt = prompts[Math.floor(Math.random() * prompts.length)];
    }
  }

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold">Exam Mode</h1>
        <p className="text-muted-foreground">
          Simulate a real IELTS Writing Task 2 exam
        </p>
      </div>
      <ExamContainer prompt={prompt} />
    </div>
  );
}
