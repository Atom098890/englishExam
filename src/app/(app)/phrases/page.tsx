import { createClient } from "@/lib/supabase/server";
import { PhraseList } from "@/components/phrases/phrase-list";

export default async function PhrasesPage() {
  const supabase = await createClient();

  const { data: phrases } = await supabase
    .from("phrase_bank")
    .select("*")
    .order("category", { ascending: true });

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold">Phrase Bank</h1>
        <p className="text-muted-foreground">
          Useful phrases, linking words, and collocations for IELTS Writing
        </p>
      </div>
      <PhraseList phrases={phrases ?? []} />
    </div>
  );
}
