/**
 * DEMO DATA — fictional figures for demonstration and testing only.
 *
 * These numbers are NOT IUST placement statistics and must never be
 * presented as such. Every UI surface that renders them carries a
 * visible "DEMO DATA" label. Official statistics in production come
 * only from verified placement_records in Supabase (see README).
 */

export interface DemoDepartmentStat {
  department: string;
  batch: number;
  eligible: number;
  placed: number;
  avgPackageLpa: number;
  highestPackageLpa: number;
  companies: string[];
  roles: string[];
}

export const demoStats: DemoDepartmentStat[] = [
  { department: 'Computer Science & Engineering', batch: 2025, eligible: 60, placed: 42, avgPackageLpa: 6.4, highestPackageLpa: 14, companies: ['DemoTech Labs', 'SampleSoft', 'Example Systems'], roles: ['Software Engineer', 'Data Analyst'] },
  { department: 'Computer Science & Engineering', batch: 2024, eligible: 58, placed: 36, avgPackageLpa: 5.8, highestPackageLpa: 12, companies: ['DemoTech Labs', 'Example Systems'], roles: ['Software Engineer', 'QA Engineer'] },
  { department: 'Computer Science', batch: 2025, eligible: 40, placed: 24, avgPackageLpa: 5.2, highestPackageLpa: 10, companies: ['SampleSoft', 'Fictional Analytics'], roles: ['Data Analyst', 'Web Developer'] },
  { department: 'Computer Science', batch: 2024, eligible: 38, placed: 20, avgPackageLpa: 4.9, highestPackageLpa: 9, companies: ['SampleSoft'], roles: ['Web Developer'] },
  { department: 'Electronics & Communication Engineering', batch: 2025, eligible: 55, placed: 31, avgPackageLpa: 5.6, highestPackageLpa: 11, companies: ['Example Semiconductors', 'DemoTech Labs'], roles: ['Embedded Engineer', 'Network Engineer'] },
  { department: 'Electronics & Communication Engineering', batch: 2024, eligible: 52, placed: 27, avgPackageLpa: 5.1, highestPackageLpa: 10, companies: ['Example Semiconductors'], roles: ['Embedded Engineer'] },
  { department: 'Electrical Engineering', batch: 2025, eligible: 50, placed: 26, avgPackageLpa: 5.0, highestPackageLpa: 9.5, companies: ['Sample Power Ltd', 'Example Systems'], roles: ['Graduate Engineer Trainee'] },
  { department: 'Electrical Engineering', batch: 2024, eligible: 48, placed: 22, avgPackageLpa: 4.7, highestPackageLpa: 8.5, companies: ['Sample Power Ltd'], roles: ['Graduate Engineer Trainee'] },
  { department: 'Civil Engineering', batch: 2025, eligible: 45, placed: 20, avgPackageLpa: 4.4, highestPackageLpa: 8, companies: ['Fictional Infra', 'Demo Constructions'], roles: ['Site Engineer', 'Design Engineer'] },
  { department: 'Civil Engineering', batch: 2024, eligible: 44, placed: 17, avgPackageLpa: 4.1, highestPackageLpa: 7.5, companies: ['Fictional Infra'], roles: ['Site Engineer'] },
  { department: 'Mechanical Engineering', batch: 2025, eligible: 48, placed: 23, avgPackageLpa: 4.8, highestPackageLpa: 9, companies: ['Example Manufacturing', 'Demo Auto Parts'], roles: ['Design Engineer', 'Production Engineer'] },
  { department: 'Mechanical Engineering', batch: 2024, eligible: 46, placed: 19, avgPackageLpa: 4.5, highestPackageLpa: 8, companies: ['Example Manufacturing'], roles: ['Production Engineer'] },
  { department: 'Food Technology', batch: 2025, eligible: 35, placed: 18, avgPackageLpa: 4.2, highestPackageLpa: 7, companies: ['Sample Foods', 'Fictional Nutrition'], roles: ['Quality Analyst'] },
  { department: 'Food Technology', batch: 2024, eligible: 33, placed: 15, avgPackageLpa: 3.9, highestPackageLpa: 6.5, companies: ['Sample Foods'], roles: ['Quality Analyst'] },
  { department: 'Management Studies', batch: 2025, eligible: 60, placed: 34, avgPackageLpa: 5.4, highestPackageLpa: 11, companies: ['Demo Finance', 'Sample Retail Group'], roles: ['Management Trainee', 'Business Analyst'] },
  { department: 'Management Studies', batch: 2024, eligible: 57, placed: 29, avgPackageLpa: 5.0, highestPackageLpa: 10, companies: ['Demo Finance'], roles: ['Management Trainee'] },
];

