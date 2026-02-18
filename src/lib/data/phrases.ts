export interface Phrase {
  id: string;
  category: "linking" | "opener" | "collocation" | "paraphrase";
  subcategory: string;
  phrase: string;
  band_min: number;
  band_max: number;
  essay_type: string | null;
  is_cliche: boolean;
  example_sentence: string | null;
}

let nextId = 1;
function p(
  category: Phrase["category"],
  subcategory: string,
  phrase: string,
  band_min: number,
  band_max: number,
  is_cliche: boolean,
  example_sentence: string | null,
  essay_type: string | null = null
): Phrase {
  return {
    id: String(nextId++),
    category,
    subcategory,
    phrase,
    band_min,
    band_max,
    essay_type,
    is_cliche,
    example_sentence,
  };
}

export const PHRASES: Phrase[] = [
  // ===== LINKING WORDS =====

  // Addition
  p("linking", "addition", "Furthermore", 5, 8, false, "Furthermore, this approach has been shown to improve student outcomes."),
  p("linking", "addition", "Moreover", 5, 8, false, "Moreover, the environmental benefits cannot be overlooked."),
  p("linking", "addition", "In addition", 5, 8, false, "In addition, regular exercise contributes to mental wellbeing."),
  p("linking", "addition", "Additionally", 5, 8, false, "Additionally, the cost of implementation remains a concern."),
  p("linking", "addition", "What is more", 6, 8, false, "What is more, these changes have had lasting effects on society."),
  p("linking", "addition", "Not only... but also", 6, 8, false, "Not only does this benefit individuals, but also society as a whole."),
  p("linking", "addition", "On top of that", 5, 7, false, "On top of that, there are significant economic advantages."),
  p("linking", "addition", "Besides", 5, 7, false, "Besides, the social implications should not be ignored."),
  p("linking", "addition", "Apart from this", 6, 8, false, "Apart from this, there are environmental considerations to address."),

  // Contrast
  p("linking", "contrast", "However", 5, 8, false, "However, there are several drawbacks to this approach."),
  p("linking", "contrast", "Nevertheless", 6, 8, false, "Nevertheless, the advantages appear to outweigh the disadvantages."),
  p("linking", "contrast", "Nonetheless", 7, 8, false, "Nonetheless, certain limitations must be acknowledged."),
  p("linking", "contrast", "On the other hand", 5, 8, false, "On the other hand, opponents argue that this policy is ineffective."),
  p("linking", "contrast", "In contrast", 6, 8, false, "In contrast, rural areas have seen little improvement."),
  p("linking", "contrast", "Conversely", 7, 8, false, "Conversely, some studies suggest the opposite conclusion."),
  p("linking", "contrast", "Whereas", 6, 8, false, "Whereas urban residents benefit, rural communities are left behind."),
  p("linking", "contrast", "Although", 5, 8, false, "Although this approach has merits, it also has significant flaws."),
  p("linking", "contrast", "Despite this", 6, 8, false, "Despite this, many countries continue to invest in renewable energy."),
  p("linking", "contrast", "Even though", 5, 7, false, "Even though the cost is high, the long-term benefits justify it."),
  p("linking", "contrast", "While it is true that", 7, 8, false, "While it is true that costs are rising, the quality has also improved."),
  p("linking", "contrast", "Having said that", 7, 8, false, "Having said that, there are exceptions to this general trend."),

  // Cause / Effect
  p("linking", "cause-effect", "Therefore", 5, 8, false, "Therefore, it is essential to address this issue promptly."),
  p("linking", "cause-effect", "Consequently", 6, 8, false, "Consequently, many young people are choosing to study abroad."),
  p("linking", "cause-effect", "As a result", 5, 8, false, "As a result, unemployment rates have risen sharply."),
  p("linking", "cause-effect", "Thus", 6, 8, false, "Thus, a balanced approach is necessary."),
  p("linking", "cause-effect", "Hence", 7, 8, false, "Hence, governments must take immediate action."),
  p("linking", "cause-effect", "For this reason", 5, 7, false, "For this reason, I believe that education reform is vital."),
  p("linking", "cause-effect", "This leads to", 5, 7, false, "This leads to a decline in traditional cultural practices."),
  p("linking", "cause-effect", "Due to", 5, 8, false, "Due to rapid urbanisation, housing prices have soared."),
  p("linking", "cause-effect", "Owing to", 7, 8, false, "Owing to technological advances, communication has been transformed."),
  p("linking", "cause-effect", "As a consequence", 6, 8, false, "As a consequence, many small businesses have been forced to close."),

  // Example
  p("linking", "example", "For example", 5, 8, false, "For example, many European countries have implemented carbon taxes."),
  p("linking", "example", "For instance", 5, 8, false, "For instance, the Finnish education system prioritises equality."),
  p("linking", "example", "Such as", 5, 8, false, "Countries such as Japan and South Korea invest heavily in technology."),
  p("linking", "example", "To illustrate", 6, 8, false, "To illustrate, consider the impact of social media on politics."),
  p("linking", "example", "In particular", 6, 8, false, "In particular, young people are affected by this trend."),
  p("linking", "example", "A case in point", 7, 8, false, "A case in point is the success of Norway's recycling programme."),
  p("linking", "example", "Namely", 7, 8, false, "Several factors contribute, namely education, income, and access to healthcare."),
  p("linking", "example", "This is evidenced by", 7, 8, false, "This is evidenced by the sharp decline in air pollution levels."),

  // Sequence
  p("linking", "sequence", "Firstly", 5, 8, false, "Firstly, education plays a crucial role in economic development."),
  p("linking", "sequence", "Secondly", 5, 8, false, "Secondly, improved healthcare leads to higher life expectancy."),
  p("linking", "sequence", "Thirdly", 5, 7, false, "Thirdly, investment in infrastructure boosts economic growth."),
  p("linking", "sequence", "Finally", 5, 8, false, "Finally, cultural understanding promotes international cooperation."),
  p("linking", "sequence", "To begin with", 5, 7, false, "To begin with, the cost of living has increased dramatically."),
  p("linking", "sequence", "Subsequently", 7, 8, false, "Subsequently, the government introduced new regulations."),
  p("linking", "sequence", "Following this", 6, 8, false, "Following this, several countries adopted similar policies."),

  // Concession
  p("linking", "concession", "Admittedly", 7, 8, false, "Admittedly, this solution is not without its drawbacks."),
  p("linking", "concession", "It is true that", 6, 8, false, "It is true that technology has transformed communication."),
  p("linking", "concession", "Granted", 7, 8, false, "Granted, the initial costs may be high, but the returns are substantial."),
  p("linking", "concession", "Of course", 5, 7, false, "Of course, there are valid arguments on both sides."),
  p("linking", "concession", "Undeniably", 7, 8, false, "Undeniably, globalisation has brought certain benefits."),

  // Conclusion
  p("linking", "conclusion", "In conclusion", 5, 8, false, "In conclusion, the benefits of this approach are clear."),
  p("linking", "conclusion", "To conclude", 5, 8, false, "To conclude, a balanced perspective is essential."),
  p("linking", "conclusion", "To sum up", 5, 7, false, "To sum up, both sides of the argument have valid points."),
  p("linking", "conclusion", "All in all", 5, 7, false, "All in all, the advantages outweigh the disadvantages."),
  p("linking", "conclusion", "Taking everything into account", 7, 8, false, "Taking everything into account, reform is clearly needed."),
  p("linking", "conclusion", "On balance", 7, 8, false, "On balance, I believe that the benefits justify the costs."),
  p("linking", "conclusion", "In light of the above", 7, 8, false, "In light of the above, it is clear that action is required."),

  // Emphasis
  p("linking", "emphasis", "Indeed", 6, 8, false, "Indeed, the evidence strongly supports this conclusion."),
  p("linking", "emphasis", "In fact", 5, 8, false, "In fact, the problem is far more serious than initially thought."),
  p("linking", "emphasis", "Certainly", 6, 8, false, "Certainly, education is one of the most important factors."),
  p("linking", "emphasis", "Undoubtedly", 6, 8, false, "Undoubtedly, technology has revolutionised modern life."),
  p("linking", "emphasis", "It is worth noting that", 7, 8, false, "It is worth noting that these results are preliminary."),
  p("linking", "emphasis", "Significantly", 7, 8, false, "Significantly, this trend shows no signs of slowing down."),

  // ===== OPENERS =====

  // Opinion
  p("opener", "opinion", "It is often argued that...", 6, 8, false, "It is often argued that technology has more benefits than drawbacks.", "opinion"),
  p("opener", "opinion", "There is a growing debate about whether...", 6, 8, false, "There is a growing debate about whether governments should regulate social media.", "opinion"),
  p("opener", "opinion", "Many people believe that... however, I would argue...", 7, 8, false, null, "opinion"),
  p("opener", "opinion", "While some contend that... I firmly believe...", 7, 8, false, null, "opinion"),
  p("opener", "opinion", "The question of whether... is one that generates debate.", 7, 8, false, null, "opinion"),
  p("opener", "opinion", "I strongly believe that...", 5, 6, false, "I strongly believe that education should be free for everyone.", "opinion"),
  p("opener", "opinion", "In my opinion...", 5, 6, false, "In my opinion, working from home has more advantages.", "opinion"),

  // Discussion
  p("opener", "discussion", "There are compelling arguments on both sides.", 6, 8, false, null, "discussion"),
  p("opener", "discussion", "This issue has sparked considerable controversy.", 7, 8, false, null, "discussion"),
  p("opener", "discussion", "Opinions on this matter are deeply divided.", 6, 8, false, null, "discussion"),
  p("opener", "discussion", "Both perspectives have merit, and this essay will examine each.", 6, 7, false, null, "discussion"),
  p("opener", "discussion", "Some people think... while others believe...", 5, 6, false, null, "discussion"),

  // Problem-Solution
  p("opener", "problem-solution", "One of the most pressing issues facing society today is...", 6, 8, false, null, "problem-solution"),
  p("opener", "problem-solution", "This problem has become increasingly severe.", 6, 8, false, null, "problem-solution"),
  p("opener", "problem-solution", "Unless urgent measures are taken...", 7, 8, false, null, "problem-solution"),
  p("opener", "problem-solution", "A growing number of people are concerned about...", 5, 7, false, null, "problem-solution"),

  // Advantages-Disadvantages
  p("opener", "advantages-disadvantages", "While there are clear benefits to... there are also drawbacks.", 6, 8, false, null, "advantages-disadvantages"),
  p("opener", "advantages-disadvantages", "This trend has both positive and negative implications.", 6, 7, false, null, "advantages-disadvantages"),

  // ===== COLLOCATIONS =====
  p("collocation", "academic", "play a crucial/vital role", 6, 8, false, "Education plays a crucial role in personal development."),
  p("collocation", "academic", "have a profound impact on", 7, 8, false, "Technology has had a profound impact on communication."),
  p("collocation", "academic", "raise awareness of", 6, 8, false, "Campaigns can help raise awareness of environmental issues."),
  p("collocation", "academic", "pose a significant threat to", 7, 8, false, "Climate change poses a significant threat to biodiversity."),
  p("collocation", "academic", "take measures/steps to", 6, 8, false, "Governments should take measures to reduce pollution."),
  p("collocation", "academic", "bear in mind that", 7, 8, false, "It is important to bear in mind that correlation does not imply causation."),
  p("collocation", "academic", "draw a distinction between", 7, 8, false, "We must draw a distinction between correlation and causation."),
  p("collocation", "academic", "shed light on", 7, 8, false, "This research sheds light on the causes of inequality."),
  p("collocation", "academic", "give rise to", 7, 8, false, "Rapid urbanisation has given rise to numerous social problems."),
  p("collocation", "academic", "a growing body of evidence", 7, 8, false, "A growing body of evidence suggests that exercise improves mental health."),
  p("collocation", "academic", "a compelling argument", 7, 8, false, "Proponents make a compelling argument for renewable energy."),
  p("collocation", "academic", "a contentious issue", 7, 8, false, "Immigration remains a contentious issue in many countries."),
  p("collocation", "academic", "the root cause of", 6, 8, false, "Poverty is often the root cause of crime."),
  p("collocation", "academic", "contribute to / be conducive to", 6, 8, false, "A healthy diet contributes to better academic performance."),
  p("collocation", "academic", "at the expense of", 7, 8, false, "Economic growth should not come at the expense of the environment."),
  p("collocation", "academic", "in the long run / in the short term", 6, 8, false, "In the long run, renewable energy will be more cost-effective."),
  p("collocation", "academic", "on a global/national scale", 6, 8, false, "This problem must be addressed on a global scale."),
  p("collocation", "academic", "the vast majority of", 6, 8, false, "The vast majority of scientists agree on climate change."),
  p("collocation", "academic", "an integral part of", 7, 8, false, "Technology has become an integral part of modern education."),
  p("collocation", "academic", "exert influence on", 7, 8, false, "The media can exert a powerful influence on public opinion."),

  // ===== PARAPHRASES =====
  p("paraphrase", "increase", "rise / grow / soar / surge / escalate / climb", 6, 8, false, "The cost of living has risen/soared/surged in recent years."),
  p("paraphrase", "decrease", "decline / fall / drop / diminish / dwindle / plummet", 6, 8, false, "Interest in traditional crafts has declined/diminished over time."),
  p("paraphrase", "important", "crucial / vital / essential / significant / paramount / indispensable", 6, 8, false, "Education is crucial/vital for economic development."),
  p("paraphrase", "problem", "issue / challenge / concern / obstacle / dilemma / predicament", 5, 8, false, "Traffic congestion is a major issue/challenge in large cities."),
  p("paraphrase", "advantage", "benefit / merit / strength / positive aspect / upside", 5, 8, false, "One key benefit/merit of this approach is its cost-effectiveness."),
  p("paraphrase", "disadvantage", "drawback / limitation / shortcoming / downside / pitfall", 5, 8, false, "A major drawback/limitation is the high cost of implementation."),
  p("paraphrase", "think/believe", "contend / argue / maintain / assert / hold the view / be of the opinion", 6, 8, false, "Many experts contend/argue that early intervention is key."),
  p("paraphrase", "solve", "address / tackle / resolve / overcome / mitigate / remedy", 6, 8, false, "Governments must address/tackle this issue urgently."),
  p("paraphrase", "cause", "lead to / result in / give rise to / bring about / trigger / provoke", 6, 8, false, "Rapid development can lead to/result in environmental damage."),
  p("paraphrase", "many", "numerous / a significant number of / a considerable amount of / a host of", 6, 8, false, "Numerous/A significant number of studies support this view."),
  p("paraphrase", "children", "young people / the younger generation / minors / adolescents / youth", 5, 8, false, "Young people/The younger generation are particularly affected."),
  p("paraphrase", "countries", "nations / states / societies / economies", 6, 8, false, "Many nations/states have adopted this policy."),
  p("paraphrase", "money", "funds / resources / capital / revenue / financial means", 6, 8, false, "Governments should allocate more funds/resources to education."),
  p("paraphrase", "help", "assist / support / facilitate / enable / contribute to", 5, 8, false, "This programme helps/facilitates access to healthcare."),
  p("paraphrase", "show", "demonstrate / indicate / reveal / illustrate / highlight", 6, 8, false, "Research demonstrates/indicates that this approach is effective."),
  p("paraphrase", "big/large", "substantial / considerable / significant / vast / enormous", 6, 8, false, "There has been a substantial/considerable increase in demand."),
  p("paraphrase", "bad", "detrimental / harmful / adverse / negative / damaging", 6, 8, false, "Pollution has a detrimental/adverse effect on health."),
  p("paraphrase", "good", "beneficial / advantageous / favourable / positive / constructive", 6, 8, false, "Exercise has a beneficial/positive effect on mental health."),

  // ===== CLICHES (avoid for Band 7-8) =====
  p("linking", "cliche", "In this day and age", 5, 6, true, "Avoid: sounds formulaic. Use 'Currently' or 'In contemporary society' instead."),
  p("linking", "cliche", "Since the dawn of time", 5, 5, true, "Avoid: overused and vague. Be specific about the time period."),
  p("linking", "cliche", "The pros and cons", 5, 6, true, "Avoid: informal. Use 'advantages and disadvantages' instead."),
  p("linking", "cliche", "Last but not least", 5, 6, true, "Avoid: cliched. Use 'Finally' or 'Another important point is' instead."),
  p("linking", "cliche", "Each coin has two sides", 5, 5, true, "Avoid: overused metaphor. State your point directly."),
  p("linking", "cliche", "It goes without saying", 5, 6, true, "Avoid: if it goes without saying, why say it? Make your point directly."),
  p("opener", "cliche", "Nowadays, ... is a hot topic", 5, 6, true, "Avoid: vague and overused. Start with a specific observation."),
  p("opener", "cliche", "With the development of society", 5, 5, true, "Avoid: too general. Specify what development you mean."),
  p("opener", "cliche", "Everything has two sides", 5, 5, true, "Avoid: oversimplistic. Present your nuanced view directly."),
  p("opener", "cliche", "As we all know...", 5, 5, true, "Avoid: presumptuous. Examiners may not agree with your assumption."),
  p("linking", "cliche", "In a nutshell", 5, 6, true, "Avoid: too informal for academic writing. Use 'In summary' or 'To conclude'."),
];
