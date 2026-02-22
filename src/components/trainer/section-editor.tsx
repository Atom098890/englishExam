"use client";

import { useState, useMemo } from "react";
import { useUserStore } from "@/stores/user-store";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { WordCounter } from "@/components/shared/word-counter";
import { LoadingSpinner } from "@/components/shared/loading-spinner";
import { SectionReview } from "./section-review";
import {
  TEMPLATES,
  SECTION_GUIDANCE,
  type SectionType,
  type Band,
} from "./section-templates";
import type { Prompt } from "@/lib/supabase/types";

interface SectionEditorProps {
  sectionType: SectionType;
  prompts: Prompt[];
}

export function SectionEditor({ sectionType, prompts }: SectionEditorProps) {
  const targetBand = useUserStore((s) => s.targetBand);
  const setStreakDays = useUserStore((s) => s.setStreakDays);
  const [text, setText] = useState("");
  const [selectedPrompt, setSelectedPrompt] = useState<Prompt | null>(null);
  const [loading, setLoading] = useState(false);
  const [review, setReview] = useState<{
    score: number;
    feedback: string;
    improved_version: string;
    tips: string[];
  } | null>(null);
  const [error, setError] = useState<string | null>(null);

  const wordCount = useMemo(
    () =>
      text
        .trim()
        .split(/\s+/)
        .filter((w) => w.length > 0).length,
    [text]
  );

  const templates = TEMPLATES[sectionType][targetBand as Band];
  const guidance = SECTION_GUIDANCE[sectionType];

  function handlePromptSelect(value: string) {
    const prompt = prompts.find((p) => p.id === value);
    setSelectedPrompt(prompt ?? null);
    setText("");
    setReview(null);
    setError(null);
  }

  function handleTemplateSelect(value: string) {
    const idx = parseInt(value);
    if (templates[idx]) {
      setText(templates[idx].template);
    }
  }

  async function handleCheck() {
    if (!text.trim()) return;
    setLoading(true);
    setError(null);
    setReview(null);

    try {
      const response = await fetch("/api/review/section", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sectionText: text,
          sectionType,
          targetBand,
          promptId: selectedPrompt?.id ?? null,
          promptBody: selectedPrompt?.body ?? null,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        setError(data.error ?? "Review failed");
      } else {
        setReview(data.review);
        if (data.streakDays !== undefined) {
          setStreakDays(data.streakDays);
        }
      }
    } catch {
      setError("Failed to connect to review service");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-4">
      {/* Topic selector */}
      <Select onValueChange={handlePromptSelect}>
        <SelectTrigger className="rounded-xl">
          <SelectValue placeholder="Choose a topic..." />
        </SelectTrigger>
        <SelectContent className="rounded-xl">
          {prompts.map((prompt) => (
            <SelectItem key={prompt.id} value={prompt.id}>
              <span className="flex items-center gap-2">
                {prompt.title}
                <Badge className="rounded-full bg-gold-light text-foreground border-gold/30 text-xs ml-1">
                  Band {prompt.difficulty}
                </Badge>
              </span>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {/* Selected topic display */}
      {selectedPrompt && (
        <div className="rounded-xl border bg-card p-4">
          <p className="text-sm font-medium mb-1">{selectedPrompt.title}</p>
          <p className="text-sm text-muted-foreground">{selectedPrompt.body}</p>
        </div>
      )}

      {/* Guidance */}
      <div className="rounded-xl bg-accent border border-gold/20 p-4">
        <p className="text-sm font-medium mb-1">
          Target: {guidance.wordRange[0]}-{guidance.wordRange[1]} words
        </p>
        <ul className="text-sm text-muted-foreground space-y-1">
          {guidance.tips.map((tip, i) => (
            <li key={i}>- {tip}</li>
          ))}
        </ul>
      </div>

      {/* Template selector */}
      <Select onValueChange={handleTemplateSelect}>
        <SelectTrigger className="rounded-xl">
          <SelectValue placeholder="Load a template..." />
        </SelectTrigger>
        <SelectContent className="rounded-xl">
          {templates.map((t, i) => (
            <SelectItem key={i} value={String(i)}>
              {t.label} (Band {targetBand})
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {/* Editor */}
      <Textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder={`Write your ${sectionType} here...`}
        className="min-h-[150px] resize-y rounded-xl font-mono text-sm"
      />

      <div className="flex items-center justify-between">
        <WordCounter
          count={wordCount}
          minimum={guidance.wordRange[0]}
          target={guidance.wordRange[1]}
        />
        {loading ? (
          <LoadingSpinner text="Checking..." />
        ) : (
          <Button
            onClick={handleCheck}
            disabled={!text.trim() || loading}
            size="sm"
            className="rounded-xl bg-gold hover:bg-gold-dark text-foreground"
          >
            Check This Section
          </Button>
        )}
      </div>

      {error && (
        <p className="text-sm text-red-500">{error}</p>
      )}

      {review && (
        <>
          <SectionReview review={review} />
          <Button
            onClick={() => {
              setText("");
              setReview(null);
              setError(null);
            }}
            className="w-full rounded-xl bg-gold hover:bg-gold-dark text-foreground"
          >
            Try Again
          </Button>
        </>
      )}
    </div>
  );
}
