import { createClient } from "@/lib/supabase/server";
import { SectionTabs } from "@/components/trainer/section-tabs";

export default async function TrainerPage() {
  const supabase = await createClient();

  const { data: prompts } = await supabase
    .from("prompts")
    .select("*")
    .eq("task_type", 2)
    .order("created_at", { ascending: false });

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold">Section Trainer</h1>
        <p className="text-muted-foreground">
          Practice writing individual essay sections with targeted feedback
        </p>
      </div>
      <SectionTabs prompts={prompts ?? []} />
    </div>
  );
}
