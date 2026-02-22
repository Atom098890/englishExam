import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { callDeepSeek } from "@/lib/ai/deepseek-client";
import { generateCacheKey } from "@/lib/ai/cache";
import { checkAndIncrementLimit, getRemainingLimits } from "@/lib/ai/rate-limit";
import { buildSectionPrompt, SectionReviewSchema } from "@/lib/ai/prompts";
import { updateStreak } from "@/lib/streak";

const RequestSchema = z.object({
  sectionText: z.string().min(1).max(2000),
  sectionType: z.enum(["intro", "body", "conclusion"]),
  targetBand: z.number().int().min(5).max(8),
  promptId: z.string().uuid().nullable().optional(),
  promptBody: z.string().max(2000).nullable().optional(),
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
      return NextResponse.json(
        { error: "Invalid request", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const { sectionText, sectionType, targetBand, promptId, promptBody } = parsed.data;

    // Check cache (section reviews use "economical" mode key with section prefix)
    const cacheKey = generateCacheKey(
      `section:${sectionType}:${sectionText}`,
      targetBand,
      "economical"
    );

    const { data: cached } = await supabase
      .from("ai_reviews")
      .select("review_json")
      .eq("cache_key", cacheKey)
      .single();

    if (cached) {
      const remaining = await getRemainingLimits(user.id, supabase);
      return NextResponse.json({
        review: cached.review_json,
        cached: true,
        remainingReviews: remaining,
      });
    }

    // Check rate limit (section reviews count as economical)
    const { allowed } = await checkAndIncrementLimit(
      user.id,
      "economical",
      supabase
    );
    if (!allowed) {
      return NextResponse.json(
        {
          error: "Daily review limit reached",
          remainingReviews: await getRemainingLimits(user.id, supabase),
        },
        { status: 429 }
      );
    }

    // Build prompt and call AI
    const prompt = buildSectionPrompt(sectionText, sectionType, targetBand, promptBody);
    const aiResponse = await callDeepSeek({
      messages: prompt.messages,
      maxTokens: prompt.maxTokens,
      jsonMode: true,
    });

    const reviewJson = JSON.parse(aiResponse.content);
    const validatedReview = SectionReviewSchema.parse(reviewJson);

    // Store submission + review
    const { data: submission } = await supabase
      .from("submissions")
      .insert({
        user_id: user.id,
        prompt_id: promptId ?? null,
        essay_text: sectionText,
        word_count: sectionText.trim().split(/\s+/).length,
        mode: "section",
        section_type: sectionType,
        target_band: targetBand,
        time_spent_seconds: null,
      })
      .select("id")
      .single();

    if (submission) {
      await supabase.from("ai_reviews").insert({
        submission_id: submission.id,
        user_id: user.id,
        review_mode: "economical",
        cache_key: cacheKey,
        rubric_version: 1,
        task_response_score: validatedReview.score,
        coherence_score: null,
        lexical_score: null,
        grammar_score: null,
        overall_band: validatedReview.score,
        review_json: validatedReview,
        local_metrics: null,
        tokens_used: aiResponse.tokensUsed,
      });
    }

    const [remaining, streakDays] = await Promise.all([
      getRemainingLimits(user.id, supabase),
      updateStreak(user.id, supabase),
    ]);

    return NextResponse.json({
      review: validatedReview,
      cached: false,
      remainingReviews: remaining,
      streakDays,
    });
  } catch (error) {
    console.error("Section review API error:", error);
    const message =
      error instanceof Error ? error.message : "Failed to process section review";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
