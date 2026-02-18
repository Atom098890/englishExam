import type { TextMetrics } from "./metrics";
import type { VocabularyMetrics } from "./vocabulary";
import type { LinkingAnalysis } from "./linking";
import type { StructureAnalysis } from "./structure";

export interface ChecklistItem {
  id: string;
  label: string;
  passed: boolean;
  severity: "error" | "warning" | "info";
}

export function generateChecklist(
  targetBand: number,
  metrics: TextMetrics,
  vocab: VocabularyMetrics,
  linking: LinkingAnalysis,
  structure: StructureAnalysis
): ChecklistItem[] {
  const items: ChecklistItem[] = [];

  // Word count (Task 2: minimum 250)
  items.push({
    id: "word-count",
    label: `Word count: ${metrics.wordCount} (minimum 250 for Task 2)`,
    passed: metrics.wordCount >= 250,
    severity: metrics.wordCount < 200 ? "error" : metrics.wordCount < 250 ? "warning" : "info",
  });

  // Paragraph structure
  const minParas = targetBand >= 7 ? 4 : 3;
  items.push({
    id: "paragraph-count",
    label: `Paragraphs: ${metrics.paragraphCount} (recommended ${minParas}+)`,
    passed: metrics.paragraphCount >= minParas,
    severity: metrics.paragraphCount < minParas ? "warning" : "info",
  });

  // Introduction
  items.push({
    id: "has-intro",
    label: "Clear introduction paragraph",
    passed: structure.hasIntroduction,
    severity: "warning",
  });

  // Conclusion
  items.push({
    id: "has-conclusion",
    label: "Conclusion with summary marker",
    passed: structure.hasConclusion,
    severity: "warning",
  });

  // Linking words
  const minLinking = targetBand >= 7 ? 5 : 3;
  items.push({
    id: "linking-words",
    label: `Linking words/phrases: ${linking.linkingWordCount} (recommended ${minLinking}+)`,
    passed: linking.linkingWordCount >= minLinking,
    severity: linking.linkingWordCount < minLinking ? "warning" : "info",
  });

  // Type-token ratio (vocabulary diversity)
  const minTTR = targetBand >= 8 ? 0.55 : targetBand >= 7 ? 0.5 : 0.45;
  items.push({
    id: "vocabulary-diversity",
    label: `Vocabulary diversity (TTR): ${vocab.typeTokenRatio} (target ${minTTR}+)`,
    passed: vocab.typeTokenRatio >= minTTR,
    severity: vocab.typeTokenRatio < minTTR ? "warning" : "info",
  });

  // Overused words
  if (targetBand >= 7) {
    items.push({
      id: "no-overused",
      label:
        vocab.overusedWords.length > 0
          ? `Overused words: ${vocab.overusedWords.join(", ")}`
          : "No overused words detected",
      passed: vocab.overusedWords.length === 0,
      severity: vocab.overusedWords.length > 0 ? "warning" : "info",
    });
  }

  // Sentence length variation (Band 7+)
  if (targetBand >= 7 && metrics.sentenceCount >= 3) {
    const diff =
      metrics.longestSentence.wordCount - metrics.shortestSentence.wordCount;
    const hasVariation = diff >= 8;
    items.push({
      id: "sentence-variation",
      label: hasVariation
        ? "Good sentence length variation"
        : "Sentences are too uniform in length — vary short and long",
      passed: hasVariation,
      severity: hasVariation ? "info" : "warning",
    });
  }

  // Average sentence length check
  items.push({
    id: "avg-sentence-length",
    label: `Average sentence length: ${metrics.avgSentenceLength} words`,
    passed: metrics.avgSentenceLength >= 10 && metrics.avgSentenceLength <= 25,
    severity:
      metrics.avgSentenceLength < 8 || metrics.avgSentenceLength > 30
        ? "warning"
        : "info",
  });

  return items;
}
