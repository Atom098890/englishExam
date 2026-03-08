-- Grammar Topics Seed
-- These topics drive the AI test generation — edit them to change what gets tested

INSERT INTO grammar_topics (name, priority, sort_order, description, mc_focus, paraphrase_focus) VALUES

-- ══════════════════════════════════════════════════
-- MUST HAVE — core tenses & aspect
-- ══════════════════════════════════════════════════

('Present Simple vs Present Continuous', 'must_have', 10,
'Present simple for facts, habits, permanent situations, and state verbs (know, believe, contain, seem). Present continuous for ongoing actions, temporary trends, and changing situations. In academic writing: "The number of X is rising" (trend) vs "X rises every year" (fact/pattern).',
'State verbs wrongly in continuous: "is believing", "is knowing", "is containing". Trend vs fact: "unemployment is falling" (ongoing trend) vs "unemployment falls" (general pattern). Present continuous for future arrangements vs will.',
NULL),

('Present Perfect: Experience and Current Relevance', 'must_have', 20,
'Present perfect (have/has + pp) for: completed actions with present relevance, experiences at unspecified past time (ever/never), recent events, and changes up to now. Signal words: since, for, already, yet, recently, over the past decade, in recent years.',
'Confusion with past simple: "Yesterday, the government has announced" → "announced" (specific past time needs simple); "recently, they have published" vs "they published last year". Has/have with singular/plural subject.',
'Rewrite to correct tense: "Temperatures went up since 2000" → "Temperatures have risen since 2000". Or convert: describe change up to now using present perfect + since/over the past X years.'),

('Present Perfect Continuous: Duration and Ongoing Trends', 'must_have', 30,
'Present perfect continuous (have/has been + -ing) emphasises duration of an action that started in the past and is still ongoing. Used with "for", "since", "over the past decade". In academic writing: signals a trend is still in progress.',
'Choosing between present perfect simple and continuous: "has increased" (result/fact) vs "has been increasing" (ongoing process with emphasis on duration). Both can be correct but continuous signals the process is still active.',
'Rewrite to emphasise the ongoing duration of a trend: "Researchers study this issue since 2010" → "Researchers have been studying this issue since 2010."'),

('Past Simple vs Past Continuous', 'must_have', 40,
'Past simple for completed events and sequences in the past (especially in academic writing for studies, policies, events). Past continuous for background/interrupted actions, or two actions happening simultaneously in the past.',
'Using continuous for a completed event: "Scientists were discovering penicillin in 1928" → "discovered". Confusing simultaneous vs sequential: "While the policy was working, unemployment fell" vs "As unemployment was rising, the government introduced new policies".',
NULL),

('Past Perfect: Sequence in the Past', 'must_have', 50,
'Past perfect (had + pp) for an action completed BEFORE another past action. Key signal phrases: "by the time", "before", "after", "once", "when" (in a sequence). Common in academic writing when explaining cause-and-effect chains in the past.',
'Missing had: "By the time the report was published, researchers already analyzed the data" → "had already analyzed". Confusion with past simple when sequence is clear from context.',
'Rewrite to show sequence: two sentences with clear chronological order → combine using "By the time... had + pp" or "Once... had + pp, ... past simple".'),

('Future Forms: Will / Going To / Present Continuous', 'must_have', 60,
'Will: predictions, spontaneous decisions, general future facts. Going to: plans/intentions based on present evidence, near-certain predictions. Present continuous: fixed future arrangements. CRITICAL: NEVER use "will" in time clauses (when, after, before, until, once, as soon as, by the time).',
'Will in time clause: "When the policy will be implemented" → "is implemented". Will vs going to: "Look at those clouds — it will rain" (wrong) → "is going to rain" (evidence-based). Present continuous for formal arrangements vs will.',
'Rewrite using future perfect: "By 2050, most countries switch to renewable energy" → "will have switched". Or: change spontaneous will to going to based on evidence in the sentence.'),

('Sequence of Tenses and Reported Speech', 'must_have', 70,
'Backshift in reported speech: present→past, will→would, can→could, may→might, is/are→was/were, has/have→had. Say vs tell (tell + object: "he told me", NOT "he said me"). Common reporting verbs and their patterns.',
'No backshift: He said he "is working" → "was working". Will not backshifted: "She said she will come" → "would come". Say + object (wrong): "He said me that" → "He told me that". Wrong pattern: "suggested to do" → "suggested doing".',
'Convert direct speech to reported speech using an appropriate reporting verb (announce, claim, argue, warn, urge, acknowledge): include necessary backshift and pronoun changes.'),

