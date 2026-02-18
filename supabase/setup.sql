-- =============================================================================
-- IELTS Essay Scorer - Complete Supabase Setup
-- =============================================================================
-- This file is idempotent: safe to run multiple times.
-- Paste the entire contents into the Supabase SQL Editor and click "Run".
-- =============================================================================


-- =============================================================================
-- PART 1: TABLES, POLICIES, FUNCTIONS, TRIGGERS
-- =============================================================================

-- ---------------------------------------------------------------------------
-- 1.1 Profiles
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text NOT NULL,
  display_name text,
  target_band smallint NOT NULL DEFAULT 6 CHECK (target_band BETWEEN 5 AND 8),
  streak_days int NOT NULL DEFAULT 0,
  last_active_date date,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'profiles' AND policyname = 'Users read own profile') THEN
    CREATE POLICY "Users read own profile" ON profiles FOR SELECT USING (auth.uid() = id);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'profiles' AND policyname = 'Users update own profile') THEN
    CREATE POLICY "Users update own profile" ON profiles FOR UPDATE USING (auth.uid() = id);
  END IF;
END $$;

-- ---------------------------------------------------------------------------
-- 1.2 Prompts
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.prompts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  task_type smallint NOT NULL CHECK (task_type IN (1, 2)),
  title text NOT NULL,
  body text NOT NULL,
  difficulty smallint NOT NULL CHECK (difficulty BETWEEN 5 AND 8),
  tags text[] DEFAULT '{}',
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.prompts ENABLE ROW LEVEL SECURITY;

DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'prompts' AND policyname = 'Anyone can read prompts') THEN
    CREATE POLICY "Anyone can read prompts" ON prompts FOR SELECT USING (true);
  END IF;
END $$;

-- ---------------------------------------------------------------------------
-- 1.3 Submissions
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  prompt_id uuid REFERENCES prompts(id),
  essay_text text NOT NULL,
  word_count int NOT NULL,
  mode text NOT NULL CHECK (mode IN ('practice', 'exam', 'section')),
  section_type text CHECK (section_type IN ('intro', 'body', 'conclusion')),
  target_band smallint NOT NULL,
  time_spent_seconds int,
  submitted_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.submissions ENABLE ROW LEVEL SECURITY;

DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'submissions' AND policyname = 'Users read own submissions') THEN
    CREATE POLICY "Users read own submissions" ON submissions FOR SELECT USING (auth.uid() = user_id);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'submissions' AND policyname = 'Users insert own submissions') THEN
    CREATE POLICY "Users insert own submissions" ON submissions FOR INSERT WITH CHECK (auth.uid() = user_id);
  END IF;
END $$;

-- ---------------------------------------------------------------------------
-- 1.4 AI Reviews
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.ai_reviews (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  submission_id uuid NOT NULL REFERENCES submissions(id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  review_mode text NOT NULL CHECK (review_mode IN ('economical', 'deep')),
  cache_key text NOT NULL,
  rubric_version smallint NOT NULL DEFAULT 1,
  task_response_score numeric(2,1),
  coherence_score numeric(2,1),
  lexical_score numeric(2,1),
  grammar_score numeric(2,1),
  overall_band numeric(2,1),
  review_json jsonb NOT NULL,
  local_metrics jsonb,
  tokens_used int,
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.ai_reviews ENABLE ROW LEVEL SECURITY;

DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'ai_reviews' AND policyname = 'Users read own reviews') THEN
    CREATE POLICY "Users read own reviews" ON ai_reviews FOR SELECT USING (auth.uid() = user_id);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'ai_reviews' AND policyname = 'Users insert own reviews') THEN
    CREATE POLICY "Users insert own reviews" ON ai_reviews FOR INSERT WITH CHECK (auth.uid() = user_id);
  END IF;
END $$;

CREATE UNIQUE INDEX IF NOT EXISTS idx_reviews_cache_key ON ai_reviews(cache_key);

-- ---------------------------------------------------------------------------
-- 1.5 Phrase Bank
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.phrase_bank (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category text NOT NULL,
  subcategory text,
  phrase text NOT NULL,
  band_min smallint NOT NULL DEFAULT 5,
  band_max smallint NOT NULL DEFAULT 8,
  essay_type text,
  is_cliche boolean NOT NULL DEFAULT false,
  example_sentence text,
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.phrase_bank ENABLE ROW LEVEL SECURITY;

DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'phrase_bank' AND policyname = 'Anyone can read phrases') THEN
    CREATE POLICY "Anyone can read phrases" ON phrase_bank FOR SELECT USING (true);
  END IF;
END $$;

-- ---------------------------------------------------------------------------
-- 1.6 User Limits
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.user_limits (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  date date NOT NULL DEFAULT current_date,
  economical_reviews_used smallint NOT NULL DEFAULT 0,
  deep_reviews_used smallint NOT NULL DEFAULT 0,
  CONSTRAINT uq_user_limits_per_day UNIQUE (user_id, date)
);
ALTER TABLE public.user_limits ENABLE ROW LEVEL SECURITY;

DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'user_limits' AND policyname = 'Users read own limits') THEN
    CREATE POLICY "Users read own limits" ON user_limits FOR SELECT USING (auth.uid() = user_id);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'user_limits' AND policyname = 'Users upsert own limits') THEN
    CREATE POLICY "Users upsert own limits" ON user_limits FOR INSERT WITH CHECK (auth.uid() = user_id);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'user_limits' AND policyname = 'Users update own limits') THEN
    CREATE POLICY "Users update own limits" ON user_limits FOR UPDATE USING (auth.uid() = user_id);
  END IF;
END $$;

-- ---------------------------------------------------------------------------
-- 1.7 Trigger: auto-create profile on signup
-- ---------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.profiles (id, email)
  VALUES (new.id, new.email);
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Drop and recreate the trigger to be idempotent
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();


-- =============================================================================
-- PART 2: CLEAR OLD SEED DATA
-- =============================================================================
DELETE FROM phrase_bank;
DELETE FROM prompts;


