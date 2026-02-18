"use client";

import { useEditorStore } from "@/stores/editor-store";
import { Textarea } from "@/components/ui/textarea";
import { WordCounter } from "@/components/shared/word-counter";

export function EssayEditor() {
  const text = useEditorStore((s) => s.text);
  const wordCount = useEditorStore((s) => s.wordCount);
  const setText = useEditorStore((s) => s.setText);
  const selectedPrompt = useEditorStore((s) => s.selectedPrompt);

  return (
    <div className="flex flex-col gap-3">
      {selectedPrompt && (
        <div className="rounded-2xl border bg-card p-4">
          <p className="text-sm font-medium mb-1">{selectedPrompt.title}</p>
          <p className="text-sm text-muted-foreground">
            {selectedPrompt.body}
          </p>
        </div>
      )}
      <Textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Start writing your essay here..."
        className="min-h-[400px] resize-y rounded-2xl font-mono text-sm leading-relaxed"
      />
      <div className="flex items-center justify-between">
        <WordCounter count={wordCount} />
        <span className="text-xs text-muted-foreground">
          Use double line breaks for paragraph separation
        </span>
      </div>
    </div>
  );
}
