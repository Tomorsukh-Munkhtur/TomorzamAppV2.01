// Supabase configuration.
//
// The app works fully OFFLINE without these values (it falls back to bundled
// seed content + local cache). To enable live content from Supabase, fill in
// the URL and anon key below, or via Expo public env vars.
//
// 1. Create a project at https://supabase.com
// 2. Settings → API → copy "Project URL" and "anon public" key
// 3. Paste them here (or set EXPO_PUBLIC_SUPABASE_URL / EXPO_PUBLIC_SUPABASE_ANON_KEY)

export const SUPABASE_URL =
  process.env.EXPO_PUBLIC_SUPABASE_URL || "";
export const SUPABASE_ANON_KEY =
  process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || "";

export const isSupabaseConfigured = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);
