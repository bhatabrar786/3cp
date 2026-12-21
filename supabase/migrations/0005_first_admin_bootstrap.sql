-- 3CP — one-time first administrator bootstrap.
-- Until the first admin profile exists, a signed-up user may create an
-- admin profile for themselves. The moment one admin exists, this path
-- closes automatically; further admins are added by the existing admin.

create or replace function public.admin_exists()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.profiles where role = 'admin')
$$;

revoke all on function public.admin_exists() from public;
grant execute on function public.admin_exists() to anon, authenticated;

drop policy if exists "3cp profiles self insert" on public.profiles;
drop policy if exists "profiles self insert non-admin" on public.profiles;
create policy "3cp profiles self insert" on public.profiles
  for insert to authenticated
  with check (
    id = auth.uid()
    and (
      role in ('student', 'recruiter')
      or (role = 'admin' and not public.admin_exists())
    )
  );
