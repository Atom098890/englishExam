import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { analyzeEssay } from "@/lib/analysis";
import { callDeepSeek } from "@/lib/ai/deepseek-client";
import { generateCacheKey, RUBRIC_VERSION } from "@/lib/ai/cache";
import { checkAndIncrementLimit, getRemainingLimits } from "@/lib/ai/rate-limit";
import { updateStreak } from "@/lib/streak";
import {
  buildEconomicalPrompt,
  buildDeepPrompt,
  buildTask1EconomicalPrompt,
  buildTask1DeepPrompt,
  EconomicalReviewSchema,
  DeepReviewSchema,
} from "@/lib/ai/prompts";

const RequestSchema = z.object({
  essayText: z.string().min(1).max(5000),
  targetBand: z.number().int().min(5).max(8),
  reviewMode: z.enum(["economical", "deep"]),
  promptId: z.string().uuid().optional(),
  taskType: z.number().int().min(1).max(2).optional().default(2),
  taskData: z.string().optional(),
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

    const { essayText, targetBand, reviewMode, promptId, taskType, taskData } = parsed.data;

    // Check cache
    const cacheKey = generateCacheKey(essayText, targetBand, reviewMode);
    const { data: cached } = await supabase
      .from("ai_reviews")
      .select("review_json, local_metrics")
      .eq("cache_key", cacheKey)
      .single();

    if (cached) {
      const remaining = await getRemainingLimits(user.id, supabase);
      return NextResponse.json({
        review: cached.review_json,
        localMetrics: cached.local_metrics,
        cached: true,
        remainingReviews: remaining,
      });
    }

    // Check rate limit
    const { allowed, remaining } = await checkAndIncrementLimit(
      user.id,
      reviewMode,
      supabase
    );
    if (!allowed) {
      return NextResponse.json(
        {
          error: `Daily ${reviewMode} review limit reached`,
          remainingReviews: await getRemainingLimits(user.id, supabase),
        },
        { status: 429 }
      );
    }

    // Run local analysis
    const analysis = analyzeEssay(essayText, targetBand);

    // Build prompt and call AI
    const prompt =
      taskType === 1 && taskData
        ? reviewMode === "economical"
          ? buildTask1EconomicalPrompt(essayText, taskData, targetBand, analysis)
          : buildTask1DeepPrompt(essayText, taskData, targetBand, analysis)
        : reviewMode === "economical"
          ? buildEconomicalPrompt(essayText, targetBand, analysis)
          : buildDeepPrompt(essayText, targetBand, analysis);

    const aiResponse = await callDeepSeek({
      messages: prompt.messages,
      maxTokens: prompt.maxTokens,
      jsonMode: true,
    });

    // Parse and validate response
    const reviewJson = JSON.parse(aiResponse.content);
    const schema =
      reviewMode === "economical" ? EconomicalReviewSchema : DeepReviewSchema;
    const validatedReview = schema.parse(reviewJson);

    // Create submission
    const { data: submission } = await supabase
      .from("submissions")
      .insert({
        user_id: user.id,
        prompt_id: promptId ?? null,
        essay_text: essayText,
        word_count: analysis.metrics.wordCount,
        mode: "practice",
        section_type: null,
        target_band: targetBand,
        time_spent_seconds: null,
      })
      .select("id")
      .single();

    // Store review
    if (submission) {
      await supabase.from("ai_reviews").insert({
        submission_id: submission.id,
        user_id: user.id,
        review_mode: reviewMode,
        cache_key: cacheKey,
        rubric_version: RUBRIC_VERSION,
        task_response_score: validatedReview.task_response.score,
        coherence_score: validatedReview.coherence.score,
        lexical_score: validatedReview.lexical_resource.score,
        grammar_score: validatedReview.grammar.score,
        overall_band: validatedReview.overall_band,
        review_json: validatedReview,
        local_metrics: analysis as unknown as Record<string, unknown>,
        tokens_used: aiResponse.tokensUsed,
      });
    }

    const [allRemaining, streakDays] = await Promise.all([
      getRemainingLimits(user.id, supabase),
      updateStreak(user.id, supabase),
    ]);

    return NextResponse.json({
      review: validatedReview,
      localMetrics: analysis,
      cached: false,
      remainingReviews: allRemaining,
      streakDays,
    });
  } catch (error) {
    console.error("Review API error:", error);
    const message =
      error instanceof Error ? error.message : "Failed to process review";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
