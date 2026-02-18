-- Phrase Bank Seed Data

-- LINKING WORDS: Addition
INSERT INTO phrase_bank (category, subcategory, phrase, band_min, band_max, is_cliche, example_sentence) VALUES
('linking', 'addition', 'Furthermore', 5, 8, false, 'Furthermore, this approach has been shown to improve student outcomes.'),
('linking', 'addition', 'Moreover', 5, 8, false, 'Moreover, the environmental benefits cannot be overlooked.'),
('linking', 'addition', 'In addition', 5, 8, false, 'In addition, regular exercise contributes to mental wellbeing.'),
('linking', 'addition', 'Additionally', 5, 8, false, 'Additionally, the cost of implementation remains a concern.'),
('linking', 'addition', 'What is more', 6, 8, false, 'What is more, these changes have had lasting effects on society.'),
('linking', 'addition', 'Not only... but also', 6, 8, false, 'Not only does this benefit individuals, but also society as a whole.'),
('linking', 'addition', 'On top of that', 5, 7, false, 'On top of that, there are significant economic advantages.');

-- LINKING WORDS: Contrast
INSERT INTO phrase_bank (category, subcategory, phrase, band_min, band_max, is_cliche, example_sentence) VALUES
('linking', 'contrast', 'However', 5, 8, false, 'However, there are several drawbacks to this approach.'),
('linking', 'contrast', 'Nevertheless', 6, 8, false, 'Nevertheless, the advantages appear to outweigh the disadvantages.'),
('linking', 'contrast', 'Nonetheless', 7, 8, false, 'Nonetheless, certain limitations must be acknowledged.'),
('linking', 'contrast', 'On the other hand', 5, 8, false, 'On the other hand, opponents argue that this policy is ineffective.'),
('linking', 'contrast', 'In contrast', 6, 8, false, 'In contrast, rural areas have seen little improvement.'),
('linking', 'contrast', 'Conversely', 7, 8, false, 'Conversely, some studies suggest the opposite conclusion.'),
('linking', 'contrast', 'Whereas', 6, 8, false, 'Whereas urban residents benefit, rural communities are left behind.'),
('linking', 'contrast', 'Although', 5, 8, false, 'Although this approach has merits, it also has significant flaws.'),
('linking', 'contrast', 'Despite this', 6, 8, false, 'Despite this, many countries continue to invest in renewable energy.'),
('linking', 'contrast', 'Even though', 5, 7, false, 'Even though the cost is high, the long-term benefits justify it.');

-- LINKING WORDS: Cause/Effect
INSERT INTO phrase_bank (category, subcategory, phrase, band_min, band_max, is_cliche, example_sentence) VALUES
('linking', 'cause-effect', 'Therefore', 5, 8, false, 'Therefore, it is essential to address this issue promptly.'),
('linking', 'cause-effect', 'Consequently', 6, 8, false, 'Consequently, many young people are choosing to study abroad.'),
('linking', 'cause-effect', 'As a result', 5, 8, false, 'As a result, unemployment rates have risen sharply.'),
('linking', 'cause-effect', 'Thus', 6, 8, false, 'Thus, a balanced approach is necessary.'),
('linking', 'cause-effect', 'Hence', 7, 8, false, 'Hence, governments must take immediate action.'),
('linking', 'cause-effect', 'For this reason', 5, 7, false, 'For this reason, I believe that education reform is vital.'),
('linking', 'cause-effect', 'This leads to', 5, 7, false, 'This leads to a decline in traditional cultural practices.'),
('linking', 'cause-effect', 'Due to', 5, 8, false, 'Due to rapid urbanisation, housing prices have soared.'),
('linking', 'cause-effect', 'Owing to', 7, 8, false, 'Owing to technological advances, communication has been transformed.');

-- LINKING WORDS: Example
INSERT INTO phrase_bank (category, subcategory, phrase, band_min, band_max, is_cliche, example_sentence) VALUES
('linking', 'example', 'For example', 5, 8, false, 'For example, many European countries have implemented carbon taxes.'),
('linking', 'example', 'For instance', 5, 8, false, 'For instance, the Finnish education system prioritises equality.'),
('linking', 'example', 'Such as', 5, 8, false, 'Countries such as Japan and South Korea invest heavily in technology.'),
('linking', 'example', 'To illustrate', 6, 8, false, 'To illustrate, consider the impact of social media on politics.'),
('linking', 'example', 'In particular', 6, 8, false, 'In particular, young people are affected by this trend.'),
('linking', 'example', 'A case in point', 7, 8, false, 'A case in point is the success of Norway''s recycling programme.');

