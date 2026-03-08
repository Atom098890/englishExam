import { GrammarTestView } from "@/components/grammar/grammar-test-view";

export default function GrammarPage() {
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold">Grammar Practice</h1>
        <p className="text-muted-foreground">
          AI-generated tests covering every grammar structure needed for Band 8 — unique questions every time
        </p>
      </div>

      <div className="rounded-2xl border bg-amber-50 dark:bg-amber-950/20 border-amber-200 dark:border-amber-800 p-4 text-sm space-y-1">
        <p className="font-medium text-amber-900 dark:text-amber-200">How to get Band 8 in Grammar</p>
        <ul className="text-amber-800 dark:text-amber-300 space-y-0.5 list-disc list-inside">
          <li>Use a <strong>wide range</strong> of structures — not just simple sentences</li>
          <li>Aim for the majority of sentences to be <strong>error-free</strong></li>
          <li>Master <strong>inversion</strong> and <strong>mixed conditionals</strong> — these signal Band 8</li>
          <li>Read the explanations for wrong answers — understanding the rule is the goal</li>
        </ul>
      </div>

      <GrammarTestView />
    </div>
  );
}
