-- 도쿄여행: 일본어 공부 기록(jp) 저장 허용 (2026-12-01)
drop policy if exists tokyo_add on public.tokyo_docs;
create policy tokyo_add on public.tokyo_docs for insert to anon, authenticated
  with check (col in ('ledger','ledgerMeta','shop','todo','memo','jp'));
drop policy if exists tokyo_edit on public.tokyo_docs;
create policy tokyo_edit on public.tokyo_docs for update to anon, authenticated
  using (true) with check (col in ('ledger','ledgerMeta','shop','todo','memo','jp'));
