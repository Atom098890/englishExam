import { computeTextMetrics, type TextMetrics } from "./metrics";
import { analyzeVocabulary, type VocabularyMetrics } from "./vocabulary";
import { analyzeLinking, type LinkingAnalysis } from "./linking";
import { analyzeStructure, type StructureAnalysis } from "./structure";
import { generateChecklist, type ChecklistItem } from "./checklist";

export interface LocalAnalysis {
  metrics: TextMetrics;
  vocabulary: VocabularyMetrics;
  linking: LinkingAnalysis;
  structure: StructureAnalysis;
  checklist: ChecklistItem[];
}

export function analyzeEssay(text: string, targetBand: number): LocalAnalysis {
  const metrics = computeTextMetrics(text);
  const vocabulary = analyzeVocabulary(text);
  const linking = analyzeLinking(text);
  const structure = analyzeStructure(text, targetBand);
  const checklist = generateChecklist(
    targetBand,
    metrics,
    vocabulary,
    linking,
    structure
  );

  return { metrics, vocabulary, linking, structure, checklist };
}

export type { TextMetrics, VocabularyMetrics, LinkingAnalysis, StructureAnalysis, ChecklistItem };
