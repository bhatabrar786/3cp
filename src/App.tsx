import { useEffect, useMemo, useState } from 'react';
import {
  Bar, BarChart, CartesianGrid, Cell, Legend, Line, LineChart, Pie, PieChart,
  ResponsiveContainer, Tooltip, XAxis, YAxis,
} from 'recharts';
import { catalogue, catalogueSourceNote } from './data/catalogue';
import { demoJobs, demoStats, summarise } from './data/demo';
import { isSupabaseConfigured, supabase, type Role } from './lib/supabase';
import { iustLogo } from './iustLogo';

type Page = 'home' | 'departments' | 'opportunities' | 'analytics' | 'auth' | 'workspace';

function useHashPage(): [Page, (p: Page) => void] {
  const read = (): Page => {
    const h = window.location.hash.replace('#/', '').replace('#', '');
    return (['home', 'departments', 'opportunities', 'analytics', 'auth', 'workspace'] as Page[]).includes(h as Page)
      ? (h as Page)
      : 'home';
  };
  const [page, setPage] = useState<Page>(read);
  useEffect(() => {
    const onChange = () => { setPage(read()); window.scrollTo({ top: 0 }); };
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  const go = (p: Page) => { window.location.hash = `/${p}`; };
  return [page, go];
}

function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <img src={iustLogo} alt="Islamic University of Science and Technology logo"
        className="h-12 w-12 rounded-full bg-white object-contain p-1 ring-1 ring-line" />
      <span className="leading-tight text-left">
        <span className={`block text-lg font-extrabold tracking-tight ${light ? 'text-white' : ''}`}>3CP</span>
        <span className={`block text-[11px] font-medium uppercase tracking-wide ${light ? 'text-blue-100' : 'text-muted'}`}>Campus Career &amp; Placement Portal</span>
      </span>
    </span>
  );
}

function DemoBadge() {
  return <span className="badge-demo">Demo Data</span>;
}

function Header({ page, go }: { page: Page; go: (p: Page) => void }) {
  const [open, setOpen] = useState(false);
  const links: { id: Page; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'analytics', label: 'Placement Statistics' },
    { id: 'departments', label: 'Departments' },
    { id: 'opportunities', label: 'Opportunities' },
    { id: 'workspace', label: 'Workspace' },
  ];
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
      <div className="bg-[#083E73] text-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-1.5 text-[12px] font-medium sm:px-6">
          <span>Islamic University of Science and Technology · Awantipora, Kashmir</span>
          <span className="hidden sm:inline">Centralized Campus Career &amp; Placement Portal</span>
        </div>
      </div>
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <button onClick={() => go('home')} aria-label="3CP home"><Logo /></button>
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {links.map((l) => (
            <button key={l.id} onClick={() => go(l.id)}
              className={`rounded-lg px-3 py-2 text-sm font-medium transition hover:text-bronze-dark ${page === l.id ? 'text-bronze-dark underline decoration-bronze decoration-2 underline-offset-4' : 'text-ink'}`}>
              {l.label}
            </button>
          ))}
          <button onClick={() => go('auth')} className="btn-primary ml-2">Login / Register</button>
        </nav>
        <button className="rounded-lg border border-line bg-card px-3 py-2 text-sm font-semibold md:hidden"
          aria-expanded={open} onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
      </div>
      {open && (
        <nav className="border-t border-line px-4 py-3 md:hidden" aria-label="Mobile">
          {links.map((l) => (
            <button key={l.id} onClick={() => { go(l.id); setOpen(false); }}
              className="block w-full rounded-lg px-3 py-2.5 text-left text-sm font-medium hover:bg-bronze-soft">{l.label}</button>
          ))}
          <button onClick={() => { go('auth'); setOpen(false); }} className="btn-primary mt-2 w-full">Login / Register</button>
        </nav>
      )}
    </header>
  );
}

function Footer({ go }: { go: (p: Page) => void }) {
  return (
    <footer className="mt-16 bg-[#083E73] text-blue-50">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-3">
        <div>
          <Logo light />
          <p className="mt-3 text-sm text-blue-100">
            One centralized platform bringing students, recruiters and university
            placement data together at the Islamic University of Science and
            Technology (IUST), Awantipora, Kashmir.
          </p>
        </div>
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wide">Explore</h3>
          <ul className="mt-3 space-y-2 text-sm">
            <li><button className="text-blue-50 hover:text-white hover:underline" onClick={() => go('analytics')}>Placement Statistics</button></li>
            <li><button className="text-blue-50 hover:text-white hover:underline" onClick={() => go('departments')}>Departments &amp; Programmes</button></li>
            <li><button className="text-blue-50 hover:text-white hover:underline" onClick={() => go('opportunities')}>Opportunities</button></li>
            <li><button className="text-blue-50 hover:text-white hover:underline" onClick={() => go('auth')}>Login / Register</button></li>
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wide">Data honesty</h3>
          <p className="mt-3 text-sm text-blue-100">
            Figures labelled <strong>DEMO DATA</strong> are fictional and shown only so
            every feature can be tested. Official statistics count verified
            placement records only.
          </p>
          <p className="mt-3 text-sm text-blue-100">Privacy &amp; terms documents will be published with the official university launch.</p>
        </div>
      </div>
      <div className="border-t border-white/20 py-4 text-center text-xs text-blue-100">
        3CP — Centralized Campus Career &amp; Placement Portal · Built for IUST, Kashmir
      </div>
    </footer>
  );
}

