"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface PhraseFiltersProps {
  category: string;
  bandMin: number;
  onCategoryChange: (value: string) => void;
  onBandChange: (value: string) => void;
}

export function PhraseFilters({
  category,
  bandMin,
  onCategoryChange,
  onBandChange,
}: PhraseFiltersProps) {
  return (
    <div className="flex flex-wrap gap-3">
      <Select value={category} onValueChange={onCategoryChange}>
        <SelectTrigger className="w-[180px]">
          <SelectValue placeholder="Category" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Categories</SelectItem>
          <SelectItem value="linking">Linking Words</SelectItem>
          <SelectItem value="opener">Openers</SelectItem>
          <SelectItem value="collocation">Collocations</SelectItem>
          <SelectItem value="paraphrase">Paraphrases</SelectItem>
          <SelectItem value="structure">Sentence Structures</SelectItem>
          <SelectItem value="cliche">Cliches to Avoid</SelectItem>
        </SelectContent>
      </Select>

      <Select value={String(bandMin)} onValueChange={onBandChange}>
        <SelectTrigger className="w-[160px]">
          <SelectValue placeholder="Band Level" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="5">Band 5+</SelectItem>
          <SelectItem value="6">Band 6+</SelectItem>
          <SelectItem value="7">Band 7+</SelectItem>
          <SelectItem value="8">Band 8+</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
