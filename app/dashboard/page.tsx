"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Inbox,
  FileText,
  Sparkles,
  Star,
  ArrowUpRight,
} from "lucide-react";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { StatCard, MiniBars } from "@/components/dashboard/Stats";
import { Badge } from "@/components/ui/Badge";
import { getAnalytics, list } from "@/services/dataService";
import type { Analytics, Submission } from "@/services/types";
import { formatDate } from "@/lib/utils";

export default function DashboardOverview() {
  const [analytics, setAnalytics] = useState<Analytics | null>(null);
  const [subs, setSubs] = useState<Submission[]>([]);

  useEffect(() => {
    const refresh = () => {
      setAnalytics(getAnalytics());
      setSubs(list<Submission>("submissions").slice(0, 5));
    };
    refresh();
    window.addEventListener("careerright:change", refresh);
    return () => window.removeEventListener("careerright:change", refresh);
  }, []);

  return (
    <div className="space-y-8">
      <DashboardHeader
        title="Welcome back"
        subtitle="Here's what's happening across The Backbench Founder today."
      />

      {/* Stat cards */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Quiz submissions"
          value={analytics?.totalSubmissions ?? "—"}
          delta="+12%"
          icon={Inbox}
        />
        <StatCard
          label="Published blogs"
          value={analytics?.publishedBlogs ?? "—"}
          icon={FileText}
        />
        <StatCard
          label="Published stories"
          value={analytics?.publishedStories ?? "—"}
          icon={Sparkles}
        />
        <StatCard
          label="Average rating"
          value={analytics?.avgRating ?? "—"}
          delta="+0.1"
          icon={Star}
        />
      </div>

      {/* Chart + archetypes */}
      <div className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
        <div className="rounded-4xl bg-cloud p-7 shadow-card ring-1 ring-black/[0.03]">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold text-ink">
              Quizzes this week
            </h2>
            <span className="text-sm text-stone">Last 7 days</span>
          </div>
          {analytics && <MiniBars data={analytics.weekly} className="mt-8" />}
        </div>

        <div className="rounded-4xl bg-cloud p-7 shadow-card ring-1 ring-black/[0.03]">
          <h2 className="font-display text-lg font-semibold text-ink">
            Top archetypes
          </h2>
          <div className="mt-6 space-y-4">
            {analytics?.topArchetypes.map((a) => {
              const max = analytics.topArchetypes[0].value || 1;
              return (
                <div key={a.label}>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-ink">{a.label}</span>
                    <span className="text-stone">{a.value}</span>
                  </div>
                  <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-ink/[0.06]">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-moss to-sage"
                      style={{ width: `${(a.value / max) * 100}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Recent submissions */}
      <div className="rounded-4xl bg-cloud p-7 shadow-card ring-1 ring-black/[0.03]">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-lg font-semibold text-ink">
            Recent submissions
          </h2>
          <Link
            href="/dashboard/submissions"
            className="inline-flex items-center gap-1 text-sm font-medium text-moss hover:text-forest"
          >
            View all <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-5 divide-y divide-line">
          {subs.map((s) => (
            <div
              key={s.id}
              className="flex items-center gap-4 py-3.5 text-sm"
            >
              <span className="grid h-9 w-9 flex-none place-items-center rounded-full bg-sage/30 font-display text-sm font-semibold text-forest">
                {s.name.charAt(0)}
              </span>
              <div className="min-w-0 flex-1">
                <div className="truncate font-medium text-ink">{s.name}</div>
                <div className="truncate text-xs text-stone">
                  {s.primary} · {s.fit}% fit
                </div>
              </div>
              <span className="hidden text-xs text-stone sm:block">
                {formatDate(s.date)}
              </span>
              <Badge tone={s.status === "published" ? "published" : "draft"}>
                {s.status}
              </Badge>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
