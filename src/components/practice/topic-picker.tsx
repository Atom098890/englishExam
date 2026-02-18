"use client";

import { useState } from "react";
import type { Prompt } from "@/lib/supabase/types";
import { useEditorStore } from "@/stores/editor-store";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";

interface TopicPickerProps {
  prompts: Prompt[];
}

export function TopicPicker({ prompts }: TopicPickerProps) {
  const [open, setOpen] = useState(false);
  const selectedPrompt = useEditorStore((s) => s.selectedPrompt);
  const setPrompt = useEditorStore((s) => s.setPrompt);

  function handleSelect(prompt: Prompt) {
    setPrompt(prompt);
    setOpen(false);
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" className="w-full justify-start text-left rounded-xl">
          {selectedPrompt ? selectedPrompt.title : "Choose a topic..."}
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[80vh] overflow-y-auto sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>Choose an Essay Topic</DialogTitle>
        </DialogHeader>
        <div className="space-y-3">
          {prompts.map((prompt) => (
            <button
              key={prompt.id}
              onClick={() => handleSelect(prompt)}
              className="w-full rounded-xl border p-4 text-left transition-colors hover:bg-muted"
            >
              <div className="flex items-center gap-2 mb-1">
                <span className="font-medium">{prompt.title}</span>
                <Badge className="rounded-full bg-gold-light text-foreground border-gold/30 text-xs">
                  Band {prompt.difficulty}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground line-clamp-2">
                {prompt.body}
              </p>
              <div className="mt-2 flex gap-1">
                {prompt.tags.map((tag) => (
                  <Badge variant="secondary" key={tag} className="rounded-full text-xs">
                    {tag}
                  </Badge>
                ))}
              </div>
            </button>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
