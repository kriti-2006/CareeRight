"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Pencil, Trash2, X, RotateCcw } from "lucide-react";
import { DashboardHeader } from "./DashboardHeader";
import { Badge } from "@/components/ui/Badge";
import { useCollection } from "@/hooks/useCollection";
import type { CollectionName } from "@/services/types";

export type Field = {
  key: string;
  label: string;
  type?: "text" | "textarea" | "select" | "number";
  options?: string[];
  placeholder?: string;
  full?: boolean;
};

export type Column<T> = {
  key: string;
  label: string;
  primary?: boolean;
  render?: (item: T) => React.ReactNode;
};

type Base = { id: string; status: "published" | "draft" };

export function ContentManager<T extends Base>({
  title,
  subtitle,
  collection,
  columns,
  fields,
  makeNew,
}: {
  title: string;
  subtitle: string;
  collection: CollectionName;
  columns: Column<T>[];
  fields: Field[];
  makeNew: () => T;
}) {
  const { items, ready, upsert, remove, setStatus, reset } = useCollection<T>(
    collection
  );
  const [editing, setEditing] = useState<T | null>(null);
  const [draft, setDraft] = useState<Record<string, any>>({});

  function openNew() {
    const base = makeNew();
    setEditing(base);
    setDraft(base as Record<string, any>);
  }
  function openEdit(item: T) {
    setEditing(item);
    setDraft(item as Record<string, any>);
  }
  function close() {
    setEditing(null);
    setDraft({});
  }
  async function saveDraft(publish?: boolean) {
    const record = {
      ...(draft as T),
      status: publish ? "published" : (draft.status as Base["status"]),
    } as T;
    await upsert(record);
    close();
  }

  return (
    <div className="space-y-8">
      <DashboardHeader
        title={title}
        subtitle={subtitle}
        actions={
          <>
            <button
              onClick={reset}
              className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-stone ring-1 ring-ink/15 transition-colors hover:bg-ink/[0.04] hover:text-ink"
            >
              <RotateCcw className="h-4 w-4" /> Reset demo
            </button>
            <button
              onClick={openNew}
              className="inline-flex items-center gap-2 rounded-full bg-forest px-4 py-2 text-sm font-medium text-cloud shadow-soft transition-colors hover:bg-forest-deep"
            >
              <Plus className="h-4 w-4" /> New
            </button>
          </>
        }
      />

      {/* Table */}
      <div className="overflow-hidden rounded-4xl bg-cloud shadow-card ring-1 ring-black/[0.03]">
        <div className="hidden grid-cols-[1fr_130px_120px] items-center gap-4 border-b border-line px-6 py-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-stone sm:grid">
          <span>{columns.find((c) => c.primary)?.label ?? "Title"}</span>
          <span>Status</span>
          <span className="text-right">Actions</span>
        </div>

        {!ready ? (
          <div className="px-6 py-16 text-center text-sm text-stone">Loading…</div>
        ) : items.length === 0 ? (
          <div className="px-6 py-16 text-center">
            <p className="text-stone">Nothing here yet.</p>
            <button
              onClick={openNew}
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-forest px-4 py-2 text-sm font-medium text-cloud"
            >
              <Plus className="h-4 w-4" /> Create the first one
            </button>
          </div>
        ) : (
          <ul className="divide-y divide-line">
            {items.map((item) => {
              const primaryCol = columns.find((c) => c.primary) ?? columns[0];
              return (
                <li
                  key={item.id}
                  className="grid grid-cols-1 gap-3 px-6 py-4 sm:grid-cols-[1fr_130px_120px] sm:items-center sm:gap-4"
                >
                  <div className="min-w-0">
                    <div className="truncate font-medium text-ink">
                      {primaryCol.render
                        ? primaryCol.render(item)
                        : (item as any)[primaryCol.key]}
                    </div>
                    {columns[1] && !columns[1].primary && (
                      <div className="mt-0.5 truncate text-xs text-stone">
                        {columns[1].render
                          ? columns[1].render(item)
                          : (item as any)[columns[1].key]}
                      </div>
                    )}
                  </div>

                  <button
                    onClick={() =>
                      setStatus(
                        item.id,
                        item.status === "published" ? "draft" : "published"
                      )
                    }
                    className="w-fit"
                    title="Toggle status"
                  >
                    <Badge tone={item.status === "published" ? "published" : "draft"}>
                      {item.status === "published" ? "Published" : "Draft"}
                    </Badge>
                  </button>

                  <div className="flex items-center gap-1 sm:justify-end">
                    <button
                      onClick={() => openEdit(item)}
                      className="grid h-9 w-9 place-items-center rounded-full text-stone transition-colors hover:bg-ink/[0.05] hover:text-ink"
                      aria-label="Edit"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => remove(item.id)}
                      className="grid h-9 w-9 place-items-center rounded-full text-stone transition-colors hover:bg-red-50 hover:text-red-500"
                      aria-label="Delete"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {/* Editor modal */}
      <AnimatePresence>
        {editing && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 grid place-items-end bg-ink/40 p-0 backdrop-blur-sm sm:place-items-center sm:p-6"
            onClick={close}
          >
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 40, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-t-6xl bg-paper p-7 shadow-lift sm:rounded-6xl sm:p-8"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-display text-xl font-semibold text-ink">
                  {items.some((i) => i.id === editing.id) ? "Edit" : "Create"} —{" "}
                  {title.replace(/s$/, "")}
                </h2>
                <button
                  onClick={close}
                  className="grid h-9 w-9 place-items-center rounded-full text-stone hover:bg-ink/[0.05]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {fields.map((f) => (
                  <div key={f.key} className={f.full ? "sm:col-span-2" : ""}>
                    <label className="mb-1.5 block text-sm font-medium text-ink">
                      {f.label}
                    </label>
                    {f.type === "textarea" ? (
                      <textarea
                        rows={4}
                        value={draft[f.key] ?? ""}
                        onChange={(e) =>
                          setDraft((d) => ({ ...d, [f.key]: e.target.value }))
                        }
                        placeholder={f.placeholder}
                        className="w-full resize-none rounded-2xl border border-line bg-cloud px-4 py-3 text-[15px] outline-none focus:border-moss focus:ring-2 focus:ring-moss/20"
                      />
                    ) : f.type === "select" ? (
                      <select
                        value={draft[f.key] ?? f.options?.[0]}
                        onChange={(e) =>
                          setDraft((d) => ({ ...d, [f.key]: e.target.value }))
                        }
                        className="w-full rounded-2xl border border-line bg-cloud px-4 py-3 text-[15px] outline-none focus:border-moss focus:ring-2 focus:ring-moss/20"
                      >
                        {f.options?.map((o) => (
                          <option key={o}>{o}</option>
                        ))}
                      </select>
                    ) : (
                      <input
                        type={f.type === "number" ? "number" : "text"}
                        value={draft[f.key] ?? ""}
                        onChange={(e) =>
                          setDraft((d) => ({
                            ...d,
                            [f.key]:
                              f.type === "number"
                                ? Number(e.target.value)
                                : e.target.value,
                          }))
                        }
                        placeholder={f.placeholder}
                        className="w-full rounded-2xl border border-line bg-cloud px-4 py-3 text-[15px] outline-none focus:border-moss focus:ring-2 focus:ring-moss/20"
                      />
                    )}
                  </div>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-end gap-3 border-t border-line pt-6">
                <button
                  onClick={close}
                  className="rounded-full px-5 py-2.5 text-sm font-medium text-stone hover:text-ink"
                >
                  Cancel
                </button>
                <button
                  onClick={() => saveDraft(false)}
                  className="rounded-full px-5 py-2.5 text-sm font-medium text-ink ring-1 ring-ink/15 transition-colors hover:bg-ink/[0.04]"
                >
                  Save as draft
                </button>
                <button
                  onClick={() => saveDraft(true)}
                  className="rounded-full bg-forest px-5 py-2.5 text-sm font-medium text-cloud shadow-soft transition-colors hover:bg-forest-deep"
                >
                  Save &amp; publish
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
