import { create } from "zustand";
import type { Prompt } from "@/lib/supabase/types";

interface EditorState {
  text: string;
  wordCount: number;
  selectedPrompt: Prompt | null;
  mode: "practice" | "exam" | "section";
  sectionType: "intro" | "body" | "conclusion" | null;
  setText: (text: string) => void;
  setPrompt: (prompt: Prompt | null) => void;
  setMode: (mode: "practice" | "exam" | "section") => void;
  setSectionType: (type: "intro" | "body" | "conclusion" | null) => void;
  reset: () => void;
}

function countWords(text: string): number {
  return text
    .trim()
    .split(/\s+/)
    .filter((w) => w.length > 0).length;
}

export const useEditorStore = create<EditorState>((set) => ({
  text: "",
  wordCount: 0,
  selectedPrompt: null,
  mode: "practice",
  sectionType: null,
  setText: (text) => set({ text, wordCount: countWords(text) }),
  setPrompt: (prompt) => set({ selectedPrompt: prompt }),
  setMode: (mode) => set({ mode }),
  setSectionType: (type) => set({ sectionType: type }),
  reset: () =>
    set({
      text: "",
      wordCount: 0,
      selectedPrompt: null,
      mode: "practice",
      sectionType: null,
    }),
}));