-- =============================================================================
-- PART 3: PHRASE BANK DATA (200+ phrases)
-- =============================================================================

-- ---------------------------------------------------------------------------
-- 3.1 Linking Words - Addition (~10)
-- ---------------------------------------------------------------------------
INSERT INTO phrase_bank (category, subcategory, phrase, band_min, band_max, example_sentence) VALUES
('linking', 'addition', 'Furthermore', 6, 8, 'Furthermore, regular exercise has been shown to improve mental health.'),
('linking', 'addition', 'Moreover', 6, 8, 'Moreover, the cost of living in major cities continues to rise.'),
('linking', 'addition', 'In addition', 5, 8, 'In addition, schools should teach students about financial literacy.'),
('linking', 'addition', 'Additionally', 5, 8, 'Additionally, many employers now offer remote working arrangements.'),
('linking', 'addition', 'What is more', 6, 8, 'What is more, the environmental impact extends far beyond local communities.'),
('linking', 'addition', 'Not only...but also', 6, 8, 'Technology has not only changed how we communicate but also how we learn.'),
('linking', 'addition', 'On top of that', 5, 7, 'On top of that, the government announced a new tax on sugary drinks.'),
('linking', 'addition', 'Besides', 5, 7, 'Besides, there are numerous social benefits to consider.'),
('linking', 'addition', 'Equally important', 6, 8, 'Equally important is the need for affordable healthcare.'),
('linking', 'addition', 'As well as this', 5, 7, 'As well as this, the study found improved concentration among participants.');

-- ---------------------------------------------------------------------------
-- 3.2 Linking Words - Contrast (~14)
-- ---------------------------------------------------------------------------
INSERT INTO phrase_bank (category, subcategory, phrase, band_min, band_max, example_sentence) VALUES
('linking', 'contrast', 'However', 5, 8, 'However, not all experts agree with this assessment.'),
('linking', 'contrast', 'Nevertheless', 7, 8, 'Nevertheless, the benefits of this policy outweigh the drawbacks.'),
('linking', 'contrast', 'Nonetheless', 7, 8, 'Nonetheless, significant challenges remain in implementing such reforms.'),
('linking', 'contrast', 'On the other hand', 5, 8, 'On the other hand, some argue that this approach is too costly.'),
('linking', 'contrast', 'In contrast', 6, 8, 'In contrast, rural areas have seen a decline in population.'),
('linking', 'contrast', 'Conversely', 7, 8, 'Conversely, developing nations often prioritise economic growth over environmental concerns.'),
('linking', 'contrast', 'Whereas', 6, 8, 'Whereas older generations preferred face-to-face communication, young people tend to use social media.'),
('linking', 'contrast', 'Although', 5, 8, 'Although the government has invested heavily in education, literacy rates have barely improved.'),
('linking', 'contrast', 'Despite this', 6, 8, 'Despite this, many families continue to struggle financially.'),
('linking', 'contrast', 'Even though', 5, 8, 'Even though renewable energy is becoming cheaper, fossil fuels still dominate.'),
('linking', 'contrast', 'While', 5, 8, 'While technology has many advantages, it can also lead to social isolation.'),
('linking', 'contrast', 'Yet', 6, 8, 'Yet the question of how to fund such initiatives remains unanswered.'),
('linking', 'contrast', 'Still', 5, 7, 'Still, there is reason to be optimistic about future developments.'),
('linking', 'contrast', 'Having said that', 6, 8, 'Having said that, it would be naive to ignore the potential risks involved.');

-- ---------------------------------------------------------------------------
-- 3.3 Linking Words - Cause / Effect (~12)
-- ---------------------------------------------------------------------------
INSERT INTO phrase_bank (category, subcategory, phrase, band_min, band_max, example_sentence) VALUES
('linking', 'cause_effect', 'Therefore', 5, 8, 'Therefore, governments should invest more in public transport.'),
('linking', 'cause_effect', 'Consequently', 6, 8, 'Consequently, many young people are unable to afford their own homes.'),
('linking', 'cause_effect', 'As a result', 5, 8, 'As a result, air pollution levels in the city have dropped significantly.'),
('linking', 'cause_effect', 'Thus', 6, 8, 'Thus, a balanced approach is needed to address this complex issue.'),
('linking', 'cause_effect', 'Hence', 7, 8, 'Hence, the importance of early childhood education cannot be overstated.'),
('linking', 'cause_effect', 'For this reason', 5, 8, 'For this reason, many schools have introduced coding into the curriculum.'),
('linking', 'cause_effect', 'This leads to', 5, 7, 'This leads to a cycle of poverty that is difficult to break.'),
('linking', 'cause_effect', 'Due to', 5, 8, 'Due to rapid urbanisation, many cities are facing housing shortages.'),
('linking', 'cause_effect', 'Owing to', 7, 8, 'Owing to advancements in medical science, life expectancy has increased dramatically.'),
('linking', 'cause_effect', 'Because of this', 5, 7, 'Because of this, more people are choosing to work from home.'),
('linking', 'cause_effect', 'This means that', 5, 7, 'This means that students need to develop digital literacy skills early on.'),
('linking', 'cause_effect', 'It follows that', 7, 8, 'It follows that any serious attempt to reduce emissions must include industry reform.');

-- ---------------------------------------------------------------------------
-- 3.4 Linking Words - Example (~9)
-- ---------------------------------------------------------------------------
INSERT INTO phrase_bank (category, subcategory, phrase, band_min, band_max, example_sentence) VALUES
('linking', 'example', 'For example', 5, 8, 'For example, Finland''s education system is often cited as a model of success.'),
('linking', 'example', 'For instance', 5, 8, 'For instance, many companies have adopted flexible working hours.'),
('linking', 'example', 'Such as', 5, 8, 'Renewable sources such as solar and wind power are becoming more affordable.'),
('linking', 'example', 'To illustrate', 6, 8, 'To illustrate, consider the impact of plastic waste on marine life.'),
('linking', 'example', 'In particular', 6, 8, 'In particular, young people are most affected by rising house prices.'),
('linking', 'example', 'A case in point', 7, 8, 'A case in point is the rapid development of electric vehicles in Norway.'),
('linking', 'example', 'Specifically', 6, 8, 'Specifically, the study focused on the effects of screen time on children under five.'),
('linking', 'example', 'Namely', 6, 8, 'Two key factors are at play, namely funding and political will.'),
('linking', 'example', 'As evidenced by', 7, 8, 'As evidenced by recent studies, sleep deprivation can severely impair cognitive function.');

