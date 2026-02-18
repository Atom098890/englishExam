import { createClient } from "@/lib/supabase/server";
import { TopicPicker } from "@/components/practice/topic-picker";
import { EssayEditor } from "@/components/practice/essay-editor";
import { EditorSidebar } from "@/components/practice/editor-sidebar";
import { SubmitBar } from "@/components/practice/submit-bar";
import { ReviewDisplay } from "@/components/practice/review-display";

export default async function PracticePage() {
  const supabase = await createClient();

  const { data: prompts } = await supabase
    .from("prompts")
    .select("*")
    .eq("task_type", 2)
    .order("created_at", { ascending: false });

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold">Practice</h1>
        <p className="text-muted-foreground">
          Write an essay and get AI-powered feedback
        </p>
      </div>

      <TopicPicker prompts={prompts ?? []} />

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <div className="space-y-4">
          <EssayEditor />
          <SubmitBar />
          <ReviewDisplay />
        </div>
        <div className="hidden lg:block">
          <EditorSidebar />
        </div>
      </div>
    </div>
  );
}