-- ══════════════════════════════════════════════════
-- BAND 8 BONUS — range markers
-- ══════════════════════════════════════════════════

('Future Continuous and Future Perfect', 'band8_bonus', 80,
'Future continuous (will be + -ing): action in progress at a specific future moment. Future perfect (will have + pp): action completed before a future deadline. Both are rare but signal sophistication in academic writing. Key phrases: "By 2050...", "At this rate, by the end of the decade...".',
'Choosing the right future aspect: "By 2050, scientists will solve the problem" (simple, OK) vs "will have solved" (emphasises completion before deadline). "In 2030, we will implement the policy" vs "will be implementing" (ongoing at that moment).',
'Rewrite using future perfect with "By [year/time]..." to describe what will have been completed before a future point.'),

('Perfect Infinitive: to have done', 'band8_bonus', 90,
'Perfect infinitive (to have + pp) after: modal perfect structures (should have done, must have been, could have been); appear/seem/be said/be believed/be thought + to have done (for past actions reported in present); be the first/only/last + to have done.',
'Confusion: "is believed to do" (present reference) vs "is believed to have done" (past reference). "Seems to cause" vs "seems to have caused". Missing have in past modals: "should done" → "should have done".',
'Rewrite using perfect infinitive: "It seems that the policy had a positive impact" → "The policy seems to have had a positive impact." Or: "It is thought that early humans used fire for cooking" → "Early humans are thought to have used fire for cooking."'),

('Time Clauses: By the time, Once, Until, As soon as', 'band8_bonus', 100,
'Time clauses NEVER take "will" — use present simple or present perfect instead. By the time + present perfect (for future): "By the time the report is published...". Once + present simple/perfect. Until + present simple. As soon as + present simple/perfect.',
'Will in time clause: "By the time they will publish" → "they publish / have published". "Once they will agree" → "they agree / have agreed". "As soon as he will arrive" → "arrives / has arrived". Tense choice: once/by the time often trigger present perfect for future (once it has been approved...).',
'Rewrite using an appropriate time clause (by the time / once / as soon as / until) without "will": combine two future events showing the correct tense in the time clause.'),

-- ══════════════════════════════════════════════════
-- PRACTICAL — the essential Band 8 toolkit
-- ══════════════════════════════════════════════════

('Articles, Count/Uncount Nouns, and Quantifiers', 'practical', 110,
'Zero article: abstract nouns in general (education, poverty, unemployment), plural generic nouns. The: unique/specified items, superlatives, rivers/oceans/mountain ranges, institutions (the government). A/an: first mention, classification. Quantifiers: a number of (plural verb) vs the number of (singular verb); much/many; a great deal of; few/a few; little/a little.',
'The with abstract noun used generally: "The education is important" → "Education". A number of + singular verb: "A number of students HAS" → "have". The number of + plural verb: "The number of people have" → "has". Few (almost none) vs a few (some).',
NULL),

('Conditionals: All Types and Inversions', 'practical', 120,
'1st: If + present simple, will + infinitive (real future). 2nd: If + past simple, would + infinitive (unreal present/future — use "were" not "was" for all persons). 3rd: If + past perfect, would have + pp (unreal past). Mixed: past condition + present result (would be), or present condition + past result (would have been). Inverted (formal): Were the government to act / Had the policy been implemented / Should this trend continue.',
'Will in if-clause (common error): "If governments will invest" → "invest". Was instead of were: "If I was" → "were" in formal writing. Wrong conditional mix. Missing inversion structure.',
'Rewrite as inverted conditional (omitting "if"): "If the government had acted sooner" → "Had the government acted sooner, the damage would have been less severe."'),

('Modal Verbs and Past Modals', 'practical', 130,
'Present modals: must (strong obligation/deduction), should (recommendation/expectation), could/may/might (possibility). Past modals: should have done (criticism/regret), must have been (logical deduction), could have been (unrealised possibility), need not have done (unnecessary past action), cannot have been (impossibility). Passive modals: must be addressed, could have been avoided.',
'Can to (wrong): "can to reduce" → "can reduce". Confusing must (deduction: "it must be true") and should (advice: "they should act"). Missing have in past modal: "should done" → "should have done". Passive modal: "could avoided" → "could have been avoided".',
'Rewrite expressing past criticism or unrealised possibility: two sentences → combine using past modal (should have / could have been / need not have).'),