-- ---------------------------------------------------------------------------
-- 3.5 Linking Words - Sequence (~10)
-- ---------------------------------------------------------------------------
INSERT INTO phrase_bank (category, subcategory, phrase, band_min, band_max, example_sentence) VALUES
('linking', 'sequence', 'Firstly', 5, 8, 'Firstly, it is important to consider the economic implications.'),
('linking', 'sequence', 'Secondly', 5, 8, 'Secondly, the social impact of this policy should not be underestimated.'),
('linking', 'sequence', 'Finally', 5, 8, 'Finally, the long-term environmental consequences must be addressed.'),
('linking', 'sequence', 'To begin with', 5, 8, 'To begin with, the current system has several fundamental flaws.'),
('linking', 'sequence', 'Subsequently', 7, 8, 'Subsequently, the government introduced stricter regulations on emissions.'),
('linking', 'sequence', 'Following this', 6, 8, 'Following this, a national consultation was held with key stakeholders.'),
('linking', 'sequence', 'Next', 5, 7, 'Next, we must examine the role of education in solving this problem.'),
('linking', 'sequence', 'Lastly', 5, 7, 'Lastly, individuals also have a responsibility to reduce their carbon footprint.'),
('linking', 'sequence', 'In the first place', 6, 8, 'In the first place, the argument rests on a flawed assumption.'),
('linking', 'sequence', 'After that', 5, 7, 'After that, the focus shifted towards preventive healthcare measures.');

-- ---------------------------------------------------------------------------
-- 3.6 Linking Words - Conclusion (~10)
-- ---------------------------------------------------------------------------
INSERT INTO phrase_bank (category, subcategory, phrase, band_min, band_max, example_sentence) VALUES
('linking', 'conclusion', 'In conclusion', 5, 8, 'In conclusion, the benefits of renewable energy clearly outweigh the costs.'),
('linking', 'conclusion', 'To conclude', 5, 8, 'To conclude, a multi-faceted approach is needed to tackle this issue.'),
('linking', 'conclusion', 'To sum up', 5, 7, 'To sum up, education plays a vital role in reducing inequality.'),
('linking', 'conclusion', 'All in all', 5, 7, 'All in all, the advantages of this policy far exceed its disadvantages.'),
('linking', 'conclusion', 'Taking everything into account', 7, 8, 'Taking everything into account, it is clear that reform is long overdue.'),
('linking', 'conclusion', 'On balance', 7, 8, 'On balance, the evidence suggests that the policy has been a success.'),
('linking', 'conclusion', 'In summary', 5, 8, 'In summary, both individuals and governments must take action.'),
('linking', 'conclusion', 'Overall', 5, 8, 'Overall, technology has had a largely positive impact on education.'),
('linking', 'conclusion', 'Ultimately', 6, 8, 'Ultimately, the decision lies with policymakers who must weigh up competing priorities.'),
('linking', 'conclusion', 'All things considered', 6, 8, 'All things considered, the argument for investment in public health is compelling.');

-- ---------------------------------------------------------------------------
-- 3.7 Essay Openers (~25)
-- ---------------------------------------------------------------------------
-- Opinion essay openers (band 5-6)
INSERT INTO phrase_bank (category, subcategory, phrase, band_min, band_max, essay_type, example_sentence) VALUES
('opener', 'opinion', 'I believe that...', 5, 6, 'opinion', 'I believe that governments should spend more money on education than on military.'),
('opener', 'opinion', 'In my opinion,...', 5, 6, 'opinion', 'In my opinion, children should learn a second language from a young age.'),
('opener', 'opinion', 'I think that...', 5, 6, 'opinion', 'I think that social media has more disadvantages than advantages for teenagers.');

-- Opinion essay openers (band 7-8)
INSERT INTO phrase_bank (category, subcategory, phrase, band_min, band_max, essay_type, example_sentence) VALUES
('opener', 'opinion', 'I am firmly convinced that...', 7, 8, 'opinion', 'I am firmly convinced that investment in renewable energy is the key to a sustainable future.'),
('opener', 'opinion', 'From my perspective, there is little doubt that...', 7, 8, 'opinion', 'From my perspective, there is little doubt that universal healthcare should be a fundamental right.'),
('opener', 'opinion', 'It is my contention that...', 7, 8, 'opinion', 'It is my contention that traditional teaching methods are no longer sufficient in the digital age.'),
('opener', 'opinion', 'I would argue that...', 7, 8, 'opinion', 'I would argue that the benefits of globalisation have not been evenly distributed.');

-- Discussion essay openers
INSERT INTO phrase_bank (category, subcategory, phrase, band_min, band_max, essay_type, example_sentence) VALUES
('opener', 'discussion', 'This is a contentious issue that has sparked considerable debate.', 6, 8, 'discussion', NULL),
('opener', 'discussion', 'There are compelling arguments on both sides of this debate.', 6, 8, 'discussion', NULL),
('opener', 'discussion', 'This topic has been the subject of much discussion in recent years.', 5, 7, 'discussion', NULL),
('opener', 'discussion', 'People hold widely differing views on whether...', 6, 8, 'discussion', 'People hold widely differing views on whether governments should regulate social media platforms.'),
('opener', 'discussion', 'The question of whether...remains a matter of ongoing debate.', 7, 8, 'discussion', 'The question of whether university education should be free remains a matter of ongoing debate.'),
('opener', 'discussion', 'While some people maintain that..., others contend that...', 6, 8, 'discussion', 'While some people maintain that zoos protect endangered species, others contend that they are inherently cruel.');

