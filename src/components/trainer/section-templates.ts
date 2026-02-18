export interface Template {
  label: string;
  template: string;
}

export type SectionType = "intro" | "body" | "conclusion";
export type Band = 5 | 6 | 7 | 8;

export const TEMPLATES: Record<SectionType, Record<Band, Template[]>> = {
  intro: {
    5: [
      {
        label: "Simple opinion",
        template:
          "Many people think that [topic]. I agree/disagree with this idea. In this essay, I will explain my reasons.",
      },
      {
        label: "Simple discussion",
        template:
          "Some people believe [view A], while others think [view B]. I will discuss both sides in this essay.",
      },
      {
        label: "Simple problem-solution",
        template:
          "Nowadays, [problem] is a big problem in many countries. In this essay, I will talk about why this happens and suggest some solutions.",
      },
      {
        label: "Simple advantages-disadvantages",
        template:
          "There are both advantages and disadvantages of [topic]. In this essay, I will discuss the good and bad points.",
      },
    ],
    6: [
      {
        label: "Paraphrase + thesis",
        template:
          "It is often argued that [paraphrased topic]. While some people support this view, I believe that [your position]. This essay will discuss [what you'll cover].",
      },
      {
        label: "Background + position",
        template:
          "In recent years, [topic context] has become a widely debated issue. Although there are valid arguments on both sides, I would argue that [your position].",
      },
      {
        label: "Problem-solution intro",
        template:
          "[Problem] has become an increasingly common issue in modern society. This essay will examine the key causes of this trend and propose practical solutions to address it.",
      },
      {
        label: "Two-part question",
        template:
          "[Paraphrased topic] raises important questions about [aspect 1] and [aspect 2]. This essay will address both of these issues in turn.",
      },
    ],
    7: [
      {
        label: "Hook + background + thesis",
        template:
          "[Interesting opening statement about the topic]. This has led to considerable debate regarding [specific issue]. While [concession to opposing view], I firmly believe that [your nuanced position].",
      },
      {
        label: "Contextual opening",
        template:
          "The question of whether [topic] is one that continues to generate significant discussion. Despite [opposing argument], there are compelling reasons to suggest that [your position], as this essay will demonstrate.",
      },
      {
        label: "Trend-based opening",
        template:
          "Over the past decade, [relevant trend] has fundamentally altered the way [area of life]. This raises the critical question of [the essay question rephrased]. I would contend that [qualified position].",
      },
      {
        label: "Concessive opening",
        template:
          "While it is undeniable that [opposing view has merit], a more thorough analysis reveals that [your position]. This essay will examine [key arguments] before arriving at a considered conclusion.",
      },
    ],
    8: [
      {
        label: "Nuanced position",
        template:
          "[Thought-provoking observation about the topic]. At the heart of this debate lies the fundamental question of [core issue]. While acknowledging that [partial concession], this essay will argue that [sophisticated, qualified position].",
      },
      {
        label: "Analytical opening",
        template:
          "The relationship between [concept A] and [concept B] is far more complex than it might initially appear. Although [common assumption], a closer examination reveals that [your insight], and this has significant implications for [broader context].",
      },
      {
        label: "Critical perspective",
        template:
          "The prevailing narrative surrounding [topic] tends to oversimplify what is, in reality, a multifaceted issue. Rather than adopting a binary stance, this essay will argue that [nuanced thesis that acknowledges multiple dimensions].",
      },
      {
        label: "Global context opening",
        template:
          "In an increasingly [interconnected/digital/urbanised] world, the question of [topic] has acquired renewed urgency. While conventional wisdom suggests [common view], emerging evidence points to a more nuanced reality, one in which [your sophisticated position].",
      },
    ],
  },
  body: {
    5: [
      {
        label: "Basic reason + example",
        template:
          "[Topic sentence stating your main point]. This is because [reason]. For example, [simple example]. So, [short concluding remark].",
      },
      {
        label: "Opinion + support",
        template:
          "I think that [your point]. The reason is that [explanation]. We can see this in [example from life]. That is why [restate the point].",
      },
      {
        label: "Problem paragraph",
        template:
          "One problem is [the problem]. This happens because [cause]. For instance, [example]. This makes life difficult for [who is affected].",
      },
      {
        label: "Solution paragraph",
        template:
          "One way to solve this problem is [solution]. If we do this, [positive result]. For example, in [country/place], [example of it working]. So this could be a good solution.",
      },
    ],
    6: [
      {
        label: "PEEL structure",
        template:
          "[Point: clear topic sentence]. [Explanation: why this is the case]. [Evidence: a specific example or data point]. [Link: connect back to your thesis or the question].",
      },
      {
        label: "Cause and effect",
        template:
          "A significant factor contributing to [issue] is [cause]. This leads to [consequence], which in turn affects [broader impact]. For instance, [specific example]. This clearly demonstrates that [link to argument].",
      },
      {
        label: "Advantage/benefit paragraph",
        template:
          "One of the primary advantages of [topic] is that [benefit]. This is particularly important because [explanation]. A good example of this is [example], which shows that [analysis]. Therefore, [link back to main argument].",
      },
      {
        label: "Counterargument + refutation",
        template:
          "Some people argue that [opposing view]. While this may be true to some extent, [reason to disagree]. In reality, [your counter-evidence or reasoning]. This suggests that [your position is stronger].",
      },
    ],
    7: [
      {
        label: "Extended reasoning",
        template:
          "[Topic sentence that directly addresses the question]. This can be attributed to [cause/reason], which [explain the mechanism]. A case in point is [detailed, specific example]. [Analysis of why this example supports your argument]. Consequently, [link to broader argument].",
      },
      {
        label: "Concession + rebuttal",
        template:
          "Admittedly, [opposing point] carries some weight, particularly in the context of [specific scenario]. However, [your counterargument] is arguably more significant, as evidenced by [example or data]. This illustrates that [your position], despite [acknowledged limitation].",
      },
      {
        label: "Comparative analysis",
        template:
          "When comparing [option/situation A] with [option/situation B], it becomes apparent that [key difference]. While [A has merits], [B] offers [distinct advantages], as demonstrated by [example]. This comparison highlights [broader insight relevant to the question].",
      },
      {
        label: "Multi-layered argument",
        template:
          "[Topic sentence]. On a practical level, [first dimension of the argument]. Beyond this, however, there is a deeper issue at stake: [second, more abstract dimension]. [Example that illustrates both layers]. Taken together, these points reinforce the view that [link to thesis].",
      },
    ],
    8: [
      {
        label: "Sophisticated analysis",
        template:
          "[Precise topic sentence with qualifying language]. [Develop the idea with nuanced reasoning, acknowledging complexity]. [Provide a well-chosen example with contextual detail]. [Analyse the implications and consider potential counterarguments]. [Conclude with a measured assessment that advances the overall argument].",
      },
      {
        label: "Evidence-based reasoning",
        template:
          "Perhaps the most compelling argument in favour of [position] lies in [key evidence or principle]. Research consistently demonstrates that [finding], which suggests that [interpretation]. While [counterargument or limitation], the weight of evidence points overwhelmingly towards [conclusion]. This has profound implications for [broader context].",
      },
      {
        label: "Cause-chain analysis",
        template:
          "[Topic sentence identifying a root cause]. This stems from [underlying factor], which creates a chain reaction: [step 1] leads to [step 2], which ultimately results in [final consequence]. [Nuanced example]. What is particularly noteworthy is that [unexpected insight], underscoring the need for [link to thesis].",
      },
      {
        label: "Paradigm-challenging paragraph",
        template:
          "Conventional wisdom holds that [common belief]. However, this perspective fails to account for [overlooked factor]. When we consider [alternative evidence or framework], a markedly different picture emerges — one in which [your reframed argument]. [Specific, well-developed example]. This reconceptualisation is essential for [broader point].",
      },
    ],
  },
  conclusion: {
    5: [
      {
        label: "Simple conclusion",
        template:
          "In conclusion, I believe that [restate position]. This is because [main reason 1] and [main reason 2].",
      },
      {
        label: "Summary conclusion",
        template:
          "To sum up, there are [advantages and disadvantages / reasons for and against] [topic]. However, I think that [your final opinion].",
      },
      {
        label: "Problem-solution conclusion",
        template:
          "In conclusion, [problem] is a serious issue. However, if [solution 1] and [solution 2] are used, this problem can be reduced.",
      },
    ],
    6: [
      {
        label: "Summary + recommendation",
        template:
          "In conclusion, while [brief acknowledgment of other view], I believe that [restate position]. The most important reasons for this are [summary of key points]. [Optional: recommendation or future outlook].",
      },
      {
        label: "Balanced summary",
        template:
          "To summarise, both [view A] and [view B] have merit. However, on balance, [your position] appears to be the more convincing argument, primarily because [strongest reason].",
      },
      {
        label: "Call to action",
        template:
          "In conclusion, [restate the issue]. It is therefore essential that [stakeholders] take steps to [recommended action] in order to [desired outcome]. Only then can [positive future scenario].",
      },
    ],
    7: [
      {
        label: "Balanced conclusion",
        template:
          "To conclude, although [concession], the evidence suggests that [your position]. As discussed, [brief synthesis of main arguments]. Ultimately, [forward-looking statement or recommendation].",
      },
      {
        label: "Synthesis conclusion",
        template:
          "In light of the points discussed above, it is clear that [synthesis of arguments rather than simple repetition]. While [limitation or nuance], the overriding consideration is that [core message]. Going forward, [thoughtful suggestion].",
      },
      {
        label: "Qualified position",
        template:
          "To conclude, [topic] is not a straightforward issue, and any assessment must take into account [key complexity]. Nevertheless, the arguments presented demonstrate that [your qualified position]. [Final thought on implications or future direction].",
      },
    ],
    8: [
      {
        label: "Insightful conclusion",
        template:
          "In light of the arguments presented, it is evident that [nuanced restatement of position]. Rather than viewing this as [simplistic framing], [more sophisticated perspective]. Moving forward, [thoughtful recommendation that demonstrates awareness of complexity].",
      },
      {
        label: "Reflective conclusion",
        template:
          "Ultimately, the question of [topic] resists easy answers. What this essay has sought to demonstrate is that [key insight], a position that, while [acknowledging complexity], offers a more productive framework for [understanding the issue / guiding policy]. [Final reflective thought].",
      },
      {
        label: "Forward-looking conclusion",
        template:
          "The analysis above reveals that [sophisticated summary]. As [relevant context continues to evolve], it will become increasingly important to [recommendation]. What is certain is that [definitive statement], and failing to recognise this risks [consequence]. [Memorable closing sentence].",
      },
      {
        label: "Philosophical conclusion",
        template:
          "In the final analysis, [topic] is fundamentally a question of [deeper principle — values, priorities, trade-offs]. While [pragmatic consideration], [broader vision]. It is only by [recommended approach] that [ideal outcome] can be achieved, and this requires [final call to reflection or action].",
      },
    ],
  },
};

export const SECTION_GUIDANCE: Record<SectionType, { wordRange: [number, number]; tips: string[] }> = {
  intro: {
    wordRange: [40, 60],
    tips: [
      "Paraphrase the question — don't copy it",
      "State your position clearly",
      "Keep it concise — 2-3 sentences",
    ],
  },
  body: {
    wordRange: [80, 120],
    tips: [
      "Start with a clear topic sentence",
      "Explain your point, then give an example",
      "End by linking back to the main argument",
    ],
  },
  conclusion: {
    wordRange: [30, 50],
    tips: [
      "Restate your position (don't introduce new ideas)",
      "Briefly summarize key arguments",
      "End with a recommendation or future outlook",
    ],
  },
};
