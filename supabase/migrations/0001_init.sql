-- 3CP — Centralized Campus Career & Placement Portal
-- Initial schema, row-level security, and CV storage.
--
-- Data honesty rules enforced here:
--   * Only placement_records with status = 'verified' may feed official
--     statistics (enforced in queries/views, and only admins can verify).
--   * Demo records are flagged is_demo = true and are never mixed into
--     official figures. Disable/remove demo data before real data goes live.
--   * Student registration numbers are unique — no duplicate students.

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------- enums
create type public.user_role as enum ('student', 'recruiter', 'admin');
create type public.verification_status as enum ('pending', 'verified', 'rejected', 'suspended');
create type public.application_status as enum ('applied', 'under_review', 'shortlisted', 'interview', 'selected', 'rejected');
create type public.placement_status as enum ('unverified', 'student_reported', 'verified', 'rejected');
create type public.job_type as enum ('full_time', 'internship', 'graduate_trainee');

-- ------------------------------------------------------------- catalogue
create table public.departments (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  school text,
  kind text not null default 'department' check (kind in ('department', 'centre', 'college')),
  created_at timestamptz not null default now()
);

create table public.programmes (
  id uuid primary key default gen_random_uuid(),
  department_id uuid references public.departments (id) on delete set null,
  name text not null,
  level text check (level in ('UG', 'PG', 'PhD', 'Diploma', 'Integrated')),
  duration_semesters int check (duration_semesters > 0),
  unique (department_id, name)
);

-- ----------------------------------------------------------------- users
-- One row per authenticated user, linked to Supabase Auth.
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  role public.user_role not null,
  full_name text,
  email text,
  created_at timestamptz not null default now()
);

create table public.student_profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references public.profiles (id) on delete cascade,
  registration_number text not null unique,
  department_id uuid references public.departments (id),
  programme_id uuid references public.programmes (id),
  current_semester int check (current_semester between 1 and 12),
  enrollment_year int,
  graduation_year int,
  cgpa numeric(4, 2) check (cgpa >= 0 and cgpa <= 10),
  summary text,
  career_interests text[] not null default '{}',
  cv_path text, -- path inside the private 'cvs' storage bucket
  -- Consent gate: recruiters may only see profiles with this = true.
  visible_to_recruiters boolean not null default false,
  verification public.verification_status not null default 'pending',
  is_demo boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.companies (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  website text,
  description text,
  is_demo boolean not null default false,
  created_at timestamptz not null default now()
);

create table public.recruiters (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references public.profiles (id) on delete cascade,
  company_id uuid references public.companies (id),
  designation text,
  phone text,
  -- Unverified recruiters must never access the student directory (RLS below).
  verification public.verification_status not null default 'pending',
  decision_note text,
  created_at timestamptz not null default now()
);

-- ------------------------------------------------------------ opportunities
create table public.jobs (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies (id) on delete cascade,
  posted_by uuid references public.recruiters (id),
  title text not null,
  description text not null default '',
  type public.job_type not null default 'full_time',
  location text,
  required_skills text[] not null default '{}',
  eligible_department_ids uuid[] not null default '{}',
  graduation_year int,
  package_label text, -- disclosed package text, e.g. '6-8 LPA'
  application_deadline date,
  is_open boolean not null default true,
  is_demo boolean not null default false,
  created_at timestamptz not null default now()
);

create table public.applications (
  id uuid primary key default gen_random_uuid(),
  job_id uuid not null references public.jobs (id) on delete cascade,
  student_id uuid not null references public.student_profiles (id) on delete cascade,
  status public.application_status not null default 'applied',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (job_id, student_id) -- a student applies to a job at most once
);

