import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { callDeepSeek } from "@/lib/ai/deepseek-client";

export const maxDuration = 120;

interface GrammarTopic {
  name: string;
  priority: string;
  description: string;
  mc_focus: string | null;
  paraphrase_focus: string | null;
}

function buildPrompt(topics: GrammarTopic[]) {
  const mustHave = topics.filter((t) => t.priority === "must_have");
  const bonus = topics.filter((t) => t.priority === "band8_bonus");
  const practical = topics.filter((t) => t.priority === "practical");

  const formatTopic = (t: GrammarTopic) => {
    let s = `• ${t.name}\n  Core: ${t.description}`;
    if (t.mc_focus) s += `\n  MC errors to exploit: ${t.mc_focus}`;
    if (t.paraphrase_focus) s += `\n  Transformation: ${t.paraphrase_focus}`;
    return s;
  };

  const sections = [
    `=== MUST HAVE (tenses & aspect) ===\n${mustHave.map(formatTopic).join("\n\n")}`,
    bonus.length > 0
      ? `=== BAND 8 BONUS (include 2–3 of these) ===\n${bonus.map(formatTopic).join("\n\n")}`
      : "",
    `=== PRACTICAL TOOLKIT ===\n${practical.map(formatTopic).join("\n\n")}`,
  ]
    .filter(Boolean)
    .join("\n\n");

  return `You are a senior IELTS Writing examiner setting a Band 7–8 grammar test. Use the topic definitions below — they specify EXACTLY what to test and what errors to exploit.

${sections}

━━━ TEST STRUCTURE (25 questions total) ━━━

Section 1 — Multiple Choice Q1–15:
Pick 15 different topics from the lists above (prioritise Must Have + Practical). For each:
- Sentence must be 20+ words, formal academic register (education/environment/economics/health/technology)
- Wrong options must be PLAUSIBLE ERRORS from "MC errors to exploit" — not obviously wrong
- The correct option should not always be the longest
- Test ONE specific grammar point per question

Section 2 — Transformation Q16–25:
Pick 10 topics that have a "Transformation" instruction. Use that instruction precisely.
- The original should sound like a Band 6 essay sentence
- The model answer should sound like Band 8
- The transformation must require the student to produce the target structure

━━━ OUTPUT ━━━
Respond ONLY with valid JSON, no markdown:
{"questions":[{"id":1,"type":"multiple_choice","topic":"<topic name>","question":"<sentence with _____>","options":["<opt A>","<opt B>","<opt C>","<opt D>"],"correct":"<exact text of correct option>","explanation":"<2–3 sentences: why correct, why the main distractor is wrong>"},{"id":16,"type":"paraphrase","topic":"<topic name>","instruction":"<transformation instruction>","original":"<Band 6 sentence>","model_answer":"<Band 8 sentence>","explanation":"<grammar rule demonstrated>"}]}`;
}

export async function POST() {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { data: topics, error: topicsError } = await supabase
      .from("grammar_topics")
      .select("name, priority, description, mc_focus, paraphrase_focus")
      .eq("enabled", true)
      .order("sort_order");

    if (topicsError || !topics || topics.length === 0) {
      return NextResponse.json(
        {
          error:
            "Grammar topics not loaded. Run supabase/migrations/003_grammar_topics.sql and supabase/seed/grammar-topics.sql first.",
        },
        { status: 500 }
      );
    }

    const systemPrompt = buildPrompt(topics);

    const aiResponse = await callDeepSeek({
      messages: [
        { role: "system" as const, content: systemPrompt },
        {
          role: "user" as const,
          content:
            "Generate all 25 questions now. Make MC distractors genuinely tricky by using the specific errors listed for each topic.",
        },
      ],
      maxTokens: 4500,
      jsonMode: true,
    });

    const raw = aiResponse.content.replace(/^```(?:json)?\s*/i, "").replace(/```\s*$/i, "").trim();
    const data = JSON.parse(raw);

    if (!Array.isArray(data.questions) || data.questions.length === 0) {
      throw new Error("AI returned invalid test structure");
    }

    return NextResponse.json({ questions: data.questions });
  } catch (error) {
    console.error("Grammar generate error:", error);
    const message = error instanceof Error ? error.message : "Failed to generate test";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
