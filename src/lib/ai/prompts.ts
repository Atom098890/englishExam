import { z } from "zod";
import { BAND_DESCRIPTORS } from "@/lib/data/band-descriptors";
import type { LocalAnalysis } from "@/lib/analysis";

// Zod schemas for validating AI responses
export const EconomicalReviewSchema = z.object({
  task_response: z.object({
    score: z.number().min(0).max(9),
    comment: z.string(),
  }),
  coherence: z.object({
    score: z.number().min(0).max(9),
    comment: z.string(),
  }),
  lexical_resource: z.object({
    score: z.number().min(0).max(9),
    comment: z.string(),
  }),
  grammar: z.object({
    score: z.number().min(0).max(9),
    comment: z.string(),
  }),
  overall_band: z.number().min(0).max(9),
  top_fixes: z
    .array(z.object({ issue: z.string(), fix: z.string() }))
    .max(5),
  summary: z.string(),
});

export const DeepReviewSchema = z.object({
  task_response: z.object({
    score: z.number().min(0).max(9),
    strengths: z.string(),
    weaknesses: z.string(),
    suggestions: z.string(),
  }),
  coherence: z.object({
    score: z.number().min(0).max(9),
    strengths: z.string(),
    weaknesses: z.string(),
    suggestions: z.string(),
  }),
  lexical_resource: z.object({
    score: z.number().min(0).max(9),
    strengths: z.string(),
    weaknesses: z.string(),
    suggestions: z.string(),
  }),
  grammar: z.object({
    score: z.number().min(0).max(9),
    strengths: z.string(),
    weaknesses: z.string(),
    suggestions: z.string(),
  }),
  overall_band: z.number().min(0).max(9),
  annotations: z
    .array(
      z.object({
        sentence: z.string(),
        issue_type: z.enum(["grammar", "vocabulary", "coherence", "task"]),
        explanation: z.string(),
        suggestion: z.string(),
      })
    )
    .max(15),
  top_fixes: z
    .array(z.object({ issue: z.string(), fix: z.string() }))
    .max(5),
  summary: z.string(),
});

export const SectionReviewSchema = z.object({
  score: z.number().min(0).max(9),
  feedback: z.string(),
  improved_version: z.string(),
  tips: z.array(z.string()).max(3),
});

function formatLocalMetrics(analysis: LocalAnalysis): string {
  return `LOCAL ANALYSIS (pre-computed, do not re-derive):
- Word count: ${analysis.metrics.wordCount}
- Sentences: ${analysis.metrics.sentenceCount}, avg length: ${analysis.metrics.avgSentenceLength} words
- Paragraphs: ${analysis.metrics.paragraphCount}
- Type-token ratio: ${analysis.vocabulary.typeTokenRatio}
- Repeated words: ${analysis.vocabulary.repeatedWords.map((r) => `${r.word}(${r.count})`).join(", ") || "none"}
- Overused words: ${analysis.vocabulary.overusedWords.join(", ") || "none"}
- Linking words found: ${analysis.linking.linkingWordCount} (density: ${analysis.linking.linkingDensity}/paragraph)
- Missing transitions in: ${analysis.linking.missingTransitions.join(", ") || "none"}
- Has introduction: ${analysis.structure.hasIntroduction}
- Has conclusion: ${analysis.structure.hasConclusion}
- Body paragraphs: ${analysis.structure.bodyParagraphCount}`;
}