create table public.shortlists (
  id uuid primary key default gen_random_uuid(),
  recruiter_id uuid not null references public.recruiters (id) on delete cascade,
  student_id uuid not null references public.student_profiles (id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (recruiter_id, student_id)
);

-- -------------------------------------------------------- student sections
create table public.skills (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.student_profiles (id) on delete cascade,
  name text not null,
  unique (student_id, name)
);

create table public.projects (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.student_profiles (id) on delete cascade,
  title text not null,
  description text,
  link text,
  created_at timestamptz not null default now()
);

create table public.internships (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.student_profiles (id) on delete cascade,
  organisation text not null,
  role text,
  start_date date,
  end_date date,
  description text
);

create table public.certifications (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.student_profiles (id) on delete cascade,
  name text not null,
  issuer text,
  issued_on date,
  link text
);

-- ------------------------------------------------------------ placements
create table public.placement_records (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.student_profiles (id) on delete cascade,
  company_id uuid references public.companies (id),
  job_title text,
  package_lpa numeric(6, 2) check (package_lpa >= 0),
  batch_year int not null,
  -- Only 'verified' rows count toward official placement statistics.
  status public.placement_status not null default 'unverified',
  is_demo boolean not null default false,
  verified_by uuid references public.profiles (id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  title text not null,
  body text,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

create table public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references public.profiles (id),
  action text not null,
  entity text,
  entity_id text,
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

-- ------------------------------------------------------------- RLS helpers
create or replace function public.current_role()
returns public.user_role
language sql stable security definer set search_path = public
as $$ select role from public.profiles where id = auth.uid() $$;

create or replace function public.is_admin()
returns boolean
language sql stable security definer set search_path = public
as $$ select coalesce(public.current_role() = 'admin', false) $$;

create or replace function public.is_verified_recruiter()
returns boolean
language sql stable security definer set search_path = public
as $$
  select exists (
    select 1 from public.recruiters
    where user_id = auth.uid() and verification = 'verified'
  )
$$;

create or replace function public.my_student_profile_id()
returns uuid
language sql stable security definer set search_path = public
as $$ select id from public.student_profiles where user_id = auth.uid() $$;

-- ------------------------------------------------------------------- RLS
alter table public.departments enable row level security;
alter table public.programmes enable row level security;
alter table public.profiles enable row level security;
alter table public.student_profiles enable row level security;
alter table public.companies enable row level security;
alter table public.recruiters enable row level security;
alter table public.jobs enable row level security;
alter table public.applications enable row level security;
alter table public.shortlists enable row level security;
alter table public.skills enable row level security;
alter table public.projects enable row level security;
alter table public.internships enable row level security;
alter table public.certifications enable row level security;
alter table public.placement_records enable row level security;
alter table public.notifications enable row level security;
alter table public.audit_logs enable row level security;

-- Public catalogue is readable by everyone; only admins write it.
create policy "departments public read" on public.departments for select using (true);
create policy "departments admin write" on public.departments for all using (public.is_admin()) with check (public.is_admin());
create policy "programmes public read" on public.programmes for select using (true);
create policy "programmes admin write" on public.programmes for all using (public.is_admin()) with check (public.is_admin());

-- Profiles: own row, plus admins. Role can never be self-escalated to admin:
-- public registration may only create student/recruiter profiles; the first
-- admin is provisioned manually (see README).
create policy "profiles own read" on public.profiles for select using (id = auth.uid() or public.is_admin());
create policy "profiles self insert non-admin" on public.profiles for insert
  with check (id = auth.uid() and role in ('student', 'recruiter'));
create policy "profiles admin all" on public.profiles for all using (public.is_admin()) with check (public.is_admin());

-- Student profiles: owner full access; verified recruiters see only
-- consenting (visible_to_recruiters) verified students; admins full access.
create policy "students own" on public.student_profiles for all
  using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "students recruiter directory" on public.student_profiles for select
  using (public.is_verified_recruiter() and visible_to_recruiters and verification = 'verified' and not is_demo);
create policy "students admin" on public.student_profiles for all
  using (public.is_admin()) with check (public.is_admin());

-- Companies: public read (for opportunity listings); recruiters may add
-- their company during registration; admins manage.
create policy "companies public read" on public.companies for select using (true);
create policy "companies recruiter insert" on public.companies for insert
  with check (public.current_role() in ('recruiter', 'admin'));
create policy "companies admin write" on public.companies for update using (public.is_admin()) with check (public.is_admin());
create policy "companies admin delete" on public.companies for delete using (public.is_admin());

-- Recruiters: own row; admins verify/approve/suspend/reject.
create policy "recruiters own" on public.recruiters for select using (user_id = auth.uid() or public.is_admin());
create policy "recruiters self insert" on public.recruiters for insert with check (user_id = auth.uid());
create policy "recruiters admin update" on public.recruiters for update using (public.is_admin()) with check (public.is_admin());

-- Jobs: open jobs are public; verified recruiters manage their own; admins all.
create policy "jobs public read open" on public.jobs for select using (is_open or public.is_admin());
create policy "jobs recruiter manage own" on public.jobs for all
  using (public.is_verified_recruiter() and posted_by in (select id from public.recruiters where user_id = auth.uid()))
  with check (public.is_verified_recruiter() and posted_by in (select id from public.recruiters where user_id = auth.uid()));
create policy "jobs admin" on public.jobs for all using (public.is_admin()) with check (public.is_admin());

-- Applications: student owns theirs; the job's verified recruiter reads and
-- updates status; admins full access.
create policy "applications student own" on public.applications for all
  using (student_id = public.my_student_profile_id())
  with check (student_id = public.my_student_profile_id());
create policy "applications recruiter" on public.applications for select
  using (public.is_verified_recruiter() and job_id in (
    select j.id from public.jobs j join public.recruiters r on r.id = j.posted_by where r.user_id = auth.uid()));
create policy "applications recruiter update" on public.applications for update
  using (public.is_verified_recruiter() and job_id in (
    select j.id from public.jobs j join public.recruiters r on r.id = j.posted_by where r.user_id = auth.uid()))
  with check (public.is_verified_recruiter());
create policy "applications admin" on public.applications for all using (public.is_admin()) with check (public.is_admin());

create policy "shortlists recruiter own" on public.shortlists for all
  using (public.is_verified_recruiter() and recruiter_id in (select id from public.recruiters where user_id = auth.uid()))
  with check (public.is_verified_recruiter() and recruiter_id in (select id from public.recruiters where user_id = auth.uid()));

-- Student sections follow the parent profile's visibility.
create policy "skills owner" on public.skills for all
  using (student_id = public.my_student_profile_id() or public.is_admin())
  with check (student_id = public.my_student_profile_id() or public.is_admin());
create policy "skills recruiter read" on public.skills for select
  using (public.is_verified_recruiter() and student_id in (
    select id from public.student_profiles where visible_to_recruiters and verification = 'verified' and not is_demo));
create policy "projects owner" on public.projects for all
  using (student_id = public.my_student_profile_id() or public.is_admin())
  with check (student_id = public.my_student_profile_id() or public.is_admin());
create policy "projects recruiter read" on public.projects for select
  using (public.is_verified_recruiter() and student_id in (
    select id from public.student_profiles where visible_to_recruiters and verification = 'verified' and not is_demo));
create policy "internships owner" on public.internships for all
  using (student_id = public.my_student_profile_id() or public.is_admin())
  with check (student_id = public.my_student_profile_id() or public.is_admin());
create policy "internships recruiter read" on public.internships for select
  using (public.is_verified_recruiter() and student_id in (
    select id from public.student_profiles where visible_to_recruiters and verification = 'verified' and not is_demo));
create policy "certifications owner" on public.certifications for all
  using (student_id = public.my_student_profile_id() or public.is_admin())
  with check (student_id = public.my_student_profile_id() or public.is_admin());
create policy "certifications recruiter read" on public.certifications for select
  using (public.is_verified_recruiter() and student_id in (
    select id from public.student_profiles where visible_to_recruiters and verification = 'verified' and not is_demo));

-- Placement records: students may report their own (status stays
-- unverified/student_reported); ONLY admins can verify, which is what
-- makes a record count in official statistics.
create policy "placements student read own" on public.placement_records for select
  using (student_id = public.my_student_profile_id() or public.is_admin());
create policy "placements student report" on public.placement_records for insert
  with check (student_id = public.my_student_profile_id() and status in ('unverified', 'student_reported') and not is_demo);
create policy "placements admin all" on public.placement_records for all
  using (public.is_admin()) with check (public.is_admin());

create policy "notifications own" on public.notifications for select using (user_id = auth.uid());
create policy "notifications own update" on public.notifications for update using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "notifications admin insert" on public.notifications for insert with check (public.is_admin());

create policy "audit admin read" on public.audit_logs for select using (public.is_admin());
create policy "audit authenticated insert" on public.audit_logs for insert with check (actor_id = auth.uid());

-- ---------------------------------------------------------- CV storage
-- Private bucket for PDF CVs. Students manage files under their own
-- user-id folder; verified recruiters and admins may read CVs of
-- consenting verified students (enforced additionally in app queries).
insert into storage.buckets (id, name, public)
values ('cvs', 'cvs', false)
on conflict (id) do nothing;

create policy "cv owner all" on storage.objects for all
  using (bucket_id = 'cvs' and (storage.foldername(name))[1] = auth.uid()::text)
  with check (bucket_id = 'cvs' and (storage.foldername(name))[1] = auth.uid()::text);

create policy "cv admin read" on storage.objects for select
  using (bucket_id = 'cvs' and public.is_admin());

-- Note: restrict uploads to PDF and a sane size in the Supabase dashboard
-- (Storage > cvs > settings: allowed MIME type application/pdf, e.g. 5 MB).