-- Problem-solution essay openers
INSERT INTO phrase_bank (category, subcategory, phrase, band_min, band_max, essay_type, example_sentence) VALUES
('opener', 'problem_solution', 'One of the most pressing issues facing society today is...', 6, 8, 'problem_solution', 'One of the most pressing issues facing society today is the growing mental health crisis among young people.'),
('opener', 'problem_solution', '...has become an increasingly serious concern in many parts of the world.', 6, 8, 'problem_solution', 'Air pollution has become an increasingly serious concern in many parts of the world.'),
('opener', 'problem_solution', 'The issue of...demands urgent attention from both governments and individuals.', 7, 8, 'problem_solution', 'The issue of youth unemployment demands urgent attention from both governments and individuals.'),
('opener', 'problem_solution', '...is a growing problem that requires immediate action.', 5, 7, 'problem_solution', 'Childhood obesity is a growing problem that requires immediate action.');

-- Advantages-disadvantages essay openers
INSERT INTO phrase_bank (category, subcategory, phrase, band_min, band_max, essay_type, example_sentence) VALUES
('opener', 'advantages_disadvantages', 'Like most developments, ...brings both benefits and drawbacks.', 6, 8, 'advantages_disadvantages', 'Like most developments, remote working brings both benefits and drawbacks.'),
('opener', 'advantages_disadvantages', 'The rise of...has generated both enthusiasm and concern.', 6, 8, 'advantages_disadvantages', 'The rise of artificial intelligence has generated both enthusiasm and concern.'),
('opener', 'advantages_disadvantages', 'There are clear advantages and disadvantages to...', 5, 7, 'advantages_disadvantages', 'There are clear advantages and disadvantages to living in a large city.'),
('opener', 'advantages_disadvantages', '...offers numerous benefits; however, it is not without its drawbacks.', 6, 8, 'advantages_disadvantages', 'International tourism offers numerous benefits; however, it is not without its drawbacks.'),
('opener', 'advantages_disadvantages', 'While...has undeniable merits, it also presents significant challenges.', 7, 8, 'advantages_disadvantages', 'While online education has undeniable merits, it also presents significant challenges.');

-- ---------------------------------------------------------------------------
-- 3.8 Academic Collocations (~40)
-- ---------------------------------------------------------------------------
INSERT INTO phrase_bank (category, subcategory, phrase, band_min, band_max, example_sentence) VALUES
('collocation', 'verb_phrase', 'play a crucial role', 6, 8, 'Parents play a crucial role in shaping a child''s attitude towards learning.'),
('collocation', 'verb_phrase', 'play a vital role', 6, 8, 'Technology plays a vital role in modern healthcare delivery.'),
('collocation', 'verb_phrase', 'have a profound impact on', 7, 8, 'Social media has had a profound impact on how people form political opinions.'),
('collocation', 'verb_phrase', 'raise awareness of', 6, 8, 'Campaigns can raise awareness of the dangers of excessive screen time.'),
('collocation', 'verb_phrase', 'pose a significant threat to', 7, 8, 'Climate change poses a significant threat to biodiversity worldwide.'),
('collocation', 'verb_phrase', 'take measures to', 6, 8, 'Governments must take measures to protect vulnerable communities.'),
('collocation', 'verb_phrase', 'take steps to', 5, 8, 'Schools should take steps to reduce bullying among students.'),
('collocation', 'verb_phrase', 'bear in mind that', 6, 8, 'It is important to bear in mind that correlation does not imply causation.'),
('collocation', 'verb_phrase', 'draw a distinction between', 7, 8, 'We must draw a distinction between legal immigration and illegal trafficking.'),
('collocation', 'verb_phrase', 'shed light on', 7, 8, 'Recent research has shed light on the link between diet and mental health.'),
('collocation', 'verb_phrase', 'give rise to', 7, 8, 'Rapid urbanisation has given rise to numerous environmental challenges.'),
('collocation', 'noun_phrase', 'a growing body of evidence', 7, 8, 'A growing body of evidence suggests that exercise improves academic performance.'),
('collocation', 'noun_phrase', 'a compelling argument', 7, 8, 'There is a compelling argument for making public transport free.'),
('collocation', 'noun_phrase', 'a contentious issue', 7, 8, 'Immigration policy remains a contentious issue in many Western nations.'),
('collocation', 'verb_phrase', 'exert influence on', 7, 8, 'Multinational corporations exert considerable influence on government policy.'),
('collocation', 'verb_phrase', 'reach a consensus', 6, 8, 'It is difficult to reach a consensus on how to tackle climate change.'),
('collocation', 'verb_phrase', 'reap the benefits', 6, 8, 'Countries that invest in education will reap the benefits for generations to come.'),
('collocation', 'noun_phrase', 'a wide range of', 5, 8, 'Universities offer a wide range of courses to suit different interests.'),
('collocation', 'noun_phrase', 'the vast majority of', 6, 8, 'The vast majority of scientists agree that human activity is driving climate change.'),
('collocation', 'noun_phrase', 'a key factor in', 6, 8, 'Access to clean water is a key factor in public health.'),
('collocation', 'noun_phrase', 'of paramount importance', 7, 8, 'Ensuring food security is of paramount importance for developing nations.'),
('collocation', 'verb_phrase', 'gain access to', 5, 8, 'Everyone should be able to gain access to quality healthcare.'),
('collocation', 'verb_phrase', 'come to terms with', 6, 8, 'Society must come to terms with the reality of an ageing population.'),
('collocation', 'verb_phrase', 'make a significant contribution to', 7, 8, 'Volunteers make a significant contribution to community development.'),
('collocation', 'verb_phrase', 'have far-reaching consequences', 7, 8, 'Deforestation has far-reaching consequences for global weather patterns.'),
('collocation', 'verb_phrase', 'lend support to', 7, 8, 'These findings lend support to the theory that early intervention is effective.'),
('collocation', 'verb_phrase', 'run the risk of', 6, 8, 'Students who skip classes run the risk of falling behind their peers.'),
('collocation', 'verb_phrase', 'stand to benefit', 6, 8, 'Developing countries stand to benefit the most from fair trade agreements.'),
('collocation', 'verb_phrase', 'bridge the gap between', 7, 8, 'Education can bridge the gap between rich and poor communities.'),
('collocation', 'verb_phrase', 'foster development', 6, 8, 'Governments should foster the development of green technologies.'),
('collocation', 'verb_phrase', 'nurture development', 7, 8, 'A supportive family environment helps to nurture children''s emotional development.'),
('collocation', 'verb_phrase', 'undergo a transformation', 7, 8, 'The education sector has undergone a dramatic transformation due to technology.'),
('collocation', 'verb_phrase', 'pave the way for', 6, 8, 'This legislation could pave the way for further social reforms.'),
('collocation', 'verb_phrase', 'turn a blind eye to', 6, 8, 'We cannot afford to turn a blind eye to environmental destruction.'),
('collocation', 'prepositional', 'in the foreseeable future', 6, 8, 'Fossil fuels are unlikely to be replaced entirely in the foreseeable future.'),
('collocation', 'prepositional', 'at the expense of', 6, 8, 'Economic growth should not come at the expense of environmental protection.'),
('collocation', 'prepositional', 'with regard to', 6, 8, 'There are several concerns with regard to data privacy.'),
('collocation', 'prepositional', 'in light of', 7, 8, 'In light of recent events, many governments have tightened security measures.'),
('collocation', 'prepositional', 'on the grounds that', 7, 8, 'Some oppose the death penalty on the grounds that it is inhumane.'),
('collocation', 'prepositional', 'by virtue of', 7, 8, 'Some individuals succeed by virtue of their determination rather than talent.'),
('collocation', 'prepositional', 'in the wake of', 7, 8, 'In the wake of the pandemic, remote working has become the norm.'),
('collocation', 'prepositional', 'along these lines', 6, 8, 'Along these lines, more research is needed to confirm the initial findings.'),
('collocation', 'prepositional', 'in this regard', 6, 8, 'The government has made progress in this regard, but challenges persist.');

