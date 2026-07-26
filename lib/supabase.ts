/**
 * Supabase — the mirror / synced database.
 *
 * Firebase is the write path and source of truth; Supabase receives a
 * mirrored copy of every entity so the data is queryable from a second
 * system (analytics, SQL, backups). Like Firebase, this is optional —
 * without keys the sync layer becomes a no-op.
 */
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

/** True only when Supabase credentials are present. */
export const supabaseEnabled = Boolean(url && anonKey);

let client: SupabaseClient | null = null;

if (supabaseEnabled) {
  client = createClient(url as string, anonKey as string, {
    auth: { persistSession: false },
  });
}

export { client as supabase };
