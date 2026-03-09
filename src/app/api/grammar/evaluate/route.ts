import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { callDeepSeek } from "@/lib/ai/deepseek-client";

const RequestSchema = z.object({
  paraphrases: z.array(
    z.object({
      id: z.number(),
      topic: z.string(),
      instruction: z.string(),
      original: z.string(),
      model_answer: z.string(),
      student_answer: z.string(),
    })
  ),
});

export async function POST(request: Request) {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const parsed = RequestSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid request" }, { status: 400 });
    }

    const { paraphrases } = parsed.data;

    const questionsText = paraphrases
      .map(
        (p, i) =>
          `${i + 1}. [ID:${p.id}] Topic: ${p.topic}\n   Instruction: "${p.instruction}"\n   Original: "${p.original}"\n   Model answer: "${p.model_answer}"\n   Student answer: "${p.student_answer}"`
      )
      .join("\n\n");

    const aiResponse = await callDeepSeek({
      messages: [
        {
          role: "system" as const,
          content: `You are an IELTS Band 8 examiner evaluating sentence transformation answers.

For each answer, check:
1. Does the student correctly apply the required grammar structure (passive, conditional, inversion, etc.)?
2. Is the sentence grammatically correct?
3. Does it preserve the original meaning?

Be reasonably flexible — accept grammatically correct variations that clearly demonstrate the required structure. Minor differences in word choice are fine. Focus on whether the grammar transformation is correctly applied.

Respond ONLY with valid JSON:
{"results": [{"id": <number>, "correct": <boolean>, "feedback": "<1–2 sentences: if correct, confirm what they did well; if wrong, explain the specific error and what was expected>"}]}`,
        },
        { role: "user" as const, content: questionsText },
      ],
      maxTokens: 2000,
      jsonMode: true,
    });

    const raw = aiResponse.content.replace(/^```(?:json)?\s*/i, "").replace(/```\s*$/i, "").trim();
    const data = JSON.parse(raw);
    return NextResponse.json({ results: data.results });
  } catch (error) {
    console.error("Grammar evaluate error:", error);
    return NextResponse.json({ error: "Failed to evaluate answers" }, { status: 500 });
  }
}
