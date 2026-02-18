-- Profiles
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  display_name text,
  target_band smallint not null default 6 check (target_band between 5 and 8),
  streak_days int not null default 0,
  last_active_date date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.profiles enable row level security;
create policy "Users read own profile" on profiles for select using (auth.uid() = id);
create policy "Users update own profile" on profiles for update using (auth.uid() = id);

-- Prompts (essay topics)
create table public.prompts (
  id uuid primary key default gen_random_uuid(),
  task_type smallint not null check (task_type in (1, 2)),
  title text not null,
  body text not null,
  difficulty smallint not null check (difficulty between 5 and 8),
  tags text[] default '{}',
  created_at timestamptz not null default now()
);
alter table public.prompts enable row level security;
create policy "Anyone can read prompts" on prompts for select using (true);

-- Submissions
create table public.submissions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles(id) on delete cascade,
  prompt_id uuid references prompts(id),
  essay_text text not null,
  word_count int not null,
  mode text not null check (mode in ('practice', 'exam', 'section')),
  section_type text check (section_type in ('intro', 'body', 'conclusion')),
  target_band smallint not null,
  time_spent_seconds int,
  submitted_at timestamptz not null default now()
);
alter table public.submissions enable row level security;
create policy "Users read own submissions" on submissions for select using (auth.uid() = user_id);
create policy "Users insert own submissions" on submissions for insert with check (auth.uid() = user_id);

-- AI Reviews
create table public.ai_reviews (
  id uuid primary key default gen_random_uuid(),
  submission_id uuid not null references submissions(id) on delete cascade,
  user_id uuid not null references profiles(id) on delete cascade,
  review_mode text not null check (review_mode in ('economical', 'deep')),
  cache_key text not null,
  rubric_version smallint not null default 1,
  task_response_score numeric(2,1),
  coherence_score numeric(2,1),
  lexical_score numeric(2,1),
  grammar_score numeric(2,1),
  overall_band numeric(2,1),
  review_json jsonb not null,
  local_metrics jsonb,
  tokens_used int,
  created_at timestamptz not null default now()
);
alter table public.ai_reviews enable row level security;
create policy "Users read own reviews" on ai_reviews for select using (auth.uid() = user_id);
create policy "Users insert own reviews" on ai_reviews for insert with check (auth.uid() = user_id);
create unique index idx_reviews_cache_key on ai_reviews(cache_key);

-- Phrase Bank
create table public.phrase_bank (
  id uuid primary key default gen_random_uuid(),
  category text not null,
  subcategory text,
  phrase text not null,
  band_min smallint not null default 5,
  band_max smallint not null default 8,
  essay_type text,
  is_cliche boolean not null default false,
  example_sentence text,
  created_at timestamptz not null default now()
);
alter table public.phrase_bank enable row level security;
create policy "Anyone can read phrases" on phrase_bank for select using (true);

-- User Limits (daily AI call tracking)
create table public.user_limits (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles(id) on delete cascade,
  date date not null default current_date,
  economical_reviews_used smallint not null default 0,
  deep_reviews_used smallint not null default 0,
  constraint uq_user_limits_per_day unique (user_id, date)
);
alter table public.user_limits enable row level security;
create policy "Users read own limits" on user_limits for select using (auth.uid() = user_id);
create policy "Users upsert own limits" on user_limits for insert with check (auth.uid() = user_id);
create policy "Users update own limits" on user_limits for update using (auth.uid() = user_id);

-- Trigger: auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email)
  values (new.id, new.email);
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();
