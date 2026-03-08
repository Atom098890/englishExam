import { createClient } from "@/lib/supabase/server";
import { TopicPicker } from "@/components/practice/topic-picker";
import { Task1Editor } from "@/components/task1/task1-editor";
import { Task1SubmitBar } from "@/components/task1/task1-submit-bar";
import { EditorSidebar } from "@/components/practice/editor-sidebar";
import { ReviewDisplay } from "@/components/practice/review-display";

export default async function Task1Page() {
  const supabase = await createClient();

  const { data: prompts } = await supabase
    .from("prompts")
    .select("*")
    .eq("task_type", 1)
    .order("created_at", { ascending: false });

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold">Writing Task 1</h1>
        <p className="text-muted-foreground">
          Describe graphs, charts, maps and processes — 150 words, 20 minutes
        </p>
      </div>

      <div className="rounded-2xl border bg-amber-50 dark:bg-amber-950/20 border-amber-200 dark:border-amber-800 p-4 text-sm space-y-1">
        <p className="font-medium text-amber-900 dark:text-amber-200">Task 1 tips</p>
        <ul className="text-amber-800 dark:text-amber-300 space-y-0.5 list-disc list-inside">
          <li>Always start with an <strong>overview</strong> of the most significant trends (not a conclusion)</li>
          <li>Select and describe <strong>key features</strong> — not every single data point</li>
          <li>Make <strong>comparisons</strong> using comparative language</li>
          <li>Do <strong>not</strong> give opinions or explain why the data looks the way it does</li>
        </ul>
      </div>

      <TopicPicker prompts={prompts ?? []} />

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <div className="space-y-4">
          <Task1Editor />
          <Task1SubmitBar />
          <ReviewDisplay />
        </div>
        <div className="hidden lg:block">
          <EditorSidebar />
        </div>
      </div>
    </div>
  );
}