-- ---------------------------------------------------------------------------
-- 3.9 Paraphrases for Common IELTS Words (~30)
-- ---------------------------------------------------------------------------
INSERT INTO phrase_bank (category, subcategory, phrase, band_min, band_max, example_sentence) VALUES
-- Increase synonyms
('paraphrase', 'increase', 'rise / grow / surge / escalate / climb', 5, 8, 'The number of online learners has surged in recent years.'),
('paraphrase', 'increase', 'expand / multiply / soar / skyrocket', 6, 8, 'Housing prices have skyrocketed in many capital cities.'),
('paraphrase', 'increase', 'proliferate / burgeon / intensify', 7, 8, 'Social media platforms have proliferated over the past decade.'),
-- Decrease synonyms
('paraphrase', 'decrease', 'decline / fall / drop / diminish / shrink', 5, 8, 'Biodiversity has declined sharply in tropical regions.'),
('paraphrase', 'decrease', 'dwindle / plummet / deteriorate', 7, 8, 'Fish stocks have dwindled to dangerously low levels.'),
-- Important synonyms
('paraphrase', 'important', 'crucial / vital / essential / significant', 5, 8, 'Access to clean water is essential for public health.'),
('paraphrase', 'important', 'paramount / indispensable / pivotal / imperative', 7, 8, 'Community engagement is pivotal to the success of any urban renewal project.'),
-- Problem synonyms
('paraphrase', 'problem', 'issue / challenge / difficulty / obstacle', 5, 8, 'Unemployment remains a major challenge in many developing countries.'),
('paraphrase', 'problem', 'dilemma / predicament / setback / impediment', 7, 8, 'The lack of infrastructure is a significant impediment to economic growth.'),
-- Advantage synonyms
('paraphrase', 'advantage', 'benefit / merit / strength / positive aspect', 5, 8, 'One key benefit of exercise is improved mental well-being.'),
('paraphrase', 'advantage', 'asset / boon / virtue / upside', 6, 8, 'Cultural diversity is a tremendous asset to any society.'),
-- Disadvantage synonyms
('paraphrase', 'disadvantage', 'drawback / limitation / downside / shortcoming', 5, 8, 'A major drawback of city living is the high cost of housing.'),
('paraphrase', 'disadvantage', 'pitfall / liability / weakness / deficiency', 7, 8, 'Over-reliance on technology is a potential pitfall of modern education.'),
-- Think/believe synonyms
('paraphrase', 'think', 'believe / consider / maintain / assert / hold the view that', 5, 8, 'Many experts maintain that early intervention is the most effective approach.'),
('paraphrase', 'think', 'contend / posit / subscribe to the view that', 7, 8, 'I contend that education reform is the most pressing priority.'),
-- Solve synonyms
('paraphrase', 'solve', 'address / tackle / deal with / resolve / overcome', 5, 8, 'Governments must tackle the issue of food waste at every level.'),
('paraphrase', 'solve', 'mitigate / alleviate / remedy / rectify', 7, 8, 'Targeted subsidies could alleviate the burden on low-income families.'),
-- Cause synonyms
('paraphrase', 'cause', 'lead to / result in / bring about / trigger', 5, 8, 'Poor diet can lead to a range of chronic health conditions.'),
('paraphrase', 'cause', 'precipitate / engender / give rise to / stem from', 7, 8, 'Economic inequality can engender social unrest and political instability.'),
-- Many synonyms
('paraphrase', 'many', 'numerous / a great number of / a significant proportion of', 5, 8, 'Numerous studies have confirmed the link between poverty and poor health.'),
('paraphrase', 'many', 'a multitude of / a plethora of / countless', 7, 8, 'A multitude of factors contribute to the decline in reading among young people.'),
-- Show/demonstrate synonyms
('paraphrase', 'show', 'demonstrate / reveal / indicate / illustrate', 5, 8, 'Research demonstrates that bilingual children have enhanced cognitive abilities.'),
('paraphrase', 'show', 'highlight / underscore / exemplify / substantiate', 7, 8, 'These statistics underscore the urgent need for reform.'),
-- Affect/influence synonyms
('paraphrase', 'affect', 'influence / have an impact on / shape / alter', 5, 8, 'Parenting styles significantly influence a child''s academic performance.'),
('paraphrase', 'affect', 'impinge on / bear upon / mould / determine', 7, 8, 'Cultural norms impinge on how individuals perceive success.'),
-- People synonyms
('paraphrase', 'people', 'individuals / citizens / the population / members of society', 5, 8, 'Individuals have a responsibility to reduce their environmental impact.'),
('paraphrase', 'people', 'the populace / the general public / the wider community / stakeholders', 7, 8, 'The wider community stands to benefit from improved public transport.');

