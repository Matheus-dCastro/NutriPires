-- ============================================================================
-- NutriPires — Schema Supabase + RLS (Restrito a um único Gmail)
-- Execute este script no SQL Editor do seu projeto Supabase.
-- ============================================================================

-- 1. Função auxiliar de autorização (SUBSTITUA pelo Gmail oficial da nutricionista)
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
as $$
  select coalesce(
    lower(auth.jwt() ->> 'email') = lower('SEU_EMAIL_AQUI@gmail.com'),
    false
  );
$$;

-- 2. Tabela de perfil e configurações globais do site (registro único id = 1)
create table if not exists public.site_profile (
  id integer primary key default 1 check (id = 1),
  brand_name text not null default 'NutriPires',
  full_name text not null,
  academic_badge text not null,
  headline text not null,
  short_bio text not null,
  about_text text not null,
  university text not null,
  city text not null,
  availability_label text not null,
  current_semester integer not null default 7,
  total_semesters integer not null default 8,
  graduation_forecast text not null default 'Dez/2026',
  avatar_url text,
  cv_url text,
  contact_email text not null,
  whatsapp_url text,
  instagram_url text,
  linkedin_url text,
  lattes_url text,
  ethical_notice text not null,
  sections_config jsonb not null default '{
    "showAbout": true,
    "showServices": true,
    "showAcademic": true,
    "showProjects": true,
    "showArticles": true,
    "showGallery": true,
    "showTestimonials": true,
    "showContact": true
  }'::jsonb,
  updated_at timestamptz not null default now()
);

-- 3. Áreas de interesse / competências
create table if not exists public.interest_areas (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null,
  icon text not null default 'leaf',
  sort_order integer not null default 0,
  is_published boolean not null default true,
  created_at timestamptz not null default now()
);

-- 4. Trajetória acadêmica (graduação, iniciação científica, monitoria, cursos, eventos)
create table if not exists public.academic_items (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('graduacao', 'iniciacao', 'monitoria', 'curso', 'evento')),
  title text not null,
  institution text not null,
  period text not null,
  description text not null,
  highlights text[] not null default '{}',
  sort_order integer not null default 0,
  is_published boolean not null default true,
  created_at timestamptz not null default now()
);

-- 5. Projetos, estágios, pesquisa e materiais educativos
create table if not exists public.portfolio_projects (
  id uuid primary key default gen_random_uuid(),
  category text not null check (category in ('estagio', 'pesquisa', 'extensao', 'material')),
  title text not null,
  subtitle text not null,
  institution text not null,
  period text not null,
  summary text not null,
  details text not null,
  tags text[] not null default '{}',
  cover_url text,
  external_url text,
  featured boolean not null default false,
  sort_order integer not null default 0,
  is_published boolean not null default true,
  created_at timestamptz not null default now()
);

-- 6. Vitrine de Serviços e Colaborações Profissionais
create table if not exists public.service_offerings (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null,
  deliverable text not null,
  cta_label text not null default 'Conversar sobre este trabalho',
  sort_order integer not null default 0,
  is_published boolean not null default true,
  created_at timestamptz not null default now()
);

-- 7. Propostas de Trabalho e Mensagens de Contato (Envio público, leitura apenas Admin)
create table if not exists public.contact_inquiries (
  id uuid primary key default gen_random_uuid(),
  sender_name text not null,
  sender_contact text not null,
  subject text not null,
  message text not null,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

-- 8. Recomendações e Depoimentos (professores, orientadores, supervisores)
create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  author_name text not null,
  author_role text not null,
  institution text not null,
  quote text not null,
  sort_order integer not null default 0,
  is_published boolean not null default true,
  created_at timestamptz not null default now()
);

-- 9. Notas Científicas / Mini-Artigos
create table if not exists public.articles (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null default 'Evidências',
  read_time text not null default '3 min',
  summary text not null,
  content text not null,
  references_text text not null default '',
  published_label text not null default '2026',
  sort_order integer not null default 0,
  is_published boolean not null default true,
  created_at timestamptz not null default now()
);

-- 10. Galeria de Vivências (congressos, oficinas, estágios)
create table if not exists public.gallery_items (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  caption text not null,
  event_label text not null,
  image_url text,
  sort_order integer not null default 0,
  is_published boolean not null default true,
  created_at timestamptz not null default now()
);

