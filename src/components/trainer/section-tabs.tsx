"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SectionEditor } from "./section-editor";
import type { Prompt } from "@/lib/supabase/types";

interface SectionTabsProps {
  prompts: Prompt[];
}

export function SectionTabs({ prompts }: SectionTabsProps) {
  return (
    <Tabs defaultValue="intro" className="w-full">
      <TabsList className="grid w-full grid-cols-3">
        <TabsTrigger value="intro">Introduction</TabsTrigger>
        <TabsTrigger value="body">Body Paragraph</TabsTrigger>
        <TabsTrigger value="conclusion">Conclusion</TabsTrigger>
      </TabsList>
      <TabsContent value="intro" className="mt-4">
        <SectionEditor sectionType="intro" prompts={prompts} />
      </TabsContent>
      <TabsContent value="body" className="mt-4">
        <SectionEditor sectionType="body" prompts={prompts} />
      </TabsContent>
      <TabsContent value="conclusion" className="mt-4">
        <SectionEditor sectionType="conclusion" prompts={prompts} />
      </TabsContent>
    </Tabs>
  );
}