-- ---------------------------------------------------------------------------
-- 3.10 Cliche Phrases to Avoid (~15)
-- ---------------------------------------------------------------------------
INSERT INTO phrase_bank (category, subcategory, phrase, band_min, band_max, is_cliche, example_sentence) VALUES
('cliche', 'overused', 'In this day and age', 5, 6, true, 'Avoid: "In this day and age, technology is everywhere." Better: "In the modern era, technology pervades every aspect of life."'),
('cliche', 'overused', 'Since the dawn of time', 5, 5, true, 'Avoid: "Since the dawn of time, humans have..." This is vague and adds nothing to your argument.'),
('cliche', 'overused', 'The pros and cons', 5, 6, true, 'Avoid: "There are many pros and cons." Better: "There are compelling arguments for and against this approach."'),
('cliche', 'overused', 'Last but not least', 5, 6, true, 'Avoid: "Last but not least..." Better: "Finally, and perhaps most importantly,..."'),
('cliche', 'overused', 'Each coin has two sides', 5, 5, true, 'Avoid: "Each coin has two sides." Better: "This issue can be viewed from multiple perspectives."'),
('cliche', 'overused', 'It goes without saying', 5, 6, true, 'Avoid: "It goes without saying that..." If it goes without saying, there is no need to say it.'),
('cliche', 'overused', 'Nowadays...is a hot topic', 5, 6, true, 'Avoid: "Nowadays, pollution is a hot topic." Better: "Environmental pollution has become a matter of growing concern."'),
('cliche', 'overused', 'With the development of society', 5, 5, true, 'Avoid: "With the development of society..." Better: "As societies have evolved,..." or give a specific time frame.'),
('cliche', 'overused', 'Everything has two sides', 5, 5, true, 'Avoid: "Everything has two sides." Better: "There are both advantages and disadvantages to this approach."'),
('cliche', 'overused', 'A double-edged sword', 5, 6, true, 'Avoid: "Technology is a double-edged sword." Better: "While technology offers numerous benefits, it also introduces new risks."'),
('cliche', 'overused', 'As we all know', 5, 5, true, 'Avoid: "As we all know..." This is presumptuous and adds no substance.'),
('cliche', 'overused', 'It is universally acknowledged', 5, 6, true, 'Avoid: "It is universally acknowledged that..." Better: "It is widely recognised that..." or cite evidence.'),
('cliche', 'overused', 'In recent years...has become increasingly popular', 5, 6, true, 'Avoid this as an opening line. Better: State a specific fact or statistic to open your essay.'),
('cliche', 'overused', 'My humble opinion', 5, 5, true, 'Avoid: "In my humble opinion..." Better: Simply state your view with confidence.'),
('cliche', 'overused', 'Actions speak louder than words', 5, 6, true, 'Avoid proverbs and cliches in academic writing. Use specific evidence instead.');

-- ---------------------------------------------------------------------------
-- 3.11 Useful Sentence Structures (~30)
-- ---------------------------------------------------------------------------

-- Concession structures
INSERT INTO phrase_bank (category, subcategory, phrase, band_min, band_max, example_sentence) VALUES
('structure', 'concession', 'While it is true that..., it must also be considered that...', 6, 8, 'While it is true that cars provide convenience, it must also be considered that they contribute significantly to pollution.'),
('structure', 'concession', 'Admittedly, ...; however, ...', 6, 8, 'Admittedly, fast food is convenient; however, its long-term health effects are alarming.'),
('structure', 'concession', 'Granted, ..., but this does not negate the fact that...', 7, 8, 'Granted, renewable energy can be expensive to install, but this does not negate the fact that it pays for itself over time.'),
('structure', 'concession', 'It must be acknowledged that...', 6, 8, 'It must be acknowledged that not all students learn at the same pace.'),
('structure', 'concession', 'I concede that...; nonetheless, ...', 7, 8, 'I concede that there are valid economic arguments against this policy; nonetheless, the social benefits are considerable.');

-- Emphasis structures
INSERT INTO phrase_bank (category, subcategory, phrase, band_min, band_max, example_sentence) VALUES
('structure', 'emphasis', 'It is worth noting that...', 6, 8, 'It is worth noting that the study was conducted over a ten-year period.'),
('structure', 'emphasis', 'It should be emphasised that...', 6, 8, 'It should be emphasised that these results apply only to urban environments.'),
('structure', 'emphasis', 'What stands out is...', 6, 8, 'What stands out is the sheer scale of the problem in developing nations.'),
('structure', 'emphasis', 'Significantly, ...', 7, 8, 'Significantly, the gap between rich and poor has widened rather than narrowed.'),
('structure', 'emphasis', 'Of particular note is...', 7, 8, 'Of particular note is the dramatic increase in mental health referrals among teenagers.'),
('structure', 'emphasis', 'What is particularly striking is...', 7, 8, 'What is particularly striking is how quickly attitudes have shifted on this issue.');

