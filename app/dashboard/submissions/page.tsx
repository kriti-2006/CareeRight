"use client";

import { Trash2 } from "lucide-react";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { Badge } from "@/components/ui/Badge";
import { useCollection } from "@/hooks/useCollection";
import type { Submission } from "@/services/types";
import { formatDate } from "@/lib/utils";

export default function DashboardSubmissions() {
  const { items, ready, setStatus, remove } =
    useCollection<Submission>("submissions");

  return (
    <div className="space-y-8">
      <DashboardHeader
        title="Quiz submissions"
        subtitle="Everyone who has completed the founder quiz."
      />

      <div className="overflow-hidden rounded-4xl bg-cloud shadow-card ring-1 ring-black/[0.03]">
        <div className="hidden grid-cols-[1fr_1fr_80px_120px_110px] items-center gap-4 border-b border-line px-6 py-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-stone sm:grid">
          <span>Person</span>
          <span>Result</span>
          <span>Fit</span>
          <span>Date</span>
          <span className="text-right">Status</span>
        </div>

        {!ready ? (
          <div className="px-6 py-16 text-center text-sm text-stone">Loading…</div>
        ) : items.length === 0 ? (
          <div className="px-6 py-16 text-center text-sm text-stone">
            No submissions yet. Take the quiz to see one appear here.
          </div>
        ) : (
          <ul className="divide-y divide-line">
            {items.map((s) => (
              <li
                key={s.id}
                className="grid grid-cols-1 gap-2 px-6 py-4 text-sm sm:grid-cols-[1fr_1fr_80px_120px_110px] sm:items-center sm:gap-4"
              >
                <div className="flex items-center gap-3">
                  <span className="grid h-9 w-9 flex-none place-items-center rounded-full bg-sage/30 font-display text-sm font-semibold text-forest">
                    {s.name.charAt(0)}
                  </span>
                  <div className="min-w-0">
                    <div className="truncate font-medium text-ink">{s.name}</div>
                    {s.email && (
                      <div className="truncate text-xs text-stone">{s.email}</div>
                    )}
                  </div>
                </div>
                <div className="text-ink">
                  {s.primary}
                  <span className="text-stone"> / {s.secondary}</span>
                </div>
                <div className="font-medium text-moss">{s.fit}%</div>
                <div className="text-stone">{formatDate(s.date)}</div>
                <div className="flex items-center justify-end gap-2">
                  <button
                    onClick={() =>
                      setStatus(
                        s.id,
                        s.status === "published" ? "draft" : "published"
                      )
                    }
                  >
                    <Badge tone={s.status === "published" ? "published" : "draft"}>
                      {s.status}
                    </Badge>
                  </button>
                  <button
                    onClick={() => remove(s.id)}
                    className="grid h-8 w-8 place-items-center rounded-full text-stone transition-colors hover:bg-red-50 hover:text-red-500"
                    aria-label="Delete submission"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