-- LINKING WORDS: Sequence
INSERT INTO phrase_bank (category, subcategory, phrase, band_min, band_max, is_cliche, example_sentence) VALUES
('linking', 'sequence', 'Firstly', 5, 8, false, 'Firstly, education plays a crucial role in economic development.'),
('linking', 'sequence', 'Secondly', 5, 8, false, 'Secondly, improved healthcare leads to higher life expectancy.'),
('linking', 'sequence', 'Finally', 5, 8, false, 'Finally, cultural understanding promotes international cooperation.'),
('linking', 'sequence', 'To begin with', 5, 7, false, 'To begin with, the cost of living has increased dramatically.'),
('linking', 'sequence', 'Subsequently', 7, 8, false, 'Subsequently, the government introduced new regulations.');

-- LINKING WORDS: Conclusion
INSERT INTO phrase_bank (category, subcategory, phrase, band_min, band_max, is_cliche, example_sentence) VALUES
('linking', 'conclusion', 'In conclusion', 5, 8, false, 'In conclusion, the benefits of this approach are clear.'),
('linking', 'conclusion', 'To conclude', 5, 8, false, 'To conclude, a balanced perspective is essential.'),
('linking', 'conclusion', 'To sum up', 5, 7, false, 'To sum up, both sides of the argument have valid points.'),
('linking', 'conclusion', 'All in all', 5, 7, false, 'All in all, the advantages outweigh the disadvantages.'),
('linking', 'conclusion', 'Taking everything into account', 7, 8, false, 'Taking everything into account, reform is clearly needed.'),
('linking', 'conclusion', 'On balance', 7, 8, false, 'On balance, I believe that the benefits justify the costs.');

-- OPENERS: Opinion Essays
INSERT INTO phrase_bank (category, subcategory, phrase, band_min, band_max, essay_type, is_cliche, example_sentence) VALUES
('opener', 'opinion', 'It is often argued that...', 6, 8, 'opinion', false, 'It is often argued that technology has more benefits than drawbacks.'),
('opener', 'opinion', 'There is a growing debate about whether...', 6, 8, 'opinion', false, 'There is a growing debate about whether governments should regulate social media.'),
('opener', 'opinion', 'Many people believe that... however, I would argue...', 7, 8, 'opinion', false, NULL),
('opener', 'opinion', 'While some contend that... I firmly believe...', 7, 8, 'opinion', false, NULL),
('opener', 'opinion', 'The question of whether... is one that continues to generate debate.', 7, 8, 'opinion', false, NULL);

-- OPENERS: Discussion Essays
INSERT INTO phrase_bank (category, subcategory, phrase, band_min, band_max, essay_type, is_cliche, example_sentence) VALUES
('opener', 'discussion', 'There are compelling arguments on both sides of this debate.', 6, 8, 'discussion', false, NULL),
('opener', 'discussion', 'This issue has sparked considerable controversy in recent years.', 7, 8, 'discussion', false, NULL),
('opener', 'discussion', 'Opinions on this matter are deeply divided.', 6, 8, 'discussion', false, NULL),
('opener', 'discussion', 'Both perspectives have merit, and this essay will examine each in turn.', 6, 7, 'discussion', false, NULL);

-- OPENERS: Problem-Solution Essays
INSERT INTO phrase_bank (category, subcategory, phrase, band_min, band_max, essay_type, is_cliche, example_sentence) VALUES
('opener', 'problem-solution', 'One of the most pressing issues facing society today is...', 6, 8, 'problem-solution', false, NULL),
('opener', 'problem-solution', 'This problem has become increasingly severe in recent decades.', 6, 8, 'problem-solution', false, NULL),
('opener', 'problem-solution', 'Unless urgent measures are taken,...', 7, 8, 'problem-solution', false, NULL);