function StatCard({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className="card p-5">
      <p className="text-sm text-muted">{label}</p>
      <p className="mt-1 text-3xl font-extrabold tracking-tight">{value}</p>
      {sub && <p className="mt-1 text-xs text-muted">{sub}</p>}
    </div>
  );
}

function HomePage({ go }: { go: (p: Page) => void }) {
  const s = summarise(demoStats);
  const byDept = useMemo(() => {
    const map = new Map<string, { department: string; eligible: number; placed: number }>();
    for (const r of demoStats) {
      const cur = map.get(r.department) ?? { department: r.department, eligible: 0, placed: 0 };
      cur.eligible += r.eligible; cur.placed += r.placed;
      map.set(r.department, cur);
    }
    return [...map.values()].map((d) => ({ ...d, rate: Math.round((d.placed / d.eligible) * 100) }));
  }, []);

  return (
    <main>
      <section className="bg-gradient-to-br from-[#062F57] via-[#083E73] to-[#0E5AA7] text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-blue-200">Welcome to 3CP</p>
            <h1 className="mt-3 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
              Connecting Campus Talent With Career Opportunities
            </h1>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-blue-50">
              The Centralized Campus Career &amp; Placement Portal of the Islamic
              University of Science and Technology, Awantipora, Kashmir — one
              platform where students, recruiters and the university meet, so no
              opportunity is lost between a notice board and a department office.
            </p>
            <p className="mt-3 max-w-2xl leading-relaxed text-blue-100">
              Welcome, students. Build your profile, discover jobs and internships,
              track every application, and let verified recruiters find you — with
              your information shared only with your consent.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button className="inline-flex items-center justify-center rounded-xl bg-white px-6 py-3 text-sm font-bold text-[#083E73] transition hover:bg-blue-50" onClick={() => go('auth')}>Get Started — Login / Register</button>
              <button className="inline-flex items-center justify-center rounded-xl border border-white/50 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10" onClick={() => go('analytics')}>Explore Placement Statistics</button>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-blue-100">
              <li>✓ Verified recruiters only</li>
              <li>✓ Student consent controls sharing</li>
              <li>✓ Official figures from verified records</li>
            </ul>
          </div>
          <div className="mx-auto w-full max-w-sm rounded-3xl bg-white p-8 text-center shadow-2xl">
            <img src={iustLogo}
              alt="Logo of the Islamic University of Science and Technology"
              className="mx-auto h-36 w-36 object-contain" />
            <p className="mt-4 text-base font-extrabold leading-snug text-[#0C2748]">
              Islamic University of<br />Science and Technology
            </p>
            <p className="mt-1 text-sm text-muted">Awantipora, Kashmir</p>
            <div className="mx-auto mt-5 h-px w-24 bg-line" />
            <p className="mt-5 text-sm font-semibold text-[#083E73]">3CP — Centralized Campus<br />Career &amp; Placement Portal</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pt-14 sm:px-6" aria-label="About 3CP">
        <p className="text-sm font-bold uppercase tracking-widest text-bronze">Overview</p>
        <h2 className="mt-2 text-3xl font-extrabold tracking-tight">What is 3CP, and why does it exist?</h2>
        <div className="mt-4 grid gap-6 text-[15px] leading-relaxed text-muted lg:grid-cols-2">
          <p>
            Until now, students, recruiters and the university worked separately.
            A recruiter looking for suitable students had to approach every
            department one by one, students depended on notices to learn about
            opportunities, and placement records stayed scattered across files.
            3CP removes that separation.
          </p>
          <p>
            On 3CP, every student has one professional profile connected to the
            real IUST catalogue of schools, departments and programmes. Verified
            recruiters search and shortlist candidates in one place, and the
            university verifies records and reads the complete placement picture
            on the Placement Intelligence dashboard. Demo figures are always
            labelled <strong>DEMO DATA</strong> — official statistics count
            university-verified records only.
          </p>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          <StatCard label="Schools at IUST" value="9" sub="Plus university centres &amp; colleges" />
          <StatCard label="Departments" value="25" sub="Across all schools" />
          <StatCard label="Centres" value="26" sub="University centres" />
          <StatCard label="Programme offerings" value="86" sub="In the 3CP catalogue" />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6" aria-label="Platform overview">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { t: 'Student Career Hub', d: 'Build a professional profile with skills, projects, internships and CV. Apply to eligible opportunities and track every application.', page: 'auth' as Page },
            { t: 'Recruiter Connect', d: 'Verified recruiters discover consenting candidates by department, batch and skills, post jobs, and manage shortlists.', page: 'auth' as Page },
            { t: 'Placement Intelligence', d: 'Compare verified placement outcomes across departments and years with one fair, transparent definition.', page: 'analytics' as Page },
          ].map((c) => (
            <article key={c.t} className="card p-6">
              <h2 className="text-lg font-bold">{c.t}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">{c.d}</p>
              <button onClick={() => go(c.page)} className="mt-4 text-sm font-semibold text-bronze-dark hover:underline">Open →</button>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pt-12 sm:px-6" aria-label="Placement statistics preview">
        <div className="flex flex-wrap items-center gap-3">
          <h2 className="text-2xl font-extrabold tracking-tight">Placement statistics preview</h2>
          <DemoBadge />
        </div>
        <p className="mt-2 max-w-2xl text-sm text-muted">
          Calculated from the demo dataset so the dashboard can be tested safely.
          These are not IUST statistics. Official figures will come only from
          university-verified records.
        </p>
        <div className="mt-5 grid grid-cols-2 gap-4 lg:grid-cols-4">
          <StatCard label="Registered students (demo)" value={String(s.eligible)} />
          <StatCard label="Verified placements (demo)" value={String(s.placed)} />
          <StatCard label="Placement rate (demo)" value={`${s.rate.toFixed(1)}%`} sub="Verified placed ÷ eligible × 100" />
          <StatCard label="Participating companies (demo)" value={String(s.companies)} />
        </div>

        <div className="card mt-6 overflow-x-auto p-5">
          <h3 className="font-bold">Department comparison <DemoBadge /></h3>
          <table className="mt-4 w-full min-w-[520px] text-left text-sm">
            <thead>
              <tr className="border-b border-line text-muted">
                <th className="py-2 pr-4 font-medium">Department</th>
                <th className="py-2 pr-4 font-medium">Eligible</th>
                <th className="py-2 pr-4 font-medium">Placed</th>
                <th className="py-2 font-medium">Rate</th>
              </tr>
            </thead>
            <tbody>
              {byDept.map((d) => (
                <tr key={d.department} className="border-b border-line/60 last:border-0">
                  <td className="py-2.5 pr-4 font-medium">{d.department}</td>
                  <td className="py-2.5 pr-4">{d.eligible}</td>
                  <td className="py-2.5 pr-4">{d.placed}</td>
                  <td className="py-2.5">
                    <span className="mr-2 font-semibold text-bronze-dark">{d.rate}%</span>
                    <span className="inline-block h-2 w-24 overflow-hidden rounded-full bg-bronze-soft align-middle">
                      <span className="block h-full rounded-full bg-bronze" style={{ width: `${d.rate}%` }} />
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pt-12 sm:px-6" aria-label="How 3CP works">
        <h2 className="text-2xl font-extrabold tracking-tight">How 3CP works</h2>
        <ol className="mt-5 grid gap-4 md:grid-cols-3">
          {[
            'Students create professional profiles and choose what recruiters may see.',
            'Verified recruiters discover suitable candidates and post opportunities.',
            'University administrators verify records and analyse placement outcomes.',
          ].map((step, i) => (
            <li key={step} className="card p-6">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-bronze-soft font-extrabold text-bronze-dark">{i + 1}</span>
              <p className="mt-3 text-sm leading-relaxed">{step}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-6xl px-4 pt-14 sm:px-6" aria-label="Join 3CP">
        <div className="rounded-3xl bg-gradient-to-r from-[#083E73] to-[#0E5AA7] px-6 py-10 text-center text-white sm:px-10">
          <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Your career journey starts here</h2>
          <p className="mx-auto mt-3 max-w-2xl text-blue-50">
            Students, create your profile today. Recruiters, register your company
            for university verification. One portal, one record, every opportunity.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button className="inline-flex items-center justify-center rounded-xl bg-white px-6 py-3 text-sm font-bold text-[#083E73] transition hover:bg-blue-50" onClick={() => go('auth')}>Create Your Account</button>
            <button className="inline-flex items-center justify-center rounded-xl border border-white/50 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10" onClick={() => go('opportunities')}>View Opportunities</button>
          </div>
        </div>
      </section>
    </main>
  );
}

function DepartmentsPage() {
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();
  const schools = catalogue
    .map((school) => ({
      ...school,
      departments: school.departments
        .map((d) => ({
          ...d,
          programmes: d.programmes.filter(
            (p) => !q || p.name.toLowerCase().includes(q) || d.name.toLowerCase().includes(q),
          ),
        }))
        .filter((d) => !q || d.name.toLowerCase().includes(q) || d.programmes.length > 0),
    }))
    .filter((s) => s.departments.length > 0);
  const progCount = catalogue.reduce(
    (a, s) => a + s.departments.reduce((b, d) => b + d.programmes.length, 0), 0);

  return (
    <main className="mx-auto max-w-6xl px-4 pt-10 sm:px-6">
      <h1 className="text-3xl font-extrabold tracking-tight">Departments &amp; Programmes</h1>
      <p className="mt-2 max-w-3xl text-muted">
        The IUST academic catalogue used across 3CP — {catalogue.length - 1} schools
        plus university centres and constituent colleges, with {progCount} programme
        offerings listed. {catalogueSourceNote}
      </p>
      <div className="mt-6 max-w-md">
        <label className="label" htmlFor="dept-search">Search departments or programmes</label>
        <input id="dept-search" className="input" placeholder="e.g. Computer Science, MBA, Nursing…"
          value={query} onChange={(e) => setQuery(e.target.value)} />
      </div>
      {schools.length === 0 && (
        <div className="card mt-6 p-8 text-center text-muted">No departments or programmes match “{query}”.</div>
      )}
      {schools.map((school) => (
        <section key={school.name} className="mt-10" aria-label={school.name}>
          <h2 className="text-xl font-extrabold tracking-tight">{school.name}</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {school.departments.map((d) => (
              <article key={d.name} className="card p-5">
                <h3 className="font-bold">{d.name}</h3>
                {d.programmes.length > 0 ? (
                  <ul className="mt-3 space-y-1.5 text-sm text-muted">
                    {d.programmes.map((p) => (
                      <li key={p.name} className="flex items-baseline justify-between gap-3">
                        <span>{p.name}</span>
                        {p.level && <span className="shrink-0 rounded-full bg-bronze-soft px-2 py-0.5 text-[11px] font-bold text-bronze-dark">{p.level}</span>}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-2 text-sm text-muted">Programmes are listed under the school catalogue.</p>
                )}
              </article>
            ))}
          </div>
        </section>
      ))}
    </main>
  );
}

function OpportunitiesPage({ go }: { go: (p: Page) => void }) {
  const [query, setQuery] = useState('');
  const [type, setType] = useState('All');
  const [dept, setDept] = useState('All');
  const departments = [...new Set(demoJobs.flatMap((j) => j.departments))].sort();
  const jobs = demoJobs.filter((j) =>
    (type === 'All' || j.type === type) &&
    (dept === 'All' || j.departments.includes(dept)) &&
    (!query || `${j.title} ${j.company} ${j.skills.join(' ')}`.toLowerCase().includes(query.toLowerCase())));

  return (
    <main className="mx-auto max-w-6xl px-4 pt-10 sm:px-6">
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="text-3xl font-extrabold tracking-tight">Opportunities</h1>
        <DemoBadge />
      </div>
      <p className="mt-2 max-w-3xl text-muted">
        Demo listings showing exactly how verified recruiter postings will appear.
        Real applications open once the university backend is configured and a
        verified recruiter posts a role — nothing here pretends otherwise.
      </p>
      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        <div>
          <label className="label" htmlFor="job-search">Search</label>
          <input id="job-search" className="input" placeholder="Title, company, skill…"
            value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
        <div>
          <label className="label" htmlFor="job-type">Type</label>
          <select id="job-type" className="input" value={type} onChange={(e) => setType(e.target.value)}>
            {['All', 'Full-time', 'Internship', 'Graduate Trainee'].map((t) => <option key={t}>{t}</option>)}
          </select>
        </div>
        <div>
          <label className="label" htmlFor="job-dept">Department</label>
          <select id="job-dept" className="input" value={dept} onChange={(e) => setDept(e.target.value)}>
            <option>All</option>
            {departments.map((d) => <option key={d}>{d}</option>)}
          </select>
        </div>
      </div>
      {jobs.length === 0 && (
        <div className="card mt-6 p-8 text-center text-muted">No demo opportunities match those filters.</div>
      )}
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {jobs.map((j) => (
          <article key={j.id} className="card flex flex-col p-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold">{j.title}</h2>
                <p className="text-sm text-muted">{j.company} · {j.location}</p>
              </div>
              <span className="shrink-0 rounded-full bg-bronze-soft px-2.5 py-1 text-xs font-bold text-bronze-dark">{j.type}</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted">{j.description}</p>
            <dl className="mt-4 space-y-1 text-sm">
              <div><dt className="inline font-medium">Eligible: </dt><dd className="inline text-muted">{j.departments.join(', ')} · Batch {j.graduationYear}</dd></div>
              <div><dt className="inline font-medium">Skills: </dt><dd className="inline text-muted">{j.skills.join(', ')}</dd></div>
              <div><dt className="inline font-medium">Package: </dt><dd className="inline text-muted">{j.packageLabel}</dd></div>
              <div><dt className="inline font-medium">Deadline: </dt><dd className="inline text-muted">{j.deadline}</dd></div>
            </dl>
            <button className="btn-secondary mt-5 self-start" onClick={() => go('auth')}>
              Sign in to apply when live
            </button>
          </article>
        ))}
      </div>
    </main>
  );
}

function AnalyticsPage() {
  const [batch, setBatch] = useState('All');
  const [dept, setDept] = useState('All');
  const [company, setCompany] = useState('All');
  const batches = [...new Set(demoStats.map((s) => s.batch))].sort().reverse();
  const departments = [...new Set(demoStats.map((s) => s.department))].sort();
  const companies = [...new Set(demoStats.flatMap((s) => s.companies))].sort();

  const filtered = demoStats.filter((s) =>
    (batch === 'All' || s.batch === Number(batch)) &&
    (dept === 'All' || s.department === dept) &&
    (company === 'All' || s.companies.includes(company)));
  const s = summarise(filtered);

  const byDept = useMemo(() => {
    const map = new Map<string, { department: string; eligible: number; placed: number; rate: number }>();
    for (const r of filtered) {
      const cur = map.get(r.department) ?? { department: r.department, eligible: 0, placed: 0, rate: 0 };
      cur.eligible += r.eligible; cur.placed += r.placed;
      map.set(r.department, cur);
    }
    return [...map.values()].map((d) => ({ ...d, rate: d.eligible ? Math.round((d.placed / d.eligible) * 100) : 0 }));
  }, [filtered]);

  const trend = batches.slice().reverse().map((b) => {
    const rows = demoStats.filter((r) => r.batch === b && (dept === 'All' || r.department === dept));
    const t = summarise(rows);
    return { batch: String(b), rate: Number(t.rate.toFixed(1)), placed: t.placed };
  });

  const donut = [
    { name: 'Placed', value: s.placed },
    { name: 'Not yet placed', value: s.unplaced },
  ];

  return (
    <main className="mx-auto max-w-6xl px-4 pt-10 sm:px-6">
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="text-3xl font-extrabold tracking-tight">Placement Intelligence</h1>
        <DemoBadge />
      </div>
      <p className="mt-2 max-w-3xl text-muted">
        Every card, chart and table below is calculated live from the demo dataset.
        Placement rate = verified placed students ÷ total eligible students × 100.
        In production, only university-verified records are counted.
      </p>

      <div className="card mt-6 grid gap-3 p-5 sm:grid-cols-3">
        <div>
          <label className="label" htmlFor="f-batch">Graduation batch</label>
          <select id="f-batch" className="input" value={batch} onChange={(e) => setBatch(e.target.value)}>
            <option>All</option>{batches.map((b) => <option key={b}>{b}</option>)}
          </select>
        </div>
        <div>
          <label className="label" htmlFor="f-dept">Department</label>
          <select id="f-dept" className="input" value={dept} onChange={(e) => setDept(e.target.value)}>
            <option>All</option>{departments.map((d) => <option key={d}>{d}</option>)}
          </select>
        </div>
        <div>
          <label className="label" htmlFor="f-company">Company</label>
          <select id="f-company" className="input" value={company} onChange={(e) => setCompany(e.target.value)}>
            <option>All</option>{companies.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="card mt-6 p-8 text-center text-muted">No demo records match those filters.</div>
      ) : (
        <>
          <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-3">
            <StatCard label="Total eligible students" value={String(s.eligible)} />
            <StatCard label="Students placed" value={String(s.placed)} />
            <StatCard label="Students not yet placed" value={String(s.unplaced)} />
            <StatCard label="Overall placement rate" value={`${s.rate.toFixed(1)}%`} />
            <StatCard label="Participating companies" value={String(s.companies)} />
            <StatCard label="Average package" value={`₹${s.avgPackage.toFixed(1)} LPA`} sub="Demo figure" />
          </div>

          <div className="mt-6 grid gap-4 lg:grid-cols-2">
            <div className="card p-5">
              <h2 className="font-bold">Department-wise placement</h2>
              <div className="mt-4 h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={byDept} margin={{ left: -12, right: 8 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#D6E4F2" />
                    <XAxis dataKey="department" tick={{ fontSize: 10 }} interval={0} angle={-18} textAnchor="end" height={64} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="eligible" name="Eligible" fill="#BCD6F0" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="placed" name="Placed" fill="#0E5AA7" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
            <div className="card p-5">
              <h2 className="font-bold">Placement status distribution</h2>
              <div className="mt-4 h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={donut} dataKey="value" nameKey="name" innerRadius={62} outerRadius={96} paddingAngle={2}>
                      <Cell fill="#0E5AA7" />
                      <Cell fill="#BCD6F0" />
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
            <div className="card p-5 lg:col-span-2">
              <h2 className="font-bold">Year-wise placement trend</h2>
              <div className="mt-4 h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={trend} margin={{ left: -12, right: 12 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#D6E4F2" />
                    <XAxis dataKey="batch" tick={{ fontSize: 11 }} />
                    <YAxis tick={{ fontSize: 11 }} unit="%" domain={[0, 100]} />
                    <Tooltip formatter={(v: number) => [`${v}%`, 'Placement rate']} />
                    <Line type="monotone" dataKey="rate" stroke="#0E5AA7" strokeWidth={2.5} dot={{ fill: '#0E5AA7' }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          <div className="card mt-6 overflow-x-auto p-5">
            <h2 className="font-bold">Department comparison <DemoBadge /></h2>
            <table className="mt-4 w-full min-w-[560px] text-left text-sm">
              <thead>
                <tr className="border-b border-line text-muted">
                  <th className="py-2 pr-4 font-medium">Department</th>
                  <th className="py-2 pr-4 font-medium">Eligible</th>
                  <th className="py-2 pr-4 font-medium">Placed</th>
                  <th className="py-2 pr-4 font-medium">Not yet placed</th>
                  <th className="py-2 font-medium">Placement rate</th>
                </tr>
              </thead>
              <tbody>
                {byDept.map((d) => (
                  <tr key={d.department} className="border-b border-line/60 last:border-0">
                    <td className="py-2.5 pr-4 font-medium">{d.department}</td>
                    <td className="py-2.5 pr-4">{d.eligible}</td>
                    <td className="py-2.5 pr-4">{d.placed}</td>
                    <td className="py-2.5 pr-4">{d.eligible - d.placed}</td>
                    <td className="py-2.5 font-semibold text-bronze-dark">{d.rate}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </main>
  );
}

function AuthPage({ go }: { go: (p: Page) => void }) {
  const [role, setRole] = useState<Role>('student');
  const [mode, setMode] = useState<'signin' | 'register'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [regNumber, setRegNumber] = useState('');
  const [company, setCompany] = useState('');
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [adminExists, setAdminExists] = useState<boolean | null>(null);

  useEffect(() => {
    (async () => {
      if (!supabase) return;
      const { data, error: rpcErr } = await supabase.rpc('admin_exists');
      if (!rpcErr) setAdminExists(Boolean(data));
    })();
  }, []);

  const roles: { id: Role; label: string }[] = [
    { id: 'student', label: 'Student' },
    { id: 'recruiter', label: 'Recruiter' },
    { id: 'admin', label: 'Admin' },
  ];

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setMessage(null); setError(null);
    if (!supabase) {
      setError('Backend not configured yet — see the setup notice above. No account was created and nobody was signed in.');
      return;
    }
    setBusy(true);
    try {
      if (mode === 'signin') {
        const { error: err } = await supabase.auth.signInWithPassword({ email, password });
        if (err) throw err;
        setMessage('Signed in successfully. Opening your workspace…');
        go('workspace');
      } else {
        const { data, error: err } = await supabase.auth.signUp({ email, password });
        if (err) throw err;
        if (data.user) {
          const { error: pErr } = await supabase.from('profiles').insert({
            id: data.user.id, role, full_name: fullName, email,
          });
          if (pErr) throw pErr;
          if (role === 'student') {
            const { error: sErr } = await supabase.from('student_profiles').insert({
              user_id: data.user.id, registration_number: regNumber,
            });
            if (sErr) throw sErr;
          }
          if (role === 'recruiter') {
            const { data: comp, error: cErr } = await supabase
              .from('companies').insert({ name: company }).select('id').single();
            if (cErr) throw cErr;
            const { error: rErr } = await supabase.from('recruiters').insert({
              id: data.user.id, user_id: data.user.id, company_id: comp.id,
            });
            if (rErr) throw rErr;
          }
        }
        setMessage(role === 'admin'
          ? 'First administrator account created. Admin registration is now closed. Please sign in.'
          : role === 'recruiter'
          ? 'Registration submitted. Your account stays pending until a university placement administrator verifies it.'
          : 'Account created. Please verify your email if prompted, then sign in.');
        setMode('signin');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setBusy(false);
    }
  }


  return (
    <main className="mx-auto max-w-xl px-4 pt-10 sm:px-6">
      <button onClick={() => go('home')} className="text-sm font-medium text-muted hover:text-bronze-dark">← Back to 3CP Home</button>
      <div className="card mt-4 p-6 sm:p-8">
        <h1 className="text-3xl font-extrabold tracking-tight">3CP Portal Authentication</h1>
        <p className="mt-2 text-muted">Select your institutional role to sign in or register.</p>

        {!isSupabaseConfigured && (
          <div className="mt-5 rounded-xl border border-bronze/40 bg-bronze-soft/60 p-4 text-sm" role="note">
            <strong>Accounts opening soon:</strong> 3CP is currently in its pilot phase,
            so registration and sign-in are not open yet. You can explore the public
            portal, departments, opportunities and Placement Intelligence analytics in
            clearly labelled demo mode. Student, recruiter and administrator accounts
            will be activated once the university database is connected.
          </div>
        )}

        <div className="mt-6 grid grid-cols-3 gap-1 rounded-xl bg-bronze-soft/70 p-1" role="tablist" aria-label="Role">
          {roles.map((r) => (
            <button key={r.id} role="tab" aria-selected={role === r.id}
              onClick={() => setRole(r.id)}
              className={`rounded-lg px-3 py-2.5 text-sm font-semibold transition ${role === r.id ? 'bg-card shadow-card' : 'text-muted hover:text-ink'}`}>
              {r.label}
            </button>
          ))}
        </div>

        <div className="mt-5 flex gap-6 border-b border-line">
          <button onClick={() => setMode('signin')}
            className={`pb-2.5 text-sm font-semibold ${mode === 'signin' ? 'border-b-2 border-bronze text-ink' : 'text-muted'}`}>Sign In</button>
          {(role !== 'admin' || adminExists === false) && (
            <button onClick={() => setMode('register')}
              className={`pb-2.5 text-sm font-semibold ${mode === 'register' ? 'border-b-2 border-bronze text-ink' : 'text-muted'}`}>
              {role === 'student' ? 'Create Student Account' : role === 'recruiter' ? 'Register Company' : 'Create First Admin Account'}
            </button>
          )}
        </div>

        {role === 'admin' && adminExists === false && (
          <p className="mt-4 rounded-xl bg-paper p-3 text-sm text-muted">
            No administrator account exists yet. The first administrator can register here.
            As soon as that account is created, admin registration closes automatically and
            further administrators can only be added by the existing admin.
          </p>
        )}
        {role === 'admin' && adminExists === true && (
          <p className="mt-4 text-sm text-muted">Administrator registration is closed. Sign in with the existing admin account; new administrators are added by the current admin.</p>
        )}
        {role === 'recruiter' && mode === 'register' && (
          <p className="mt-4 rounded-xl bg-paper p-3 text-sm text-muted">
            New recruiter accounts remain pending until verified and approved by a
            university placement administrator.
          </p>
        )}


        <form onSubmit={submit} className="mt-5 space-y-4">
          {mode === 'register' && (
            <>
              <div>
                <label className="label" htmlFor="full-name">Full Name</label>
                <input id="full-name" className="input" required value={fullName}
                  onChange={(e) => setFullName(e.target.value)} placeholder="Full legal name" />
              </div>
              {role === 'student' && (
                <div>
                  <label className="label" htmlFor="reg-number">University Registration Number</label>
                  <input id="reg-number" className="input" required value={regNumber}
                    onChange={(e) => setRegNumber(e.target.value)} placeholder="e.g. IUST/CSE/2026/001" />
                </div>
              )}
              {role === 'recruiter' && (
                <div>
                  <label className="label" htmlFor="company">Official Company Name</label>
                  <input id="company" className="input" required value={company}
                    onChange={(e) => setCompany(e.target.value)} placeholder="Registered company name" />
                </div>
              )}
            </>
          )}
          <div>
            <label className="label" htmlFor="email">{role === 'student' ? 'University Email' : 'Email Address'}</label>
            <input id="email" type="email" className="input" required value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={role === 'recruiter' ? 'name@company.com' : 'name@iust.ac.in'} />
          </div>
          <div>
            <label className="label" htmlFor="password">Password</label>
            <input id="password" type="password" className="input" required minLength={8} value={password}
              onChange={(e) => setPassword(e.target.value)} autoComplete={mode === 'signin' ? 'current-password' : 'new-password'} />
          </div>
          {error && <p className="rounded-xl bg-red-50 p-3 text-sm text-red-800" role="alert">{error}</p>}
          {message && <p className="rounded-xl bg-emerald-50 p-3 text-sm text-emerald-800" role="status">{message}</p>}
          <button type="submit" className="btn-primary w-full" disabled={busy}>
            {busy ? 'Please wait…' : mode === 'signin' ? 'Sign In' : role === 'student' ? 'Create Student Account' : role === 'recruiter' ? 'Register Company' : 'Create First Admin Account'}
          </button>
        </form>
      </div>
    </main>
  );
}

function WorkspacePage({ go }: { go: (p: Page) => void }) {
  const [state, setState] = useState<'loading' | 'setup' | 'signed-out' | 'ready'>('loading');
  const [summary, setSummary] = useState<string>('');
  const [role, setRole] = useState<Role | null>(null);

  useEffect(() => {
    (async () => {
      if (!supabase) { setState('setup'); return; }
      const { data } = await supabase.auth.getUser();
      if (!data.user) { setState('signed-out'); return; }
      const { data: profile } = await supabase
        .from('profiles').select('role, full_name').eq('id', data.user.id).single();
      setRole((profile?.role as Role) ?? null);
      setSummary(profile?.full_name ? `Welcome, ${profile.full_name}` : 'Welcome to 3CP');
      setState('ready');
    })();
  }, []);

  async function signOut() {
    await supabase?.auth.signOut();
    setState('signed-out');
  }

  return (
    <main className="mx-auto max-w-6xl px-4 pt-10 sm:px-6">
      <h1 className="text-3xl font-extrabold tracking-tight">Workspace</h1>
      {state === 'loading' && <div className="card mt-6 p-8 text-muted">Loading your workspace…</div>}
      {state === 'setup' && (
        <div className="card mt-6 p-8">
          <h2 className="text-lg font-bold">Backend setup required</h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
            Student, recruiter and admin workspaces run on Supabase with row-level
            security. This deployment has no Supabase configuration yet, so no
            workspace data is shown and no login is simulated. Follow the README:
            create a Supabase project, run the migrations in
            <code> supabase/migrations</code>, seed the catalogue, set the two
            <code> VITE_SUPABASE_*</code> environment variables, and create the first
            admin. Until then, explore the public site and the labelled demo
            analytics and opportunities.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <button className="btn-primary" onClick={() => go('analytics')}>View demo analytics</button>
            <button className="btn-secondary" onClick={() => go('departments')}>Browse departments</button>
          </div>
        </div>
      )}
      {state === 'signed-out' && (
        <div className="card mt-6 p-8">
          <h2 className="text-lg font-bold">You are not signed in</h2>
          <p className="mt-2 text-sm text-muted">Sign in with your institutional account to open your workspace.</p>
          <button className="btn-primary mt-5" onClick={() => go('auth')}>Go to sign in</button>
        </div>
      )}
      {state === 'ready' && (
        <div className="mt-6 space-y-4">
          <div className="card p-6">
            <h2 className="text-2xl font-extrabold tracking-tight">{summary}</h2>
            <p className="mt-1 text-sm capitalize text-muted">{role ?? 'Member'} workspace · Islamic University of Science and Technology (IUST), Kashmir</p>
            <button className="btn-secondary mt-4" onClick={signOut}>Sign out</button>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {role === 'student' && ['Profile & CV', 'Opportunities & applications', 'Placement readiness'].map((t) => (
              <div key={t} className="card p-5"><h3 className="font-bold">{t}</h3>
                <p className="mt-2 text-sm text-muted">Your records load from Supabase under row-level security — only you can edit your profile.</p></div>
            ))}
            {role === 'recruiter' && ['Candidate directory', 'Your job postings', 'Applications & shortlists'].map((t) => (
              <div key={t} className="card p-5"><h3 className="font-bold">{t}</h3>
                <p className="mt-2 text-sm text-muted">Available after university verification; only consenting verified students are visible.</p></div>
            ))}
            {role === 'admin' && ['Recruiter approvals', 'Student verification', 'Placement records & reports'].map((t) => (
              <div key={t} className="card p-5"><h3 className="font-bold">{t}</h3>
                <p className="mt-2 text-sm text-muted">Only verified records count toward official statistics. Demo data stays separate.</p></div>
            ))}
            {!role && (
              <div className="card p-5 md:col-span-3">
                <h3 className="font-bold">Profile setup incomplete</h3>
                <p className="mt-2 text-sm text-muted">Your account has no 3CP profile row yet. Ask an administrator to provision your role, or register again from the sign-in page.</p>
              </div>
            )}
          </div>
        </div>
      )}
    </main>
  );
}

export default function App() {
  const [page, go] = useHashPage();
  return (
    <div className="flex min-h-screen flex-col">
      <Header page={page} go={go} />
      <div className="flex-1">
        {page === 'home' && <HomePage go={go} />}
        {page === 'departments' && <DepartmentsPage />}
        {page === 'opportunities' && <OpportunitiesPage go={go} />}
        {page === 'analytics' && <AnalyticsPage />}
        {page === 'auth' && <AuthPage go={go} />}
        {page === 'workspace' && <WorkspacePage go={go} />}
      </div>
      <Footer go={go} />
    </div>
  );
}
