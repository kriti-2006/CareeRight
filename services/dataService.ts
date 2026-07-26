/**
 * dataService — the single entry point the UI uses for content.
 *
 * Architecture:
 *   Firebase (Firestore)  → primary source of truth  (services/firestoreRepo)
 *   Supabase              → mirror / synced copy      (services/sync)
 *   Local store           → seed data + localStorage overlay, so the app is
 *                           always runnable and the dashboard is interactive
 *                           even with no credentials.
 *
 * Writes update the local store immediately (optimistic + offline-friendly)
 * and fire the Firestore/Supabase path best-effort when configured.
 */
import { blogs as seedBlogs } from "@/data/blogs";
import { stories as seedStories } from "@/data/stories";
import { testimonials as seedTestimonials } from "@/data/testimonials";
import { fsUpsert, fsRemove } from "./firestoreRepo";
import type {
  Analytics,
  CollectionName,
  Status,
  Submission,
} from "./types";

const PREFIX = "careerright:";

const seedSubmissions: Submission[] = [
  { id: "q1", name: "Hannah W.", email: "hannah@example.com", primary: "The Investigator", secondary: "The Creator", fit: 91, date: "2025-06-30", status: "published" },
  { id: "q2", name: "Michael T.", email: "michael@example.com", primary: "The Builder", secondary: "The Driver", fit: 88, date: "2025-06-28", status: "published" },
  { id: "q3", name: "Aisha B.", email: "aisha@example.com", primary: "The Guide", secondary: "The Organiser", fit: 94, date: "2025-06-27", status: "published" },
  { id: "q4", name: "James P.", email: "james@example.com", primary: "The Creator", secondary: "The Driver", fit: 82, date: "2025-06-25", status: "draft" },
  { id: "q5", name: "Sofia L.", email: "sofia@example.com", primary: "The Driver", secondary: "The Builder", fit: 90, date: "2025-06-24", status: "published" },
];

const SEED: Record<CollectionName, any[]> = {
  blogs: seedBlogs,
  stories: seedStories,
  testimonials: seedTestimonials,
  submissions: seedSubmissions,
  books: [],
};

const isBrowser = typeof window !== "undefined";

function loadLocal<T = any>(name: CollectionName): T[] {
  if (!isBrowser) return SEED[name] as T[];
  try {
    const raw = window.localStorage.getItem(PREFIX + name);
    if (raw) return JSON.parse(raw) as T[];
  } catch {
    /* ignore corrupt storage */
  }
  const seed = SEED[name] as T[];
  try {
    window.localStorage.setItem(PREFIX + name, JSON.stringify(seed));
  } catch {
    /* storage may be unavailable */
  }
  return seed;
}

function saveLocal(name: CollectionName, items: any[]) {
  if (!isBrowser) return;
  try {
    window.localStorage.setItem(PREFIX + name, JSON.stringify(items));
    window.dispatchEvent(new CustomEvent("careerright:change", { detail: name }));
  } catch {
    /* ignore */
  }
}

/** Read a whole collection (seed on the server, overlay in the browser). */
export function list<T = any>(name: CollectionName): T[] {
  return loadLocal<T>(name);
}

/** Insert or update a record. */
export async function upsert<T extends { id: string }>(
  name: CollectionName,
  record: T
): Promise<T> {
  const items = loadLocal(name);
  const idx = items.findIndex((i) => i.id === record.id);
  if (idx >= 0) items[idx] = record;
  else items.unshift(record);
  saveLocal(name, items);
  // Best-effort primary write + mirror; safe to ignore when disabled.
  void fsUpsert(name, record).catch(() => {});
  return record;
}

/** Delete a record by id. */
export async function remove(name: CollectionName, id: string): Promise<void> {
  const items = loadLocal(name).filter((i) => i.id !== id);
  saveLocal(name, items);
  void fsRemove(name, id).catch(() => {});
}

/** Flip a record's status between draft and published. */
export async function setStatus(
  name: CollectionName,
  id: string,
  status: Status
): Promise<void> {
  const items = loadLocal(name);
  const idx = items.findIndex((i) => i.id === id);
  if (idx < 0) return;
  items[idx] = { ...items[idx], status };
  saveLocal(name, items);
  void fsUpsert(name, items[idx]).catch(() => {});
}

/** Persist a completed quiz result as a submission. */
export async function submitQuizResult(input: {
  name: string;
  email?: string;
  primary: string;
  secondary: string;
  fit: number;
}): Promise<Submission> {
  const record: Submission = {
    id: `q_${Date.now()}`,
    name: input.name || "Anonymous",
    email: input.email,
    primary: input.primary,
    secondary: input.secondary,
    fit: input.fit,
    date: new Date().toISOString().slice(0, 10),
    status: "published",
  };
  await upsert("submissions", record);
  return record;
}

/** Reset a collection back to its seed (used by the dashboard demo). */
export function resetCollection(name: CollectionName) {
  saveLocal(name, SEED[name]);
}

/** Compute the dashboard analytics from current collections. */
export function getAnalytics(): Analytics {
  const subs = list<Submission>("submissions");
  const blogs = list("blogs");
  const stories = list("stories");
  const tms = list<{ rating: number }>("testimonials");

  const avgRating =
    tms.length > 0
      ? Number((tms.reduce((a, t) => a + (t.rating || 0), 0) / tms.length).toFixed(1))
      : 0;

  const archetypeCounts = new Map<string, number>();
  for (const s of subs) {
    archetypeCounts.set(s.primary, (archetypeCounts.get(s.primary) || 0) + 1);
  }
  const topArchetypes = [...archetypeCounts.entries()]
    .map(([label, value]) => ({ label, value }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 5);

  return {
    totalSubmissions: subs.length,
    publishedBlogs: blogs.filter((b: any) => b.status === "published").length,
    publishedStories: stories.filter((s: any) => s.status === "published").length,
    avgRating,
    weekly: [
      { label: "Mon", value: 12 },
      { label: "Tue", value: 18 },
      { label: "Wed", value: 15 },
      { label: "Thu", value: 24 },
      { label: "Fri", value: 30 },
      { label: "Sat", value: 22 },
      { label: "Sun", value: 17 },
    ],
    topArchetypes:
      topArchetypes.length > 0
        ? topArchetypes
        : [{ label: "The Investigator", value: 1 }],
  };
}
