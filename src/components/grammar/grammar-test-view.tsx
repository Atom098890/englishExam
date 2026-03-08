"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface MCQuestion {
  id: number;
  type: "multiple_choice";
  topic: string;
  question: string;
  options: string[];
  correct: string;
  explanation: string;
}

interface ParaphraseQuestion {
  id: number;
  type: "paraphrase";
  topic: string;
  instruction: string;
  original: string;
  model_answer: string;
  explanation: string;
}

type Question = MCQuestion | ParaphraseQuestion;

interface EvalResult {
  id: number;
  correct: boolean;
  feedback: string;
}

type Phase = "start" | "generating" | "test" | "evaluating" | "results";

function normalise(s: string) {
  return s.trim().toLowerCase().replace(/\s+/g, " ");
}

export function GrammarTestView() {
  const [phase, setPhase] = useState<Phase>("start");
  const [questions, setQuestions] = useState<Question[]>([]);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [results, setResults] = useState<EvalResult[]>([]);
  const [error, setError] = useState<string | null>(null);

  const mcQuestions = questions.filter((q): q is MCQuestion => q.type === "multiple_choice");
  const paraphraseQuestions = questions.filter(
    (q): q is ParaphraseQuestion => q.type === "paraphrase"
  );
  const answeredCount = Object.keys(answers).length;

  async function generateTest() {
    setPhase("generating");
    setError(null);
    setAnswers({});
    setResults([]);

    try {
      const res = await fetch("/api/grammar/generate", { method: "POST" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Failed to generate test");
      setQuestions(data.questions);
      setPhase("test");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong");
      setPhase("start");
    }
  }

  async function submitTest() {
    setPhase("evaluating");

    // Check MC locally
    const mcResults: EvalResult[] = mcQuestions.map((q) => ({
      id: q.id,
      correct: normalise(answers[q.id] ?? "") === normalise(q.correct),
      feedback: "",
    }));

    // Evaluate answered paraphrases via AI
    const toEval = paraphraseQuestions
      .filter((q) => answers[q.id]?.trim())
      .map((q) => ({
        id: q.id,
        topic: q.topic,
        instruction: q.instruction,
        original: q.original,
        model_answer: q.model_answer,
        student_answer: answers[q.id],
      }));

    const skipped: EvalResult[] = paraphraseQuestions
      .filter((q) => !answers[q.id]?.trim())
      .map((q) => ({ id: q.id, correct: false, feedback: "Not answered." }));

    let paraphraseResults: EvalResult[] = skipped;

    if (toEval.length > 0) {
      try {
        const res = await fetch("/api/grammar/evaluate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ paraphrases: toEval }),
        });
        const data = await res.json();
        paraphraseResults = [...skipped, ...(data.results ?? [])];
      } catch {
        paraphraseResults = paraphraseQuestions.map((q) => ({
          id: q.id,
          correct: false,
          feedback: "Evaluation failed — server error.",
        }));
      }
    }

    setResults([...mcResults, ...paraphraseResults]);
    setPhase("results");
  }

  // ── START ─────────────────────────────────────────────────────────────────
  if (phase === "start") {
    return (
      <div className="max-w-lg mx-auto rounded-2xl border bg-card p-8 space-y-6 text-center">
        <div className="space-y-2">
          <h2 className="text-xl font-bold">AI Grammar Test</h2>
          <p className="text-sm text-muted-foreground">
            Each test is generated fresh by AI — 25 unique questions covering every grammar structure you need for Band 8.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 text-sm text-left rounded-xl border bg-muted/30 p-4">
          <div className="space-y-0.5">
            <p className="font-semibold">Section 1</p>
            <p className="text-muted-foreground">15 × Multiple Choice</p>
            <p className="text-xs text-muted-foreground">Pick the correct grammar form</p>
          </div>
          <div className="space-y-0.5">
            <p className="font-semibold">Section 2</p>
            <p className="text-muted-foreground">10 × Transformation</p>
            <p className="text-xs text-muted-foreground">AI checks your paraphrase</p>
          </div>
        </div>

        <div className="text-xs text-muted-foreground space-y-0.5">
          <p>Topics: Articles · Passive · Conditionals · Relative Clauses</p>
          <p>Perfect Tenses · Modals · Inversion · Parallel Structure · Prepositions</p>
        </div>

        {error && (
          <p className="text-sm text-red-500 rounded-xl bg-red-50 dark:bg-red-950/30 p-3">{error}</p>
        )}

        <Button
          onClick={generateTest}
          className="w-full rounded-xl bg-gold hover:bg-gold-dark text-foreground"
        >
          Generate Test
        </Button>
      </div>
    );
  }

  // ── LOADING ───────────────────────────────────────────────────────────────
  if (phase === "generating" || phase === "evaluating") {
    return (
      <div className="rounded-2xl border bg-card p-10 text-center space-y-4">
        <div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin mx-auto" />
        <p className="font-medium">
          {phase === "generating" ? "Generating your grammar test…" : "Evaluating your answers…"}
        </p>
        <p className="text-sm text-muted-foreground">
          {phase === "generating"
            ? "AI is creating 25 unique questions. Takes about 10–15 seconds."
            : "AI is reviewing your sentence transformations."}
        </p>
      </div>
    );
  }

  // ── RESULTS ───────────────────────────────────────────────────────────────
  if (phase === "results") {
    const correct = results.filter((r) => r.correct).length;
    const total = questions.length;
    const pct = Math.round((correct / total) * 100);
    const band = pct >= 90 ? 8 : pct >= 75 ? 7 : pct >= 58 ? 6 : 5;

    return (
      <div className="space-y-6">
        {/* Score card */}
        <div className="rounded-2xl border bg-card p-6 text-center space-y-3">
          <p className="text-5xl font-bold">{correct}/{total}</p>
          <p className="text-muted-foreground text-sm">{pct}% correct</p>
          <div className="inline-flex items-center gap-2 rounded-full bg-gold/20 border border-gold/40 px-4 py-1.5">
            <span className="text-sm font-semibold">Estimated Band {band}</span>
          </div>
          <div className="pt-2">
            <Button onClick={generateTest} variant="outline" className="rounded-xl">
              Generate New Test
            </Button>
          </div>
        </div>

        {/* Section 1 results */}
        <div className="space-y-3">
          <h3 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Section 1 — Multiple Choice ({mcQuestions.filter((q) => results.find((r) => r.id === q.id)?.correct).length}/{mcQuestions.length} correct)
          </h3>
          {mcQuestions.map((q) => {
            const result = results.find((r) => r.id === q.id);
            const userAns = answers[q.id];
            return (
              <div
                key={q.id}
                className={cn(
                  "rounded-xl border p-4 space-y-2",
                  result?.correct
                    ? "border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/20"
                    : "border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-950/20"
                )}
              >
                <div className="flex items-start gap-2">
                  <span
                    className={cn(
                      "text-sm font-bold shrink-0",
                      result?.correct
                        ? "text-emerald-600 dark:text-emerald-400"
                        : "text-red-600 dark:text-red-400"
                    )}
                  >
                    {result?.correct ? "✓" : "✗"}
                  </span>
                  <div className="space-y-1 min-w-0">
                    <p className="text-xs text-muted-foreground">{q.topic}</p>
                    <p className="text-sm leading-relaxed">
                      {q.question.replace("_____", `[${userAns || "—"}]`)}
                    </p>
                    {!result?.correct && (
                      <p className="text-sm">
                        <span className="text-muted-foreground">Correct: </span>
                        <span className="font-medium text-foreground">{q.correct}</span>
                      </p>
                    )}
                    <p className="text-xs text-muted-foreground leading-relaxed">{q.explanation}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Section 2 results */}
        <div className="space-y-3">
          <h3 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Section 2 — Sentence Transformation ({paraphraseQuestions.filter((q) => results.find((r) => r.id === q.id)?.correct).length}/{paraphraseQuestions.length} correct)
          </h3>
          {paraphraseQuestions.map((q) => {
            const result = results.find((r) => r.id === q.id);
            return (
              <div
                key={q.id}
                className={cn(
                  "rounded-xl border p-4 space-y-2",
                  result?.correct
                    ? "border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/20"
                    : "border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-950/20"
                )}
              >
                <div className="flex items-start gap-2">
                  <span
                    className={cn(
                      "text-sm font-bold shrink-0",
                      result?.correct
                        ? "text-emerald-600 dark:text-emerald-400"
                        : "text-red-600 dark:text-red-400"
                    )}
                  >
                    {result?.correct ? "✓" : "✗"}
                  </span>
                  <div className="space-y-1.5 min-w-0 w-full">
                    <p className="text-xs text-muted-foreground">{q.topic} · {q.instruction}</p>
                    <p className="text-sm italic text-muted-foreground">{q.original}</p>
                    <p className="text-sm">
                      <span className="text-muted-foreground">Your answer: </span>
                      <span className="font-medium">{answers[q.id] || "—"}</span>
                    </p>
                    {!result?.correct && (
                      <p className="text-sm">
                        <span className="text-muted-foreground">Model answer: </span>
                        <span className="font-medium text-foreground">{q.model_answer}</span>
                      </p>
                    )}
                    {result?.feedback && (
                      <p className="text-xs text-muted-foreground leading-relaxed">{result.feedback}</p>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="pb-8 flex justify-center">
          <Button onClick={generateTest} className="rounded-xl bg-gold hover:bg-gold-dark text-foreground">
            Generate New Test
          </Button>
        </div>
      </div>
    );
  }

  // ── TEST ──────────────────────────────────────────────────────────────────
  return (
    <div className="space-y-8">
      {/* Sticky submit bar */}
      <div className="sticky top-14 z-10 -mx-4 px-4 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8 py-3 bg-background/95 backdrop-blur border-b flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="text-sm text-muted-foreground">{answeredCount}/{questions.length} answered</span>
          <div className="hidden sm:block w-32 h-1.5 rounded-full bg-muted overflow-hidden">
            <div
              className="h-full rounded-full bg-gold transition-all"
              style={{ width: `${(answeredCount / questions.length) * 100}%` }}
            />
          </div>
        </div>
        <Button
          onClick={submitTest}
          disabled={answeredCount === 0}
          className="rounded-xl bg-gold hover:bg-gold-dark text-foreground shrink-0"
        >
          Submit Test
        </Button>
      </div>

      {/* Section 1 — Multiple Choice */}
      <section className="space-y-4">
        <h2 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          Section 1 — Multiple Choice ({mcQuestions.length} questions)
        </h2>
        {mcQuestions.map((q, i) => (
          <div key={q.id} className="rounded-2xl border bg-card p-5 space-y-4">
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-muted-foreground w-6">{i + 1}.</span>
              <span className="rounded-full bg-muted px-2.5 py-0.5 text-xs text-muted-foreground">
                {q.topic}
              </span>
            </div>
            <p className="text-sm leading-relaxed pl-6">{q.question}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pl-6">
              {q.options.map((opt) => (
                <button
                  key={opt}
                  onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: opt }))}
                  className={cn(
                    "rounded-xl border p-3 text-sm text-left transition-all",
                    answers[q.id] === opt
                      ? "border-gold bg-gold/10 text-foreground font-medium"
                      : "border-border text-muted-foreground hover:text-foreground hover:border-foreground/30"
                  )}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        ))}
      </section>

      {/* Section 2 — Sentence Transformation */}
      <section className="space-y-4">
        <h2 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          Section 2 — Sentence Transformation ({paraphraseQuestions.length} questions)
        </h2>
        {paraphraseQuestions.map((q, i) => (
          <div key={q.id} className="rounded-2xl border bg-card p-5 space-y-3">
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-muted-foreground w-6">{i + 21}.</span>
              <span className="rounded-full bg-muted px-2.5 py-0.5 text-xs text-muted-foreground">
                {q.topic}
              </span>
            </div>
            <p className="text-sm font-medium text-muted-foreground pl-6">{q.instruction}</p>
            <p className="text-sm italic border-l-2 border-gold/50 pl-4 ml-6 text-foreground/80">
              {q.original}
            </p>
            <textarea
              value={answers[q.id] ?? ""}
              onChange={(e) => setAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))}
              placeholder="Write your transformed sentence here…"
              rows={2}
              className="w-full rounded-xl border bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gold/50 resize-none ml-6"
              style={{ width: "calc(100% - 1.5rem)" }}
            />
          </div>
        ))}
      </section>

      {/* Bottom submit */}
      <div className="flex justify-end pb-8">
        <Button
          onClick={submitTest}
          disabled={answeredCount === 0}
          className="rounded-xl bg-gold hover:bg-gold-dark text-foreground"
        >
          Submit Test
        </Button>
      </div>
    </div>
  );
}