export function buildEconomicalPrompt(
  essay: string,
  targetBand: number,
  analysis: LocalAnalysis
) {
  const descriptors = BAND_DESCRIPTORS[targetBand];

  const system = `You are an expert IELTS Writing examiner. Evaluate the essay against IELTS Writing Task 2 criteria for Band ${targetBand}.

Band ${targetBand} descriptors:
- Task Response: ${descriptors.task_response}
- Coherence & Cohesion: ${descriptors.coherence}
- Lexical Resource: ${descriptors.lexical_resource}
- Grammatical Range & Accuracy: ${descriptors.grammar}

${formatLocalMetrics(analysis)}

Respond ONLY with valid JSON matching this exact schema:
{
  "task_response": { "score": <number 0-9 half bands allowed>, "comment": "<max 150 chars>" },
  "coherence": { "score": <number>, "comment": "<max 150 chars>" },
  "lexical_resource": { "score": <number>, "comment": "<max 150 chars>" },
  "grammar": { "score": <number>, "comment": "<max 150 chars>" },
  "overall_band": <number>,
  "top_fixes": [{ "issue": "<what's wrong>", "fix": "<how to fix>" }],
  "summary": "<max 200 chars overall assessment>"
}

Maximum 3 top_fixes. Be concise and actionable. Focus on the highest-impact issues first.`;

  return {
    messages: [
      { role: "system" as const, content: system },
      { role: "user" as const, content: essay },
    ],
    maxTokens: 1500,
  };
}

export function buildDeepPrompt(
  essay: string,
  targetBand: number,
  analysis: LocalAnalysis
) {
  const descriptors = BAND_DESCRIPTORS[targetBand];

  const system = `You are an expert IELTS Writing examiner doing a detailed review. Evaluate against Band ${targetBand} criteria.

Band ${targetBand} descriptors:
- Task Response: ${descriptors.task_response}
- Coherence & Cohesion: ${descriptors.coherence}
- Lexical Resource: ${descriptors.lexical_resource}
- Grammatical Range & Accuracy: ${descriptors.grammar}

${formatLocalMetrics(analysis)}

Respond ONLY with valid JSON:
{
  "task_response": { "score": <number>, "strengths": "<text>", "weaknesses": "<text>", "suggestions": "<text>" },
  "coherence": { "score": <number>, "strengths": "<text>", "weaknesses": "<text>", "suggestions": "<text>" },
  "lexical_resource": { "score": <number>, "strengths": "<text>", "weaknesses": "<text>", "suggestions": "<text>" },
  "grammar": { "score": <number>, "strengths": "<text>", "weaknesses": "<text>", "suggestions": "<text>" },
  "overall_band": <number>,
  "annotations": [{ "sentence": "<exact sentence from essay>", "issue_type": "grammar|vocabulary|coherence|task", "explanation": "<why it's an issue>", "suggestion": "<improved version>" }],
  "top_fixes": [{ "issue": "<what's wrong>", "fix": "<how to fix>" }],
  "summary": "<overall assessment>"
}

Maximum 15 annotations, 5 top_fixes. Prioritize by impact. Quote exact sentences for annotations.`;

  return {
    messages: [
      { role: "system" as const, content: system },
      { role: "user" as const, content: essay },
    ],
    maxTokens: 3000,
  };
}

export function buildTask1EconomicalPrompt(
  response: string,
  taskData: string,
  targetBand: number,
  analysis: LocalAnalysis
) {
  const descriptors = BAND_DESCRIPTORS[targetBand];

  const system = `You are an expert IELTS Writing examiner. Evaluate this Task 1 Academic response against IELTS Writing Task 1 criteria for Band ${targetBand}.

IMPORTANT: Task 1 assesses "Task Achievement" (NOT Task Response). The candidate must:
- Cover all key features of the data
- Make accurate comparisons
- Write an overview of the main trends
- NOT give personal opinions

Band ${targetBand} descriptors:
- Task Achievement: ${descriptors.task_response}
- Coherence & Cohesion: ${descriptors.coherence}
- Lexical Resource: ${descriptors.lexical_resource}
- Grammatical Range & Accuracy: ${descriptors.grammar}

${formatLocalMetrics(analysis)}

The data the candidate was given:
"""
${taskData}
"""

Respond ONLY with valid JSON matching this exact schema:
{
  "task_response": { "score": <number 0-9 half bands allowed>, "comment": "<max 150 chars — assess coverage of key features and overview>" },
  "coherence": { "score": <number>, "comment": "<max 150 chars>" },
  "lexical_resource": { "score": <number>, "comment": "<max 150 chars>" },
  "grammar": { "score": <number>, "comment": "<max 150 chars>" },
  "overall_band": <number>,
  "top_fixes": [{ "issue": "<what's wrong>", "fix": "<how to fix>" }],
  "summary": "<max 200 chars overall assessment>"
}

Maximum 3 top_fixes. Check: Does the response include an overview paragraph? Are key trends accurately described? Are data points compared correctly?`;

  return {
    messages: [
      { role: "system" as const, content: system },
      { role: "user" as const, content: response },
    ],
    maxTokens: 1500,
  };
}

