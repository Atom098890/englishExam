"use client";

import { useMemo } from "react";
import { useEditorStore } from "@/stores/editor-store";
import { useUserStore } from "@/stores/user-store";
import { analyzeEssay } from "@/lib/analysis";
import { Check, X, AlertTriangle, Info } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";

export function EditorSidebar() {
  const text = useEditorStore((s) => s.text);
  const targetBand = useUserStore((s) => s.targetBand);

  const analysis = useMemo(() => {
    if (!text.trim()) return null;
    return analyzeEssay(text, targetBand);
  }, [text, targetBand]);

  if (!analysis) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-sm">Analysis</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Start writing to see live analysis
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <ScrollArea className="h-[calc(100vh-16rem)]">
      <div className="space-y-4">
        {/* Quick Stats */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Quick Stats</CardTitle>
          </CardHeader>
          <CardContent className="space-y-1 text-sm">
            <div className="flex justify-between">
              <span>Words</span>
              <span className="font-mono">{analysis.metrics.wordCount}</span>
            </div>
            <div className="flex justify-between">
              <span>Sentences</span>
              <span className="font-mono">{analysis.metrics.sentenceCount}</span>
            </div>
            <div className="flex justify-between">
              <span>Paragraphs</span>
              <span className="font-mono">{analysis.metrics.paragraphCount}</span>
            </div>
            <div className="flex justify-between">
              <span>Avg sentence</span>
              <span className="font-mono">
                {analysis.metrics.avgSentenceLength} words
              </span>
            </div>
            <Separator className="my-2" />
            <div className="flex justify-between">
              <span>Vocabulary (TTR)</span>
              <span className="font-mono">
                {analysis.vocabulary.typeTokenRatio}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Linking words</span>
              <span className="font-mono">
                {analysis.linking.linkingWordCount}
              </span>
            </div>
          </CardContent>
        </Card>

        {/* Checklist */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">
              Band {targetBand} Checklist
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {analysis.checklist.map((item) => (
              <div key={item.id} className="flex items-start gap-2 text-sm">
                {item.passed ? (
                  <Check className="h-4 w-4 mt-0.5 shrink-0 text-green-500" />
                ) : item.severity === "error" ? (
                  <X className="h-4 w-4 mt-0.5 shrink-0 text-red-500" />
                ) : item.severity === "warning" ? (
                  <AlertTriangle className="h-4 w-4 mt-0.5 shrink-0 text-yellow-500" />
                ) : (
                  <Info className="h-4 w-4 mt-0.5 shrink-0 text-blue-500" />
                )}
                <span className="text-muted-foreground">{item.label}</span>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Structure Warnings */}
        {analysis.structure.structureWarnings.length > 0 && (
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Structure Notes</CardTitle>
            </CardHeader>
            <CardContent className="space-y-1">
              {analysis.structure.structureWarnings.map((w, i) => (
                <p key={i} className="text-sm text-yellow-600 dark:text-yellow-400">
                  {w}
                </p>
              ))}
            </CardContent>
          </Card>
        )}

        {/* Repeated Words */}
        {analysis.vocabulary.repeatedWords.length > 0 && (
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Repeated Words</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-1">
                {analysis.vocabulary.repeatedWords.map((r) => (
                  <span
                    key={r.word}
                    className="rounded bg-muted px-2 py-0.5 text-xs"
                  >
                    {r.word} ({r.count})
                  </span>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </ScrollArea>
  );
}
