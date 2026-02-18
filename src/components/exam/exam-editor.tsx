"use client";

import { useEditorStore } from "@/stores/editor-store";
import { Textarea } from "@/components/ui/textarea";

export function ExamEditor() {
  const text = useEditorStore((s) => s.text);
  const wordCount = useEditorStore((s) => s.wordCount);
  const setText = useEditorStore((s) => s.setText);

  return (
    <div className="flex flex-col gap-2">
      <Textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Start writing your essay..."
        className="min-h-[500px] resize-y text-sm leading-relaxed"
        autoFocus
      />
      <div className="text-right">
        <span className="text-sm font-mono text-muted-foreground">
          {wordCount} words
        </span>
      </div>
    </div>
  );
}