-- Comparison structures
INSERT INTO phrase_bank (category, subcategory, phrase, band_min, band_max, example_sentence) VALUES
('structure', 'comparison', 'Similarly, ...', 5, 8, 'Similarly, education systems in other countries face comparable challenges.'),
('structure', 'comparison', 'In the same way, ...', 6, 8, 'In the same way, excessive use of antibiotics can lead to drug-resistant bacteria.'),
('structure', 'comparison', 'Likewise, ...', 6, 8, 'Likewise, other forms of renewable energy deserve increased investment.'),
('structure', 'comparison', 'By the same token, ...', 7, 8, 'By the same token, we cannot expect companies to self-regulate without oversight.'),
('structure', 'comparison', 'Just as..., so too...', 7, 8, 'Just as physical health requires regular exercise, so too does mental health benefit from consistent self-care.');

-- Hedging structures
INSERT INTO phrase_bank (category, subcategory, phrase, band_min, band_max, example_sentence) VALUES
('structure', 'hedging', 'It could be argued that...', 6, 8, 'It could be argued that stricter laws alone will not deter criminals.'),
('structure', 'hedging', 'It seems that...', 5, 7, 'It seems that there is no simple solution to the housing crisis.'),
('structure', 'hedging', 'It appears that...', 5, 7, 'It appears that public opinion has shifted in favour of renewable energy.'),
('structure', 'hedging', 'This suggests that...', 6, 8, 'This suggests that early childhood education has lasting benefits.'),
('structure', 'hedging', 'There is reason to believe that...', 6, 8, 'There is reason to believe that automation will displace millions of workers.'),
('structure', 'hedging', 'To some extent, ...', 6, 8, 'To some extent, globalisation has benefited developing economies.'),
('structure', 'hedging', 'Arguably, ...', 7, 8, 'Arguably, the most significant challenge of our time is climate change.'),
('structure', 'hedging', 'It is likely that...', 5, 8, 'It is likely that demand for skilled workers will continue to grow.'),
('structure', 'hedging', 'It is plausible that...', 7, 8, 'It is plausible that advances in AI will fundamentally reshape the labour market.');

-- Generalisation structures
INSERT INTO phrase_bank (category, subcategory, phrase, band_min, band_max, example_sentence) VALUES
('structure', 'generalisation', 'In general, ...', 5, 8, 'In general, people are living longer and healthier lives than ever before.'),
('structure', 'generalisation', 'On the whole, ...', 6, 8, 'On the whole, the evidence supports the effectiveness of this approach.'),
('structure', 'generalisation', 'By and large, ...', 6, 8, 'By and large, urbanisation has improved living standards in many countries.'),
('structure', 'generalisation', 'For the most part, ...', 6, 8, 'For the most part, students benefit from a balanced curriculum.'),
('structure', 'generalisation', 'Broadly speaking, ...', 6, 8, 'Broadly speaking, access to technology correlates with economic development.'),
('structure', 'generalisation', 'As a general rule, ...', 5, 8, 'As a general rule, prevention is more cost-effective than cure.');


-- =============================================================================
-- PART 4: ESSAY PROMPTS (32 prompts)
-- =============================================================================

-- ---------------------------------------------------------------------------
-- 4.1 Opinion Essays (8 prompts)
-- ---------------------------------------------------------------------------
INSERT INTO prompts (task_type, title, body, difficulty, tags) VALUES
(2, 'Technology and Social Interaction',
 'Some people believe that modern technology has made people more sociable, while others think it has made them less sociable. To what extent do you agree or disagree that technology has made people less sociable?',
 6, ARRAY['technology', 'opinion']),

(2, 'University Education for All',
 'Some people believe that all young people should be required to stay in education until they are at least 18 years old. To what extent do you agree or disagree?',
 6, ARRAY['education', 'opinion']),

(2, 'Government and Public Health',
 'Some people think that governments should make laws about people''s nutrition and food choices, while others believe individuals should be free to choose what they eat. To what extent do you agree or disagree that governments should regulate people''s diets?',
 7, ARRAY['health', 'government', 'opinion']),

(2, 'Individual vs Government Responsibility for Environment',
 'Some people say that the main environmental problem of our time is the loss of particular species of plants and animals. Others say that there are more important environmental problems. Discuss both views and give your own opinion.',
 7, ARRAY['environment', 'opinion']),

(2, 'Imprisonment vs Rehabilitation',
 'Some people think that the best way to reduce crime is to give longer prison sentences. Others, however, believe there are better alternative ways to reduce crime. Discuss both views and give your opinion.',
 6, ARRAY['crime', 'opinion']),

(2, 'Cultural Impact of Globalisation',
 'Some people think that the increasing business and cultural contact between countries is a positive development, while others think that many countries will lose their national identities as a result. To what extent do you agree or disagree?',
 7, ARRAY['globalisation', 'culture', 'opinion']),

(2, 'Work-Life Balance Legislation',
 'In some countries, it is illegal for employers to contact employees outside of working hours. Do you think this is a positive or negative development?',
 6, ARRAY['work_life_balance', 'opinion']),

(2, 'Government Spending Priorities',
 'Some people believe that governments should spend money on measures to save languages with few speakers from dying out completely. Others think this is a waste of financial resources. To what extent do you agree or disagree?',
 8, ARRAY['government', 'culture', 'opinion']);

-- ---------------------------------------------------------------------------
-- 4.2 Discussion Essays (8 prompts)
-- ---------------------------------------------------------------------------
INSERT INTO prompts (task_type, title, body, difficulty, tags) VALUES
(2, 'Children and Competitive Sports',
 'Some people think that it is good for children to take part in competitive sports, while others believe that competition can be harmful to children. Discuss both views and give your own opinion.',
 5, ARRAY['education', 'children', 'discussion']),

(2, 'Working from Home',
 'Some people think that working from home is beneficial for both employees and employers, while others disagree. Discuss both views and give your own opinion.',
 5, ARRAY['work', 'technology', 'discussion']),

(2, 'Space Exploration Funding',
 'Some people think that space exploration is a waste of resources, while others think it is essential for the future of humanity. Discuss both views and give your own opinion.',
 7, ARRAY['science', 'government', 'discussion']),

