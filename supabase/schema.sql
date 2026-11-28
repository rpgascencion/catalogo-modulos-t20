-- ============================================================================
-- Schema Supabase — Catálogo de Módulos Tormenta20 (Reportar Erros + Auth)
-- Cole e execute este script inteiro no SQL Editor do seu projeto Supabase.
-- ============================================================================

-- 1. Tabela de administradores (Mestres que podem mudar status e moderar erros)
create table if not exists public.admin_users (
  email text primary key,
  created_at timestamptz not null default now()
);

alter table public.admin_users enable row level security;

-- Helper seguro para checar se o usuário logado é admin
create or replace function public.is_bug_admin()
returns boolean
language sql
security definer
stable
set search_path = public
as $$
  select exists (
    select 1
    from public.admin_users
    where lower(email) = lower(coalesce(auth.jwt() ->> 'email', ''))
  );
$$;

drop policy if exists "Admins podem ver propria entrada" on public.admin_users;
create policy "Admins podem ver propria entrada"
  on public.admin_users for select
  using (lower(email) = lower(coalesce(auth.jwt() ->> 'email', '')));

-- 2. Tabela principal de erros reportados
create table if not exists public.bug_reports (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  author_name text not null,
  module_id text not null,
  foundry_version text not null default 'v13',
  severity text not null default 'medio' check (severity in ('critico', 'medio', 'visual', 'sugestao')),
  status text not null default 'aberto' check (status in ('aberto', 'em-analise', 'corrigido', 'ignorado')),
  title text not null,
  description text not null,
  images jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists idx_bug_reports_module on public.bug_reports (module_id);
create index if not exists idx_bug_reports_status on public.bug_reports (status);
create index if not exists idx_bug_reports_created on public.bug_reports (created_at desc);

alter table public.bug_reports enable row level security;

drop policy if exists "Leitura publica de erros" on public.bug_reports;
create policy "Leitura publica de erros"
  on public.bug_reports for select
  using (true);

drop policy if exists "Usuario logado pode publicar erro" on public.bug_reports;
create policy "Usuario logado pode publicar erro"
  on public.bug_reports for insert
  with check (auth.uid() = user_id);

drop policy if exists "Admin pode atualizar status de erro" on public.bug_reports;
create policy "Admin pode atualizar status de erro"
  on public.bug_reports for update
  using (public.is_bug_admin())
  with check (public.is_bug_admin());

drop policy if exists "Autor ou admin pode excluir erro" on public.bug_reports;
create policy "Autor ou admin pode excluir erro"
  on public.bug_reports for delete
  using (auth.uid() = user_id or public.is_bug_admin());

-- 3. Tabela de comentários nos erros
create table if not exists public.bug_comments (
  id uuid primary key default gen_random_uuid(),
  bug_id uuid not null references public.bug_reports(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  author_name text not null,
  is_admin boolean not null default false,
  body text not null,
  created_at timestamptz not null default now()
);

create index if not exists idx_bug_comments_bug on public.bug_comments (bug_id, created_at asc);

alter table public.bug_comments enable row level security;

drop policy if exists "Leitura publica de comentarios" on public.bug_comments;
create policy "Leitura publica de comentarios"
  on public.bug_comments for select
  using (true);

drop policy if exists "Usuario logado pode comentar" on public.bug_comments;
create policy "Usuario logado pode comentar"
  on public.bug_comments for insert
  with check (auth.uid() = user_id);

drop policy if exists "Autor ou admin pode excluir comentario" on public.bug_comments;
create policy "Autor ou admin pode excluir comentario"
  on public.bug_comments for delete
  using (auth.uid() = user_id or public.is_bug_admin());

-- 4. Bucket de Storage para prints/imagens dos erros (até 5 MB por imagem)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'bug-images',
  'bug-images',
  true,
  5242880,
  array['image/png', 'image/jpeg', 'image/webp', 'image/gif']
)
on conflict (id) do nothing;

drop policy if exists "Leitura publica de imagens de erros" on storage.objects;
create policy "Leitura publica de imagens de erros"
  on storage.objects for select
  using (bucket_id = 'bug-images');

drop policy if exists "Usuario logado envia imagem de erro" on storage.objects;
create policy "Usuario logado envia imagem de erro"
  on storage.objects for insert
  with check (bucket_id = 'bug-images' and auth.role() = 'authenticated');

drop policy if exists "Dono ou admin exclui imagem de erro" on storage.objects;
create policy "Dono ou admin exclui imagem de erro"
  on storage.objects for delete
  using (bucket_id = 'bug-images' and (auth.uid() = owner or public.is_bug_admin()));

-- 5. Permissões explícitas de tabela/função para as roles anon e authenticated
grant usage on schema public to anon, authenticated;
grant select on public.bug_reports, public.bug_comments to anon, authenticated;
grant insert, update, delete on public.bug_reports, public.bug_comments to authenticated;
grant select on public.admin_users to authenticated;
grant execute on function public.is_bug_admin() to anon, authenticated;

-- 6. Pré-autoriza sua conta de Administrador (Mestre) usando login sem e-mail:
--    O site converte o usuário "rpgascencion" internamente para "rpgascencion.t20user@gmail.com".
--    Assim que você criar a conta "rpgascencion" no site com sua senha pessoal,
--    ela já terá poderes de Mestre (Admin) automaticamente!
insert into public.admin_users (email)
values ('rpgascencion.t20user@gmail.com')
on conflict do nothing;

