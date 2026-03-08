"use client";

import { useEditorStore } from "@/stores/editor-store";
import { Textarea } from "@/components/ui/textarea";
import { WordCounter } from "@/components/shared/word-counter";

export function Task1Editor() {
  const text = useEditorStore((s) => s.text);
  const wordCount = useEditorStore((s) => s.wordCount);
  const setText = useEditorStore((s) => s.setText);
  const selectedPrompt = useEditorStore((s) => s.selectedPrompt);

  return (
    <div className="flex flex-col gap-3">
      {selectedPrompt && (
        <div className="rounded-2xl border bg-card p-4 space-y-2">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Task 1 — Data</span>
          </div>
          <pre className="text-sm text-foreground whitespace-pre-wrap font-mono leading-relaxed">
            {selectedPrompt.body}
          </pre>
        </div>
      )}
      <Textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Write your Task 1 response here. Start with an overview of the main trends, then describe key features with specific data..."
        className="min-h-[400px] resize-y rounded-2xl font-mono text-sm leading-relaxed"
      />
      <div className="flex items-center justify-between">
        <WordCounter count={wordCount} />
        <span className="text-xs text-muted-foreground">
          Minimum 150 words · Include an overview paragraph
        </span>
      </div>
    </div>
  );
}