export interface DemoJob {
  id: string;
  title: string;
  company: string;
  type: 'Full-time' | 'Internship' | 'Graduate Trainee';
  location: string;
  departments: string[];
  graduationYear: number;
  skills: string[];
  packageLabel: string;
  deadline: string;
  description: string;
}

export const demoJobs: DemoJob[] = [
  { id: 'demo-1', title: 'Software Engineer', company: 'DemoTech Labs (Demo)', type: 'Full-time', location: 'Srinagar / Hybrid', departments: ['Computer Science & Engineering', 'Computer Science'], graduationYear: 2026, skills: ['React', 'TypeScript', 'SQL'], packageLabel: '₹6–8 LPA (demo)', deadline: '2027-01-15', description: 'Fictional demo listing showing how a verified recruiter posting will appear.' },
  { id: 'demo-2', title: 'Data Analyst Intern', company: 'Fictional Analytics (Demo)', type: 'Internship', location: 'Remote', departments: ['Computer Science', 'Management Studies'], graduationYear: 2027, skills: ['Python', 'Excel', 'Statistics'], packageLabel: '₹15,000/month stipend (demo)', deadline: '2027-01-20', description: 'Fictional demo internship listing for testing search and filters.' },
  { id: 'demo-3', title: 'Graduate Engineer Trainee', company: 'Sample Power Ltd (Demo)', type: 'Graduate Trainee', location: 'Jammu', departments: ['Electrical Engineering', 'Mechanical Engineering'], graduationYear: 2026, skills: ['Power Systems', 'AutoCAD'], packageLabel: '₹4.5 LPA (demo)', deadline: '2027-02-01', description: 'Fictional demo trainee programme listing.' },
  { id: 'demo-4', title: 'Embedded Systems Engineer', company: 'Example Semiconductors (Demo)', type: 'Full-time', location: 'Bengaluru', departments: ['Electronics & Communication Engineering'], graduationYear: 2026, skills: ['C', 'Embedded Linux', 'VLSI Basics'], packageLabel: '₹7 LPA (demo)', deadline: '2027-01-28', description: 'Fictional demo listing for electronics graduates.' },
  { id: 'demo-5', title: 'Quality Analyst', company: 'Sample Foods (Demo)', type: 'Full-time', location: 'Awantipora', departments: ['Food Technology'], graduationYear: 2026, skills: ['Food Safety', 'HACCP'], packageLabel: '₹3.6 LPA (demo)', deadline: '2027-02-10', description: 'Fictional demo listing for food technology graduates.' },
  { id: 'demo-6', title: 'Management Trainee', company: 'Demo Finance (Demo)', type: 'Graduate Trainee', location: 'Srinagar', departments: ['Management Studies'], graduationYear: 2026, skills: ['Communication', 'Excel', 'Marketing'], packageLabel: '₹5 LPA (demo)', deadline: '2027-02-05', description: 'Fictional demo listing for management graduates.' },
];

export function summarise(stats: DemoDepartmentStat[]) {
  const eligible = stats.reduce((a, s) => a + s.eligible, 0);
  const placed = stats.reduce((a, s) => a + s.placed, 0);
  const companies = new Set(stats.flatMap((s) => s.companies));
  const avgPackage = placed
    ? stats.reduce((a, s) => a + s.avgPackageLpa * s.placed, 0) / placed
    : 0;
  return {
    eligible,
    placed,
    unplaced: eligible - placed,
    rate: eligible ? (placed / eligible) * 100 : 0,
    companies: companies.size,
    avgPackage,
  };
}
