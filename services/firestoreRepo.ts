/**
 * Firestore repository — the primary read/write path when Firebase is
 * configured. Every mutation also mirrors to Supabase via the sync layer.
 * When Firebase is disabled these functions return null so callers fall
 * back to the local store.
 */
import {
  collection as fsCollection,
  doc,
  getDocs,
  setDoc,
  deleteDoc,
} from "firebase/firestore";
import { firestore, firebaseEnabled } from "@/lib/firebase";
import { mirrorToSupabase } from "./sync";
import type { CollectionName } from "./types";

export async function fsList<T>(name: CollectionName): Promise<T[] | null> {
  if (!firebaseEnabled || !firestore) return null;
  const snap = await getDocs(fsCollection(firestore, name));
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }) as T);
}

export async function fsUpsert<T extends { id: string }>(
  name: CollectionName,
  record: T
): Promise<T | null> {
  if (!firebaseEnabled || !firestore) return null;
  await setDoc(doc(firestore, name, record.id), record, { merge: true });
  await mirrorToSupabase("upsert", name, record as never);
  return record;
}

export async function fsRemove(
  name: CollectionName,
  id: string
): Promise<boolean | null> {
  if (!firebaseEnabled || !firestore) return null;
  await deleteDoc(doc(firestore, name, id));
  await mirrorToSupabase("delete", name, { id });
  return true;
}