('Complex Sentences: Concession and Contrast', 'practical', 140,
'Although/though/even though + clause (concession). Despite/in spite of + noun or gerund (NOT + clause). Whereas/while + clause (contrast — different subjects). However/nevertheless (connector, new sentence or after semicolon). Punctuation: comma after fronted concession clause.',
'Despite + clause (wrong): "Despite they worked hard" → "Despite working hard" or "Despite the fact that they worked hard". Whereas vs although: whereas contrasts two different subjects, although concedes about the same subject. Missing comma: "Although it was expensive the policy was successful" → comma after "expensive".',
'Rewrite using despite + gerund/noun: "Although the government increased funding, the problem persisted" → "Despite the increase in funding, the problem persisted."'),

('Relative Clauses: Defining, Non-Defining, and Reduced', 'practical', 150,
'Defining: who/which/that, no commas, essential to identity. Non-defining: who/which (NEVER that), must have commas, adds extra information. Reduced active: "the policy introduced in 2020" (was introduced). Reduced passive: "researchers working on this project". Whose (possession). Where (places). Whom (formal object).',
'That in non-defining clause (wrong): "The Paris Agreement, that was signed in 2015..." → "which". Which instead of who for people: "People which..." → "who". Missing commas around non-defining clause. Wrong reduction: relative pronoun omitted in defining clause when it is the subject (NOT allowed).',
'Combine two sentences into one using a non-defining relative clause: "The Paris Agreement was signed in 2015. It set ambitious emissions targets." → "The Paris Agreement, which was signed in 2015, set ambitious emissions targets."'),

('Passive Voice and Reporting Structures', 'practical', 160,
'All tenses passive: is/are + pp, was/were + pp, has/have been + pp, will be + pp. Modal passive: must be addressed, could have been prevented, is believed to be. Impersonal passive for academic distancing: It is believed/argued/claimed/suggested/reported that + clause. Be believed/said/thought/considered/known + to infinitive or to have done.',
'Missing been: "should be consider" → "considered"; "could avoided" → "could have been avoided". Is believed to do (present) vs is believed to have done (past reference — common error). Active when passive is more appropriate for academic impersonal tone.',
'Rewrite using impersonal passive: "Many experts argue that the current approach is flawed" → "It is widely argued that the current approach is flawed" OR "The current approach is widely argued to be flawed."'),

('Gerund vs Infinitive Patterns', 'practical', 170,
'Gerund after: avoid, consider, suggest, recommend, involve, deny, admit, risk, enjoy, keep, practise, be worth, it is no use, it is worth, prepositions. Infinitive after: decide, plan, intend, agree, refuse, fail, manage, tend, appear, seem, be able to, be likely to. Both with different meanings: stop doing vs stop to do; try doing vs try to do; remember doing vs remember to do.',
'Recommend to do (very common error): "recommend to invest" → "recommend investing". Suggest to do (wrong): "suggest to implement" → "suggest implementing". Fail doing (wrong): "fail reducing" → "fail to reduce". Worth to do (wrong): "worth to consider" → "worth considering".',
'Rewrite using a gerund or gerund phrase: "It is recommended that we invest in education" → "Investing in education is recommended" or "Experts recommend investing in education."'),

('Reported Speech and Reporting Verbs', 'practical', 180,
'Backshift rules (see Sequence of Tenses). Reporting verb patterns: claim/argue/suggest/state/insist + that + clause; advise/encourage/urge/warn/persuade + object + to infinitive; accuse/criticise + object + of + gerund; acknowledge/admit/deny + gerund; warn + object + against + gerund. Choose reporting verb to reflect the original tone.',
'Say + object (wrong): "He said me" → "He told me". No backshift error. Wrong pattern: "advised doing" → "advised to do"; "urged to reduce" — needs object: "urged citizens to reduce". Suggest doing vs suggest that + clause.',
'Rewrite using an appropriate reporting verb that captures the tone: "You must reduce carbon emissions immediately!" the minister said → "The minister urged citizens to reduce carbon emissions immediately."');
