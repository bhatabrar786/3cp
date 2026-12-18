# 3CP — Centralized Campus Career & Placement Portal

A placement management and intelligence platform built initially for the
**Islamic University of Science and Technology (IUST), Awantipora, Kashmir**,
connecting students, recruiters and university placement administrators.

> **Demo-data warning.** Figures labelled **DEMO DATA** in the UI and in
> `src/data/demo.ts` are fictional, exist only so every feature can be
> tested, and must never be presented as IUST placement statistics.
> Official statistics count **verified** placement records only.
> **Disable/remove all demo data before any real student data is added.**
> There is deliberately **no one-click demo admin** in this codebase.

## Stack

- Frontend: Vite + React + TypeScript + Tailwind CSS + Recharts
- Backend: Supabase (PostgreSQL, Auth, Storage) via `@supabase/supabase-js`
- Only the public Supabase **anon key** is used in the frontend; data is
  protected by row-level security. Never put a `service_role` key in
  frontend code or in `.env` files committed to Git.

## Run locally

```bash
npm install
npm run dev
```

Without Supabase configuration the public site, IUST departments catalogue,
demo opportunities and demo Placement Intelligence dashboard work, and the
auth/workspace pages show an honest setup notice instead of a fake login.

Production build check:

```bash
npm run build
npm run preview
```

## Configure Supabase

1. Create a project at <https://supabase.com> (use an account the team —
   and eventually the university — controls).
2. In the Supabase SQL editor (or with the Supabase CLI), run:
   - `supabase/migrations/0001_init.sql` — tables, enums, row-level
     security, and the private `cvs` storage bucket.
   - `supabase/seed/0001_catalogue.sql` — real IUST departments/programmes
     (no placement statistics).
   - Optionally, **only in a throwaway test project**:
     `supabase/seed/0002_DEMO_ONLY_do_not_use_for_official_data.sql`.
3. In Storage settings for the `cvs` bucket, restrict uploads to
   `application/pdf` with a sane size limit (e.g. 5 MB).
4. Copy `.env.example` to `.env` and set:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
5. Restart `npm run dev`. Sign-in, registration and workspaces now use
   real Supabase Auth and queries.

### Authentication configuration

- Email/password is enabled by default in Supabase Auth. For institutional
  email, consider restricting sign-ups to `@iust.ac.in` for students via
  Supabase Auth settings/hooks before official launch.
- Google sign-in: the UI shows **Continue with Google** only when Supabase
  is configured, and it calls Supabase OAuth genuinely. Enable the Google
  provider in Supabase Auth → Providers and add your site URL to the
  redirect allow-list, or the button will return a provider error.
- Public registration can create only `student` or `recruiter` profiles.
  Row-level security blocks self-escalation to `admin`.

### Create the first administrator

Admins are provisioned internally — there is no public admin registration.

1. Create the user in Supabase Auth (Dashboard → Authentication → Add user)
   with the administrator's institutional email.
2. In the SQL editor, insert their profile (replace the UUID and details):

```sql
insert into public.profiles (id, role, full_name, email)
values ('<auth-user-uuid>', 'admin', 'Placement Administrator', 'admin@iust.ac.in');
```

3. That admin can then verify recruiters/students and manage official
   placement records. Create additional admins the same way.

## Data model

Tables: `profiles`, `student_profiles` (unique registration number),
`departments`, `programmes`, `companies`, `recruiters`, `jobs`,
`applications`, `shortlists`, `placement_records`, `skills`, `projects`,
`internships`, `certifications`, `notifications`, `audit_logs`.

Key rules enforced by row-level security:

- Students can edit only their own profile.
- Unverified recruiters cannot access the student directory; verified
  recruiters see only students who consented (`visible_to_recruiters`)
  and are verified, and never demo records.
- Only admins can verify placement records; only `verified` records count
  toward official statistics:
  `placement rate = verified placed ÷ total eligible × 100`.
- Demo rows are flagged `is_demo = true` and kept separate from official
  data in UI and queries.

## Departments & programmes catalogue

`src/data/catalogue.ts` and `supabase/seed/0001_catalogue.sql` contain the
IUST catalogue compiled from official `iust.ac.in` schools, departments,
centres and programmes pages (checked December 2026): 9 schools, with
86 programme offerings listed. A few centre-to-school assignments are not
confirmed on official pages and are grouped transparently in the UI.
Re-verify with the university before official launch and each admission
cycle. To add a department later, insert into `public.departments` (admin
only) and add its programmes to `public.programmes`.

## CSV import (plan & format)

Admin CSV import is implemented as a validated workflow in the production
phase; the format is fixed now so the placement cell can prepare data:

```csv
registration_number,full_name,email,department,programme,graduation_year,company,job_title,package_lpa,batch_year
IUST/CSE/2026/001,Example Student,student@iust.ac.in,Department of Computer Science and Engineering,B.Tech. Computer Science & Engineering,2026,Example Company,Software Engineer,6.5,2026
```

Import rules: validate every row before saving; reject duplicate
registration numbers and report them; imported placement rows start as
`unverified` and enter official statistics only after admin verification;
write an `audit_logs` entry for each import. Never import demo rows into
the official dataset.

## Deploy (Vercel or Netlify)

1. Import this GitHub repository into Vercel or Netlify.
2. Build command: `npm run build` · Output directory: `dist`.
3. Set environment variables `VITE_SUPABASE_URL` and
   `VITE_SUPABASE_ANON_KEY` in the hosting dashboard (never commit `.env`).
4. Add the deployed URL to Supabase Auth redirect allow-list.
5. Connect a university subdomain (e.g. `3cp.iust.ac.in`) only with
   written university permission.

## Handover checklist (to the university)

- [ ] Transfer the GitHub repository to a university-owned account/org.
- [ ] Transfer the Supabase project to a university account; rotate all keys.
- [ ] Transfer hosting (Vercel/Netlify) and DNS/domain ownership.
- [ ] Create university admin accounts; remove team admin access unless a
      written maintenance agreement says otherwise.
- [ ] Delete demo data (`is_demo = true` rows) and any demo accounts.
- [ ] Hand over this README, `docs/ROADMAP.md`, CSV templates, data
      dictionary and backup/restore procedure.
- [ ] Record ownership, maintenance responsibility and student-team credit
      in a short written handover note.

## Repository layout

```
src/            React app (pages, demo data, IUST catalogue, Supabase client)
supabase/       migrations + seed SQL (catalogue; clearly separated demo seed)
docs/           roadmap and pitch preparation
public/         favicon
```

## Licence

All rights reserved — pending university agreement. See `LICENSE`.
