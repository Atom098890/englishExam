"use client";

import { useState, useEffect, useCallback } from "react";
import type { Prompt } from "@/lib/supabase/types";
import { useEditorStore } from "@/stores/editor-store";
import { useTimerStore } from "@/stores/timer-store";
import { useReviewStore } from "@/stores/review-store";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ExamTimer } from "./exam-timer";
import { ExamEditor } from "./exam-editor";
import { ExamSubmitDialog } from "./exam-submit-dialog";
import { PostExamReview } from "./post-exam-review";

const EXAM_DURATION = 40 * 60; // 40 minutes in seconds

type ExamState = "selecting" | "writing" | "submitted";

interface ExamContainerProps {
  prompt: Prompt | null;
}

export function ExamContainer({ prompt }: ExamContainerProps) {
  const [state, setState] = useState<ExamState>("selecting");
  const [showSubmitDialog, setShowSubmitDialog] = useState(false);
  const [submittedText, setSubmittedText] = useState("");
  const [submittedWordCount, setSubmittedWordCount] = useState(0);
  const [timeSpent, setTimeSpent] = useState(0);

  const text = useEditorStore((s) => s.text);
  const wordCount = useEditorStore((s) => s.wordCount);
  const resetEditor = useEditorStore((s) => s.reset);
  const start = useTimerStore((s) => s.start);
  const reset = useTimerStore((s) => s.reset);
  const secondsRemaining = useTimerStore((s) => s.secondsRemaining);
  const isRunning = useTimerStore((s) => s.isRunning);
  const clearReview = useReviewStore((s) => s.clear);

  const handleSubmit = useCallback(() => {
    setSubmittedText(text);
    setSubmittedWordCount(wordCount);
    setTimeSpent(EXAM_DURATION - secondsRemaining);
    reset();
    setState("submitted");
    setShowSubmitDialog(false);
  }, [text, wordCount, secondsRemaining, reset]);

  // Auto-submit when timer ends
  useEffect(() => {
    if (state === "writing" && !isRunning && secondsRemaining === 0 && text.trim()) {
      handleSubmit();
    }
  }, [state, isRunning, secondsRemaining, text, handleSubmit]);

  function handleStart() {
    resetEditor();
    clearReview();
    start(EXAM_DURATION);
    setState("writing");
  }

  function handleNewExam() {
    resetEditor();
    clearReview();
    reset();
    setState("selecting");
  }

  if (state === "selecting") {
    return (
      <div className="space-y-4">
        {prompt ? (
          <Card>
            <CardContent className="pt-6 space-y-4">
              <h2 className="text-lg font-medium">{prompt.title}</h2>
              <p className="text-sm text-muted-foreground">{prompt.body}</p>
              <p className="text-sm">
                You will have <strong>40 minutes</strong> to write at least{" "}
                <strong>250 words</strong>.
              </p>
              <Button onClick={handleStart} size="lg" className="rounded-xl bg-gold hover:bg-gold-dark text-foreground">
                Start Exam
              </Button>
            </CardContent>
          </Card>
        ) : (
          <Card>
            <CardContent className="pt-6">
              <p className="text-muted-foreground">
                No prompts available. Add some prompts to the database first.
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    );
  }

  if (state === "submitted") {
    return (
      <div className="space-y-4">
        <PostExamReview
          essayText={submittedText}
          wordCount={submittedWordCount}
          timeSpent={timeSpent}
        />
        <Button variant="outline" onClick={handleNewExam} className="rounded-xl">
          Start New Exam
        </Button>
      </div>
    );
  }

  // Writing state
  return (
    <div className="space-y-4">
      {prompt && (
        <Card>
          <CardContent className="pt-4">
            <p className="text-sm">{prompt.body}</p>
          </CardContent>
        </Card>
      )}

      <div className="flex items-center justify-between">
        <ExamTimer />
        <Button
          onClick={() => setShowSubmitDialog(true)}
          disabled={!text.trim()}
          className="rounded-xl bg-gold hover:bg-gold-dark text-foreground"
        >
          Submit Essay
        </Button>
      </div>

      <ExamEditor />

      <ExamSubmitDialog
        open={showSubmitDialog}
        onOpenChange={setShowSubmitDialog}
        onConfirm={handleSubmit}
      />
    </div>
  );
}
