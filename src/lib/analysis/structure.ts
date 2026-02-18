import { splitParagraphs, splitWords } from "./metrics";

const CONCLUSION_MARKERS = [
  "in conclusion",
  "to conclude",
  "to sum up",
  "in summary",
  "all in all",
  "overall",
  "on the whole",
  "taking everything into account",
  "to summarize",
];

const INTRO_MARKERS = [
  "in recent years",
  "it is often argued",
  "there is a growing",
  "nowadays",
  "in today",
  "some people believe",
  "it is commonly",
  "the issue of",
  "the question of",
  "many people think",
];

export interface StructureAnalysis {
  hasIntroduction: boolean;
  hasConclusion: boolean;
  bodyParagraphCount: number;
  paragraphLengths: number[];
  structureWarnings: string[];
}

export function analyzeStructure(
  text: string,
  targetBand: number
): StructureAnalysis {
  const paragraphs = splitParagraphs(text);
  const paragraphLengths = paragraphs.map((p) => splitWords(p).length);

  // Detect introduction
  const firstPara = paragraphs[0]?.toLowerCase() ?? "";
  const hasIntroduction =
    paragraphs.length > 0 &&
    (INTRO_MARKERS.some((m) => firstPara.includes(m)) ||
      paragraphLengths[0] >= 20);

  // Detect conclusion
  const lastPara = paragraphs[paragraphs.length - 1]?.toLowerCase() ?? "";
  const hasConclusion =
    paragraphs.length >= 3 &&
    CONCLUSION_MARKERS.some((m) => lastPara.includes(m));

  // Body paragraphs = total minus intro/conclusion
  const bodyParagraphCount = Math.max(
    0,
    paragraphs.length -
      (hasIntroduction ? 1 : 0) -
      (hasConclusion ? 1 : 0)
  );

  // Generate warnings
  const warnings: string[] = [];

  const minParagraphs = targetBand >= 7 ? 4 : 3;
  if (paragraphs.length < minParagraphs) {
    warnings.push(
      `Expected at least ${minParagraphs} paragraphs for Band ${targetBand}, found ${paragraphs.length}`
    );
  }

  if (!hasIntroduction && paragraphs.length > 0) {
    warnings.push("Introduction paragraph not clearly detected");
  }

  if (!hasConclusion && paragraphs.length >= 2) {
    warnings.push(
      "No conclusion marker found (e.g., 'In conclusion', 'To sum up')"
    );
  }

  for (let i = 0; i < paragraphLengths.length; i++) {
    if (paragraphLengths[i] < 30 && paragraphs.length > 1) {
      warnings.push(
        `Paragraph ${i + 1} is only ${paragraphLengths[i]} words (consider expanding)`
      );
    }
    if (paragraphLengths[i] > 120) {
      warnings.push(
        `Paragraph ${i + 1} is ${paragraphLengths[i]} words (consider splitting)`
      );
    }
  }

  return {
    hasIntroduction,
    hasConclusion,
    bodyParagraphCount,
    paragraphLengths,
    structureWarnings: warnings,
  };
}
