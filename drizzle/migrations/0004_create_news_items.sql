create table if not exists public.news_items (
  id uuid primary key default gen_random_uuid(),
  url text not null unique,
  title text not null check (char_length(title) <= 500),
  source text not null,
  snippet text not null default '' check (char_length(snippet) <= 150),
  published_at timestamptz not null,
  feed_key text not null,
  categories text[] not null default '{}',
  regions text[] not null default '{}',
  fetched_at timestamptz not null default now()
);
grant all on public.news_items to service_role;
alter table public.news_items enable row level security;
create index if not exists news_items_published_idx on public.news_items (published_at desc);
comment on table public.news_items is 'Publisher RSS headlines only (headline, source, date, link, <=150-char snippet). Written and read by edge functions with the service role; no client access. Rows older than 30 days are deleted daily.';