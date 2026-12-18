-- 3CP — API role grants.
-- New Supabase projects do not auto-grant table privileges to the anon /
-- authenticated API roles; row-level security policies (0001) then decide
-- which rows each role may actually see or change.

grant usage on schema public to anon, authenticated;

-- Public catalogue / listings (RLS still applies)
grant select on public.departments, public.programmes, public.companies, public.jobs to anon;

-- Signed-in users: table privileges, with RLS policies restricting rows
-- to their own records (admins / verified recruiters per 0001 policies).
grant select, insert, update, delete on
  public.departments, public.programmes, public.profiles, public.student_profiles,
  public.companies, public.recruiters, public.jobs, public.applications,
  public.shortlists, public.skills, public.projects, public.internships,
  public.certifications, public.placement_records, public.notifications,
  public.audit_logs
to authenticated;
