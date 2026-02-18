export interface TextMetrics {
  wordCount: number;
  sentenceCount: number;
  paragraphCount: number;
  avgSentenceLength: number;
  avgWordLength: number;
  longestSentence: { text: string; wordCount: number };
  shortestSentence: { text: string; wordCount: number };
}

function splitSentences(text: string): string[] {
  return text
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0);
}

function splitWords(text: string): string[] {
  return text
    .trim()
    .split(/\s+/)
    .filter((w) => w.length > 0);
}

function splitParagraphs(text: string): string[] {
  return text
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter((p) => p.length > 0);
}

export function computeTextMetrics(text: string): TextMetrics {
  const trimmed = text.trim();

  if (!trimmed) {
    return {
      wordCount: 0,
      sentenceCount: 0,
      paragraphCount: 0,
      avgSentenceLength: 0,
      avgWordLength: 0,
      longestSentence: { text: "", wordCount: 0 },
      shortestSentence: { text: "", wordCount: 0 },
    };
  }

  const words = splitWords(trimmed);
  const sentences = splitSentences(trimmed);
  const paragraphs = splitParagraphs(trimmed);

  const wordCount = words.length;
  const sentenceCount = sentences.length;
  const paragraphCount = paragraphs.length;

  const avgWordLength =
    wordCount > 0
      ? words.reduce((sum, w) => sum + w.replace(/[^a-zA-Z]/g, "").length, 0) /
        wordCount
      : 0;

  let longestSentence = { text: "", wordCount: 0 };
  let shortestSentence = { text: "", wordCount: Infinity };

  for (const sentence of sentences) {
    const wc = splitWords(sentence).length;
    if (wc > longestSentence.wordCount) {
      longestSentence = { text: sentence, wordCount: wc };
    }
    if (wc < shortestSentence.wordCount) {
      shortestSentence = { text: sentence, wordCount: wc };
    }
  }

  if (shortestSentence.wordCount === Infinity) {
    shortestSentence = { text: "", wordCount: 0 };
  }

  const avgSentenceLength = sentenceCount > 0 ? wordCount / sentenceCount : 0;

  return {
    wordCount,
    sentenceCount,
    paragraphCount,
    avgSentenceLength: Math.round(avgSentenceLength * 10) / 10,
    avgWordLength: Math.round(avgWordLength * 10) / 10,
    longestSentence,
    shortestSentence,
  };
}

export { splitWords, splitSentences, splitParagraphs };