-- 8. [OPCIONAL / FUTURO — NÃO INCLUÍDO NO DEPLOY INICIAL]
-- Descomente abaixo apenas no futuro, quando desejar ativar Gestão de Pacientes em produção.
/*
create table if not exists public.patients (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  age integer,
  phone text,
  email text,
  goal text not null,
  weight_kg numeric(5,2),
  height_cm numeric(5,1),
  status text not null default 'ativo' check (status in ('ativo', 'acompanhamento', 'concluido')),
  notes text not null default '',
  next_follow_up text,
  updated_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

alter table public.patients enable row level security;

create policy "Admin only can manage patients"
  on public.patients for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());
*/

-- ============================================================================
-- Row Level Security (RLS)
-- Público lê apenas conteúdo publicado; apenas o Gmail único pode editar tudo.
-- ============================================================================

alter table public.site_profile enable row level security;
alter table public.interest_areas enable row level security;
alter table public.academic_items enable row level security;
alter table public.portfolio_projects enable row level security;
alter table public.service_offerings enable row level security;
alter table public.contact_inquiries enable row level security;
alter table public.testimonials enable row level security;
alter table public.articles enable row level security;
alter table public.gallery_items enable row level security;

-- site_profile
create policy "Public can read site_profile"
  on public.site_profile for select
  using (true);

create policy "Admin can manage site_profile"
  on public.site_profile for all
  using (public.is_admin())
  with check (public.is_admin());

-- interest_areas
create policy "Public can read published interest_areas"
  on public.interest_areas for select
  using (is_published = true or public.is_admin());

create policy "Admin can manage interest_areas"
  on public.interest_areas for all
  using (public.is_admin())
  with check (public.is_admin());

-- academic_items
create policy "Public can read published academic_items"
  on public.academic_items for select
  using (is_published = true or public.is_admin());

create policy "Admin can manage academic_items"
  on public.academic_items for all
  using (public.is_admin())
  with check (public.is_admin());

-- portfolio_projects
create policy "Public can read published portfolio_projects"
  on public.portfolio_projects for select
  using (is_published = true or public.is_admin());

create policy "Admin can manage portfolio_projects"
  on public.portfolio_projects for all
  using (public.is_admin())
  with check (public.is_admin());

-- service_offerings
create policy "Public can read published service_offerings"
  on public.service_offerings for select
  using (is_published = true or public.is_admin());

create policy "Admin can manage service_offerings"
  on public.service_offerings for all
  using (public.is_admin())
  with check (public.is_admin());

-- contact_inquiries (visitantes só inserem; leitura e gestão restritas ao Gmail único)
create policy "Public can submit contact_inquiries"
  on public.contact_inquiries for insert
  with check (true);

create policy "Admin can manage contact_inquiries"
  on public.contact_inquiries for all
  using (public.is_admin())
  with check (public.is_admin());

-- testimonials
create policy "Public can read published testimonials"
  on public.testimonials for select
  using (is_published = true or public.is_admin());

create policy "Admin can manage testimonials"
  on public.testimonials for all
  using (public.is_admin())
  with check (public.is_admin());

-- articles
create policy "Public can read published articles"
  on public.articles for select
  using (is_published = true or public.is_admin());

create policy "Admin can manage articles"
  on public.articles for all
  using (public.is_admin())
  with check (public.is_admin());

-- gallery_items
create policy "Public can read published gallery_items"
  on public.gallery_items for select
  using (is_published = true or public.is_admin());

create policy "Admin can manage gallery_items"
  on public.gallery_items for all
  using (public.is_admin())
  with check (public.is_admin());

-- ============================================================================
-- Supabase Storage — Gestão de Fotos, Capas de Projetos e Materiais (PDFs)
-- Bucket público para leitura; upload/edição/exclusão restritos ao Gmail único.
-- ============================================================================

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'portfolio-media',
  'portfolio-media',
  true,
  5242880, -- 5 MB
  array['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'application/pdf']
)
on conflict (id) do update
set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

create policy "Public can view portfolio media"
  on storage.objects for select
  using (bucket_id = 'portfolio-media');

create policy "Admin can upload portfolio media"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'portfolio-media' and public.is_admin());

create policy "Admin can update portfolio media"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'portfolio-media' and public.is_admin())
  with check (bucket_id = 'portfolio-media' and public.is_admin());

create policy "Admin can delete portfolio media"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'portfolio-media' and public.is_admin());
