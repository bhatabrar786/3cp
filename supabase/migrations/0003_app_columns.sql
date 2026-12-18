-- 3CP — columns the web app writes during registration.
-- Idempotent: safe to re-run.

alter table public.student_profiles
  add column if not exists registration_number text;

create unique index if not exists student_profiles_registration_number_key
  on public.student_profiles (registration_number)
  where registration_number is not null;

alter table public.recruiters
  add column if not exists user_id uuid references public.profiles (id) on delete cascade;

create unique index if not exists recruiters_user_id_key
  on public.recruiters (user_id)
  where user_id is not null;
