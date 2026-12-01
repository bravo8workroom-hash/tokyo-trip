-- 도쿄여행 페이지 저장소 (2026-12-01) — Supabase 「우리집 다이어리」 프로젝트(bpwuyrhnntlbjgkqilho) SQL Editor 에서 한 번 Run
-- 표 1개: col(묶음) + id + data(json). 묶음 = ledger · ledgerMeta · shop · todo · memo
-- 로그인 없이 누구나 보고·고치기(사장님 12-01 동의). 가족다이어리 다른 표는 건드리지 않음. 여러 번 Run 해도 안전.

create table if not exists public.tokyo_docs (
  col text not null,
  id text not null,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  primary key (col, id)
);

alter table public.tokyo_docs enable row level security;

drop policy if exists tokyo_read on public.tokyo_docs;
drop policy if exists tokyo_add on public.tokyo_docs;
drop policy if exists tokyo_edit on public.tokyo_docs;
drop policy if exists tokyo_del on public.tokyo_docs;
create policy tokyo_read on public.tokyo_docs for select to anon, authenticated using (true);
create policy tokyo_add  on public.tokyo_docs for insert to anon, authenticated
  with check (col in ('ledger','ledgerMeta','shop','todo','memo','jp'));
create policy tokyo_edit on public.tokyo_docs for update to anon, authenticated
  using (true) with check (col in ('ledger','ledgerMeta','shop','todo','memo','jp'));
create policy tokyo_del  on public.tokyo_docs for delete to anon, authenticated using (true);

grant select, insert, update, delete on public.tokyo_docs to anon, authenticated;

-- 일부 칸만 고치기 (data 에 덮어 합침)
create or replace function public.tokyo_patch(c text, i text, p jsonb)
returns void language sql as $$
  update public.tokyo_docs set data = data || p, updated_at = now() where col = c and id = i;
$$;
grant execute on function public.tokyo_patch(text, text, jsonb) to anon, authenticated;

-- 폰·PC 실시간 같이 보기
do $$ begin
  if not exists (select 1 from pg_publication_tables
                 where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'tokyo_docs') then
    alter publication supabase_realtime add table public.tokyo_docs;
  end if;
end $$;

select 'tokyo_docs 준비 끝' as 결과;
