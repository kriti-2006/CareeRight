/**
 * Sync layer — mirrors every write from Firebase (source of truth) into
 * Supabase (mirror). This is intentionally a thin, replaceable seam: swap
 * the body of `mirrorToSupabase` for a real upsert when you wire up your
 * Supabase tables. Without credentials it logs and returns, so the rest of
 * the app never has to care whether the mirror is live.
 */
import { supabase, supabaseEnabled } from "@/lib/supabase";
import type { CollectionName } from "./types";

type Op = "upsert" | "delete";

export async function mirrorToSupabase(
  op: Op,
  collection: CollectionName,
  record: { id: string } & Record<string, unknown>
): Promise<void> {
  if (!supabaseEnabled || !supabase) {
    if (process.env.NODE_ENV !== "production") {
      // Scaffold: shows the sync would have fired.
      console.debug(`[sync] ${op} ${collection}/${record.id} (mirror disabled)`);
    }
    return;
  }

  try {
    if (op === "delete") {
      await supabase.from(collection).delete().eq("id", record.id);
    } else {
      await supabase.from(collection).upsert(record, { onConflict: "id" });
    }
  } catch (err) {
    // A mirror failure must never break the primary write path.
    console.warn(`[sync] ${op} ${collection}/${record.id} failed`, err);
  }
}