-- COLLOCATIONS: Academic
INSERT INTO phrase_bank (category, subcategory, phrase, band_min, band_max, is_cliche, example_sentence) VALUES
('collocation', 'academic', 'play a crucial/vital role', 6, 8, false, 'Education plays a crucial role in personal development.'),
('collocation', 'academic', 'have a profound impact on', 7, 8, false, 'Technology has had a profound impact on communication.'),
('collocation', 'academic', 'raise awareness of', 6, 8, false, 'Campaigns can help raise awareness of environmental issues.'),
('collocation', 'academic', 'pose a significant threat to', 7, 8, false, 'Climate change poses a significant threat to biodiversity.'),
('collocation', 'academic', 'take measures/steps to', 6, 8, false, 'Governments should take measures to reduce pollution.'),
('collocation', 'academic', 'bear in mind that', 7, 8, false, 'It is important to bear in mind that correlation does not imply causation.'),
('collocation', 'academic', 'draw a distinction between', 7, 8, false, 'We must draw a distinction between correlation and causation.'),
('collocation', 'academic', 'shed light on', 7, 8, false, 'This research sheds light on the causes of inequality.'),
('collocation', 'academic', 'give rise to', 7, 8, false, 'Rapid urbanisation has given rise to numerous social problems.'),
('collocation', 'academic', 'a growing body of evidence', 7, 8, false, 'A growing body of evidence suggests that exercise improves mental health.'),
('collocation', 'academic', 'a compelling argument', 7, 8, false, 'Proponents make a compelling argument for renewable energy.'),
('collocation', 'academic', 'a contentious issue', 7, 8, false, 'Immigration remains a contentious issue in many countries.');

-- PARAPHRASES: Common IELTS Words
INSERT INTO phrase_bank (category, subcategory, phrase, band_min, band_max, is_cliche, example_sentence) VALUES
('paraphrase', 'increase', 'rise / grow / soar / surge / escalate', 6, 8, false, 'The cost of living has risen/grown/soared in recent years.'),
('paraphrase', 'decrease', 'decline / fall / drop / diminish / dwindle', 6, 8, false, 'Interest in traditional crafts has declined/diminished over time.'),
('paraphrase', 'important', 'crucial / vital / essential / significant / paramount', 6, 8, false, 'Education is crucial/vital for economic development.'),
('paraphrase', 'problem', 'issue / challenge / concern / obstacle / dilemma', 5, 8, false, 'Traffic congestion is a major issue/challenge in large cities.'),
('paraphrase', 'advantage', 'benefit / merit / strength / positive aspect', 5, 8, false, 'One key benefit/merit of this approach is its cost-effectiveness.'),
('paraphrase', 'disadvantage', 'drawback / limitation / shortcoming / downside', 5, 8, false, 'A major drawback/limitation is the high cost of implementation.'),
('paraphrase', 'think/believe', 'contend / argue / maintain / assert / hold the view', 6, 8, false, 'Many experts contend/argue that early intervention is key.'),
('paraphrase', 'solve', 'address / tackle / resolve / overcome / mitigate', 6, 8, false, 'Governments must address/tackle this issue urgently.'),
('paraphrase', 'cause', 'lead to / result in / give rise to / bring about / trigger', 6, 8, false, 'Rapid development can lead to/result in environmental damage.'),
('paraphrase', 'many', 'numerous / a significant number of / a considerable amount of', 6, 8, false, 'Numerous/A significant number of studies support this view.');

-- CLICHES (marked as is_cliche = true, warning for Band 7-8)
INSERT INTO phrase_bank (category, subcategory, phrase, band_min, band_max, is_cliche, example_sentence) VALUES
('linking', 'cliche', 'In this day and age', 5, 6, true, 'Avoid: sounds formulaic. Use "Currently" or "In today''s world" instead.'),
('linking', 'cliche', 'Since the dawn of time', 5, 5, true, 'Avoid: overused and vague. Be specific about the time period.'),
('linking', 'cliche', 'The pros and cons', 5, 6, true, 'Avoid: informal. Use "advantages and disadvantages" instead.'),
('linking', 'cliche', 'Last but not least', 5, 6, true, 'Avoid: cliched. Use "Finally" or "Another important point is" instead.'),
('linking', 'cliche', 'Each coin has two sides', 5, 5, true, 'Avoid: overused metaphor. State your point directly.'),
('linking', 'cliche', 'It goes without saying', 5, 6, true, 'Avoid: if it goes without saying, why say it? Make your point directly.'),
('opener', 'cliche', 'Nowadays, ... is a hot topic', 5, 6, true, 'Avoid: vague and overused. Start with a specific observation.'),
('opener', 'cliche', 'With the development of society', 5, 5, true, 'Avoid: too general. Specify what development you mean.'),
('opener', 'cliche', 'Everything has two sides', 5, 5, true, 'Avoid: oversimplistic. Present your nuanced view directly.');
