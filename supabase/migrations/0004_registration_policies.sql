-- 3CP — registration row-level-security policies.
-- A newly signed-up user must be able to create their own profile
-- (student or recruiter, never admin), a recruiter must be able to
-- register their company and their own recruiter record (which stays
-- unapproved until a university administrator verifies it).

alter table public.profiles enable row level security;
alter table public.companies enable row level security;
alter table public.recruiters enable row level security;
alter table public.student_profiles enable row level security;

drop policy if exists "3cp profiles self insert" on public.profiles;
create policy "3cp profiles self insert" on public.profiles
  for insert to authenticated
  with check (id = auth.uid() and role in ('student', 'recruiter'));

drop policy if exists "3cp profiles own read" on public.profiles;
create policy "3cp profiles own read" on public.profiles
  for select to authenticated
  using (id = auth.uid());

drop policy if exists "3cp companies insert" on public.companies;
create policy "3cp companies insert" on public.companies
  for insert to authenticated
  with check (true);

drop policy if exists "3cp recruiters self insert" on public.recruiters;
create policy "3cp recruiters self insert" on public.recruiters
  for insert to authenticated
  with check (user_id = auth.uid());

drop policy if exists "3cp student profiles self insert" on public.student_profiles;
create policy "3cp student profiles self insert" on public.student_profiles
  for insert to authenticated
  with check (user_id = auth.uid());
