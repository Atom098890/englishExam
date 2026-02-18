import { splitParagraphs } from "./metrics";

const LINKING_PHRASES = [
  // Addition
  "furthermore", "moreover", "in addition", "additionally", "besides",
  "what is more", "on top of that", "not only", "also",
  // Contrast
  "however", "nevertheless", "nonetheless", "on the other hand",
  "in contrast", "conversely", "whereas", "while", "although",
  "despite", "in spite of", "yet", "even though",
  // Cause / Effect
  "therefore", "consequently", "as a result", "thus", "hence",
  "because of", "due to", "owing to", "for this reason",
  "this leads to", "this results in",
  // Example
  "for example", "for instance", "such as", "to illustrate",
  "in particular", "specifically", "namely",
  // Sequence
  "firstly", "secondly", "thirdly", "finally", "to begin with",
  "first of all", "next", "then", "subsequently", "lastly",
  // Concession
  "admittedly", "it is true that", "granted", "of course",
  "while it is true",
  // Conclusion
  "in conclusion", "to conclude", "to sum up", "in summary",
  "all in all", "overall", "on the whole", "taking everything into account",
  // Opinion
  "in my opinion", "i believe", "it seems to me", "from my perspective",
  "i would argue",
  // Emphasis
  "indeed", "in fact", "certainly", "undoubtedly", "clearly",
  "it is clear that", "obviously",
  // Comparison
  "similarly", "likewise", "in the same way", "compared to",
  "in comparison",
];

export interface LinkingAnalysis {
  linkingWordsFound: { phrase: string; position: number }[];
  linkingWordCount: number;
  linkingDensity: number;
  missingTransitions: string[];
}

export function analyzeLinking(text: string): LinkingAnalysis {
  const lower = text.toLowerCase();
  const found: { phrase: string; position: number }[] = [];

  for (const phrase of LINKING_PHRASES) {
    let idx = lower.indexOf(phrase);
    while (idx !== -1) {
      found.push({ phrase, position: idx });
      idx = lower.indexOf(phrase, idx + phrase.length);
    }
  }

  // Deduplicate overlapping matches (keep the longer phrase)
  found.sort((a, b) => a.position - b.position);
  const deduped: typeof found = [];
  for (const item of found) {
    const last = deduped[deduped.length - 1];
    if (last && item.position < last.position + last.phrase.length) {
      // Overlap: keep longer
      if (item.phrase.length > last.phrase.length) {
        deduped[deduped.length - 1] = item;
      }
    } else {
      deduped.push(item);
    }
  }

  const paragraphs = splitParagraphs(text);
  const paragraphCount = paragraphs.length;
  const linkingWordCount = deduped.length;
  const linkingDensity =
    paragraphCount > 0
      ? Math.round((linkingWordCount / paragraphCount) * 10) / 10
      : 0;

  // Find paragraphs without any linking words
  const missingTransitions: string[] = [];
  for (let i = 0; i < paragraphs.length; i++) {
    const pLower = paragraphs[i].toLowerCase();
    const hasLinking = LINKING_PHRASES.some((phrase) =>
      pLower.includes(phrase)
    );
    if (!hasLinking) {
      missingTransitions.push(`Paragraph ${i + 1}`);
    }
  }

  return {
    linkingWordsFound: deduped,
    linkingWordCount,
    linkingDensity,
    missingTransitions,
  };
}

export { LINKING_PHRASES };
