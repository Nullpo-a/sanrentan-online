-- サンレンタン ONLINE 初期データベース
-- 注意：このSQLは開発用の土台です。公開前に必ず認証・RLS・RPCを完成させてください。

create extension if not exists pgcrypto;

create table if not exists public.rooms (
  id uuid primary key default gen_random_uuid(),
  room_code text unique not null,
  password_hash text not null,
  status text not null default 'waiting',
  current_round integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.players (
  id uuid primary key default gen_random_uuid(),
  room_id uuid not null references public.rooms(id) on delete cascade,
  nickname text not null,
  total_score integer not null default 0,
  is_host boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.rounds (
  id uuid primary key default gen_random_uuid(),
  room_id uuid not null references public.rooms(id) on delete cascade,
  round_number integer not null,
  question text not null,
  category text not null,
  choices jsonb not null,
  host_player_id uuid not null references public.players(id),
  correct_ranking jsonb,
  status text not null default 'answering',
  created_at timestamptz not null default now(),
  unique(room_id, round_number)
);

create table if not exists public.answers (
  id uuid primary key default gen_random_uuid(),
  round_id uuid not null references public.rounds(id) on delete cascade,
  player_id uuid not null references public.players(id) on delete cascade,
  predicted_ranking jsonb,
  score integer not null default 0,
  submitted_at timestamptz,
  unique(round_id, player_id)
);

alter table public.rooms enable row level security;
alter table public.players enable row level security;
alter table public.rounds enable row level security;
alter table public.answers enable row level security;

-- まだ公開用ポリシーは設定していません。
-- ブラウザから直接全件読み書きできるポリシーは作らないでください。
-- 次の開発段階で、合言葉照合と参加者トークンを使うRPCを追加します。
