import { createClient, type SupabaseClient } from '@supabase/supabase-js';

/**
 * Supabase is optional at runtime so the public site and the clearly
 * labelled DEMO DATA experience work before a backend is configured.
 * When the env vars are absent, `supabase` is null and the UI must show
 * an honest setup notice instead of pretending to log anyone in.
 *
 * Only the public anon key is ever used here. Row-level security in the
 * database (see supabase/migrations) is what protects the data — never
 * put a service_role key in frontend code.
 */
const url = import.meta.env.VITE_SUPABASE_URL;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(url && anonKey);

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(url as string, anonKey as string)
  : null;

export type Role = 'student' | 'recruiter' | 'admin';

export interface Profile {
  id: string;
  role: Role;
  full_name: string | null;
  email: string | null;
}
