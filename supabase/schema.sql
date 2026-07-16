create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  full_name text,
  created_at timestamptz not null default now()
);

create table if not exists public.embers (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  title text,
  status text not null default 'draft' check (status in ('draft', 'sealed', 'unlocked', 'reflected')),
  unlock_at timestamptz,
  sealed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.ember_messages (
  id uuid primary key default gen_random_uuid(),
  ember_id uuid not null references public.embers(id) on delete cascade,
  role text not null check (role in ('user', 'assistant')),
  content text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.ember_letters (
  id uuid primary key default gen_random_uuid(),
  ember_id uuid not null unique references public.embers(id) on delete cascade,
  content text not null,
  tone text,
  created_at timestamptz not null default now()
);

create table if not exists public.ember_reflections (
  id uuid primary key default gen_random_uuid(),
  ember_id uuid not null unique references public.embers(id) on delete cascade,
  user_reflection text not null,
  ai_reflection text,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.embers enable row level security;
alter table public.ember_messages enable row level security;
alter table public.ember_letters enable row level security;
alter table public.ember_reflections enable row level security;