export function buildTask1DeepPrompt(
  response: string,
  taskData: string,
  targetBand: number,
  analysis: LocalAnalysis
) {
  const descriptors = BAND_DESCRIPTORS[targetBand];

  const system = `You are an expert IELTS Writing examiner doing a detailed Task 1 Academic review. Evaluate against Band ${targetBand} criteria.

IMPORTANT: Task 1 assesses "Task Achievement" (NOT Task Response). Key requirements:
- Overview paragraph summarising the most significant trends (NOT a conclusion with opinions)
- All key features selected and accurately described
- Relevant comparisons made with data referenced
- No personal opinions or recommendations

Band ${targetBand} descriptors:
- Task Achievement: ${descriptors.task_response}
- Coherence & Cohesion: ${descriptors.coherence}
- Lexical Resource: ${descriptors.lexical_resource}
- Grammatical Range & Accuracy: ${descriptors.grammar}

${formatLocalMetrics(analysis)}

The data the candidate was given:
"""
${taskData}
"""

Respond ONLY with valid JSON:
{
  "task_response": { "score": <number>, "strengths": "<text>", "weaknesses": "<text>", "suggestions": "<text>" },
  "coherence": { "score": <number>, "strengths": "<text>", "weaknesses": "<text>", "suggestions": "<text>" },
  "lexical_resource": { "score": <number>, "strengths": "<text>", "weaknesses": "<text>", "suggestions": "<text>" },
  "grammar": { "score": <number>, "strengths": "<text>", "weaknesses": "<text>", "suggestions": "<text>" },
  "overall_band": <number>,
  "annotations": [{ "sentence": "<exact sentence from response>", "issue_type": "grammar|vocabulary|coherence|task", "explanation": "<why it's an issue>", "suggestion": "<improved version>" }],
  "top_fixes": [{ "issue": "<what's wrong>", "fix": "<how to fix>" }],
  "summary": "<overall assessment>"
}

Maximum 15 annotations, 5 top_fixes. Pay special attention to: missing overview, inaccurate data, personal opinions, missing key features.`;

  return {
    messages: [
      { role: "system" as const, content: system },
      { role: "user" as const, content: response },
    ],
    maxTokens: 3000,
  };
}

export function buildSectionPrompt(
  sectionText: string,
  sectionType: "intro" | "body" | "conclusion",
  targetBand: number,
  promptBody?: string | null
) {
  const sectionLabels = {
    intro: "Introduction",
    body: "Body Paragraph",
    conclusion: "Conclusion",
  };

  const topicContext = promptBody
    ? `\n\nThe essay topic is:\n"${promptBody}"\n\nEvaluate how well this ${sectionLabels[sectionType].toLowerCase()} addresses this specific topic.`
    : "";

  const system = `You are an expert IELTS Writing examiner. Evaluate this ${sectionLabels[sectionType]} for an IELTS Task 2 essay targeting Band ${targetBand}.${topicContext}

Respond ONLY with valid JSON:
{
  "score": <number 0-9>,
  "feedback": "<what works and what doesn't, max 300 chars>",
  "improved_version": "<rewritten version of this section>",
  "tips": ["<tip 1>", "<tip 2>", "<tip 3>"]
}

Be specific and actionable. The improved version should demonstrate Band ${targetBand} level writing.`;

  return {
    messages: [
      { role: "system" as const, content: system },
      {
        role: "user" as const,
        content: `${sectionLabels[sectionType]}:\n${sectionText}`,
      },
    ],
    maxTokens: 800,
  };
}
