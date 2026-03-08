-- Grammar topics table — controls what the AI tests in generated grammar tests
create table public.grammar_topics (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  priority text not null check (priority in ('must_have', 'band8_bonus', 'practical')),
  description text not null,
  mc_focus text,          -- what errors/contrasts to exploit in MC distractors
  paraphrase_focus text,  -- what transformation type to use in Section 2
  sort_order int not null default 0,
  enabled boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.grammar_topics enable row level security;
create policy "Anyone can read grammar topics" on grammar_topics for select using (true);
create index grammar_topics_sort_order_idx on grammar_topics(sort_order);
