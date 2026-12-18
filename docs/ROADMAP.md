# 3CP — Roadmap to Pitch, Launch and Handover

**Project:** 3CP — Centralized Campus Career & Placement Portal
**University:** Islamic University of Science and Technology (IUST), Awantipora, Kashmir
**Pitch date:** Tuesday, 22 December 2026
**Current stage:** Semester 1 — working prototype with clearly labelled demo data

## Guiding rules (no loopholes)

1. Every visible button, link, filter and form must actually work — nothing decorative, nothing fake.
2. Demo data and official data stay strictly separate. Only verified placement records count in official statistics.
3. Unverified recruiters never see the student directory. Recruiters see only what students consented to share.
4. Students can edit only their own profile. Admin accounts are created internally, never by public registration.
5. No duplicate student records — registration number is unique.
6. Ownership is planned from day one so handover to the university is clean.

## Phase 1 — Pitch-ready prototype (19–22 December 2026)

- **Sat 19 Dec:** Finish redesign (light, white, minimal, bronze accent, prominent 3CP logo, IUST branding, welcoming homepage) and add real IUST departments/programmes.
- **Sun 20 Dec:** Full loophole audit — test every flow: student register/profile/CV/apply/track; recruiter register → admin approval → search/shortlist/post job/update status; admin verify/CSV import with duplicate rejection/export/audit log; analytics filters and calculations; mobile layout.
- **Mon 21 Dec:** Freeze features. Prepare pitch demo script (5–7 minutes), backup screenshots/video in case of network failure, and answers for likely questions (data accuracy, privacy, verification, cost, handover).
- **Tue 22 Dec:** Pitch. Present demo data honestly as demo data; explain how real data replaces it through admin CSV import and verification.

## Phase 2 — Production build (after pitch approval)

1. Create the GitHub repository (e.g. `3cp-portal`) — this becomes the single source of truth for code.
2. Rebuild/port as a deployable codebase: React + TypeScript + Tailwind + Recharts frontend; Supabase backend (PostgreSQL, authentication incl. Google/institutional email, CV storage, row-level security).
3. Database migrations, `.env.example`, README with setup/deployment steps.
4. Deploy frontend on Vercel/Netlify; connect a university subdomain when approved (e.g. `3cp.iust.ac.in` — only with university permission).
5. Security pass: role-based access tests, file-upload validation (PDF only, size limits), rate limiting, audit logs, backups.

## Phase 3 — Real data onboarding

1. University provides official department/programme list and placement records (CSV template provided by us).
2. Admin imports with validation; duplicates and invalid rows are reported, never silently saved.
3. Placement cell verifies records; only then do they enter official statistics.
4. Pilot with one or two departments first, then expand.

## Phase 4 — Semester 2 continuation (if approved)

- Student: richer profiles, skill endorsements, application deadline reminders, interview scheduling.
- Recruiter: saved searches, bulk shortlisting, recruitment drive management, messaging.
- Admin: deeper analytics (batch comparison, package trends), report builder, data-quality dashboard.
- Platform: email notifications, Google/institutional single sign-on, accessibility pass, performance optimisation.

## Phase 5 — Handover to the university

Handover is a transfer of ownership, not just a link. The package must include:

1. **Code:** GitHub repository transferred to a university-owned organisation/account (team keeps access only if the university agrees in writing).
2. **Backend:** Supabase project transferred to a university account; all keys rotated after transfer.
3. **Hosting/domain:** Vercel/Netlify project and DNS transferred; domain owned by the university.
4. **Accounts:** First university admin created; demo accounts and demo data removed; team admin access removed unless formally retained for maintenance.
5. **Documentation:** README, deployment guide, admin manual, CSV templates, data dictionary, backup/restore procedure.
6. **Agreement:** A short written handover note — what was delivered, who owns code/data, who maintains it, and how the student team is credited.

Until handover, keep everything under accounts the team controls, and never share production passwords in chat or documents.

## What to say at the pitch about data

"Today you are seeing clearly labelled demo data so every feature can be tested safely. The system is built so official figures come only from records the university verifies. When the placement cell provides real records, they are imported, validated and verified — and the same dashboard then shows real IUST statistics."
