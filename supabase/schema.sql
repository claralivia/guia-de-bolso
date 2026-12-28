-- Conteúdo privado: uma linha por pessoa, legível apenas por quem é dona dela.
create table if not exists public.chata_content (
  id text primary key,
  owner uuid references auth.users (id) on delete set null,
  data jsonb not null,
  updated_at timestamptz not null default now()
);
alter table public.chata_content enable row level security;
revoke all on public.chata_content from anon, authenticated;
grant select on public.chata_content to authenticated;
create policy "dona le o proprio conteudo" on public.chata_content
  for select to authenticated using (owner = (select auth.uid()));

-- A dona edita apenas o próprio conteúdo.
grant update (data, updated_at) on public.chata_content to authenticated;
create policy "dona edita o proprio conteudo" on public.chata_content
  for update to authenticated using (owner = (select auth.uid())) with check (owner = (select auth.uid()));

-- Vídeos e imagens privados.
insert into storage.buckets (id, name, public) values ('chata-media', 'chata-media', false)
on conflict (id) do nothing;
create policy "dona le as midias" on storage.objects
  for select to authenticated using (
    bucket_id = 'chata-media'
    and exists (select 1 from public.chata_content c where c.owner = (select auth.uid()))
  );
