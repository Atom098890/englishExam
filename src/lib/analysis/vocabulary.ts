import { STOPWORDS } from "./stopwords";
import { splitWords } from "./metrics";

export interface VocabularyMetrics {
  uniqueWords: number;
  totalWords: number;
  typeTokenRatio: number;
  repeatedWords: { word: string; count: number }[];
  overusedWords: string[];
}

export function analyzeVocabulary(text: string): VocabularyMetrics {
  const words = splitWords(text.toLowerCase()).map((w) =>
    w.replace(/[^a-z'-]/g, "")
  ).filter((w) => w.length > 0);

  const totalWords = words.length;
  const uniqueSet = new Set(words);
  const uniqueWords = uniqueSet.size;
  const typeTokenRatio = totalWords > 0 ? uniqueWords / totalWords : 0;

  // Count frequency excluding stopwords
  const freq = new Map<string, number>();
  for (const word of words) {
    if (STOPWORDS.has(word) || word.length < 3) continue;
    freq.set(word, (freq.get(word) ?? 0) + 1);
  }

  const repeatedWords = Array.from(freq.entries())
    .filter(([, count]) => count > 1)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([word, count]) => ({ word, count }));

  const overusedWords = Array.from(freq.entries())
    .filter(([, count]) => count > 3)
    .map(([word]) => word);

  return {
    uniqueWords,
    totalWords,
    typeTokenRatio: Math.round(typeTokenRatio * 100) / 100,
    repeatedWords,
    overusedWords,
  };
}