(2, 'Age and Leadership',
 'Some people believe that only experienced older people should lead a country, while others think that young people are also capable of being effective leaders. Discuss both views and give your own opinion.',
 6, ARRAY['society', 'leadership', 'discussion']),

(2, 'Traditional vs Modern Medicine',
 'Some people believe that traditional medicine is more effective than modern medicine, while others disagree. Discuss both views and give your own opinion.',
 6, ARRAY['health', 'culture', 'discussion']),

(2, 'Animals in Scientific Research',
 'Some people argue that experimenting on animals is necessary for the advancement of medical science, while others believe it is unethical and should be banned. Discuss both views and give your own opinion.',
 7, ARRAY['science', 'ethics', 'discussion']),

(2, 'Tourism and Local Communities',
 'Some people think that international tourism is a major source of income and development for a country, while others feel that it can cause damage to local communities and the environment. Discuss both views and give your own opinion.',
 6, ARRAY['tourism', 'environment', 'discussion']),

(2, 'Single-Sex vs Co-educational Schools',
 'Some people think that single-sex schools are better for children''s education, while others believe that co-educational schools are more effective. Discuss both views and give your own opinion.',
 6, ARRAY['education', 'discussion']);

-- ---------------------------------------------------------------------------
-- 4.3 Problem-Solution Essays (6 prompts)
-- ---------------------------------------------------------------------------
INSERT INTO prompts (task_type, title, body, difficulty, tags) VALUES
(2, 'Youth Unemployment',
 'In many countries, young people are finding it increasingly difficult to find employment. What problems does youth unemployment cause for individuals and society, and what measures could be taken to reduce it?',
 6, ARRAY['employment', 'society', 'problem_solution']),

(2, 'Urban Traffic Congestion',
 'Traffic congestion is an increasing problem in many large cities. What are the causes of this problem and what solutions can you suggest?',
 5, ARRAY['transport', 'urban', 'problem_solution']),

(2, 'Childhood Obesity',
 'In some countries, the number of children who are overweight is increasing. What do you think are the causes of this problem and what measures could be taken to solve it?',
 5, ARRAY['health', 'children', 'problem_solution']),

(2, 'Decline of Local Languages',
 'Many minority languages around the world are dying out. What are the causes of this? What are the effects on the communities that speak those languages, and what could be done to prevent their loss?',
 7, ARRAY['language', 'culture', 'problem_solution']),

(2, 'Mental Health in the Workplace',
 'Stress-related illnesses are becoming increasingly common in the workplace. What are the main causes of workplace stress, and what solutions would you recommend?',
 6, ARRAY['health', 'work', 'problem_solution']),

(2, 'Plastic Pollution',
 'Plastic pollution has become one of the most serious environmental issues of our time. What problems does plastic pollution cause, and what measures can governments and individuals take to address this problem?',
 6, ARRAY['environment', 'problem_solution']);

-- ---------------------------------------------------------------------------
-- 4.4 Advantages-Disadvantages Essays (5 prompts)
-- ---------------------------------------------------------------------------
INSERT INTO prompts (task_type, title, body, difficulty, tags) VALUES
(2, 'Living Abroad',
 'More and more people are choosing to live and work in a different country. What are the advantages and disadvantages of this trend?',
 5, ARRAY['globalisation', 'lifestyle', 'advantages_disadvantages']),

(2, 'Online Education',
 'Online education has become increasingly popular in recent years. What are the advantages and disadvantages of studying online compared to attending a traditional school or university?',
 5, ARRAY['education', 'technology', 'advantages_disadvantages']),

(2, 'Public Transport vs Private Cars',
 'In many cities, governments are encouraging people to use public transport instead of private cars. What are the advantages and disadvantages of using public transport?',
 5, ARRAY['transport', 'urban', 'advantages_disadvantages']),

(2, 'Social Media and Young People',
 'Many young people spend a large amount of their free time on social media. What are the advantages and disadvantages of this?',
 5, ARRAY['technology', 'society', 'advantages_disadvantages']),

(2, 'Gap Year Before University',
 'Some students take a gap year between finishing school and starting university. What are the advantages and disadvantages of taking a gap year?',
 6, ARRAY['education', 'lifestyle', 'advantages_disadvantages']);

-- ---------------------------------------------------------------------------
-- 4.5 Two-Part Question Essays (5 prompts)
-- ---------------------------------------------------------------------------
INSERT INTO prompts (task_type, title, body, difficulty, tags) VALUES
(2, 'Volunteering and Community',
 'Some people choose to do volunteer work in their local communities. Why do people volunteer? What benefits does volunteering bring, both to the volunteers themselves and to the wider community?',
 7, ARRAY['society', 'community', 'two_part']),

(2, 'Preserving Historical Buildings',
 'Many old buildings are protected by law because they are part of a nation''s history. However, some people think old buildings should be knocked down to make way for new ones. How important is it to maintain old buildings? Should history stand in the way of progress?',
 8, ARRAY['culture', 'urban', 'two_part']),

(2, 'Happiness and Wealth',
 'Some people believe that money is the most important factor for achieving happiness, while others believe happiness comes from other sources. What do you think makes people happy? Is it possible to be happy without much money?',
 7, ARRAY['society', 'philosophy', 'two_part']),

(2, 'Reading Habits in the Digital Age',
 'Many people no longer read newspapers or books, preferring to get their information from digital sources. Why has this change occurred? Is this a positive or negative development?',
 7, ARRAY['technology', 'media', 'two_part']),

(2, 'Migration from Rural to Urban Areas',
 'In many countries, people are moving from rural areas to cities in large numbers. Why is this happening? What problems can this cause?',
 7, ARRAY['society', 'urban', 'two_part']);


-- =============================================================================
-- SETUP COMPLETE
-- =============================================================================
-- Tables: profiles, prompts, submissions, ai_reviews, phrase_bank, user_limits
-- Seed data: 200+ phrases, 32 essay prompts
-- RLS policies enabled on all tables
-- Trigger: auto-create profile on user signup
-- =============================================================================
