"use client";

import { useEffect, useState } from "react";
import { Inbox, FileText, Sparkles, Star } from "lucide-react";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { StatCard, MiniBars } from "@/components/dashboard/Stats";
import { getAnalytics } from "@/services/dataService";
import type { Analytics } from "@/services/types";

export default function DashboardAnalytics() {
  const [analytics, setAnalytics] = useState<Analytics | null>(null);

  useEffect(() => {
    const refresh = () => setAnalytics(getAnalytics());
    refresh();
    window.addEventListener("careerright:change", refresh);
    return () => window.removeEventListener("careerright:change", refresh);
  }, []);

  return (
    <div className="space-y-8">
      <DashboardHeader
        title="Analytics"
        subtitle="A calm overview of how the book is performing."
      />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total submissions" value={analytics?.totalSubmissions ?? "—"} delta="+12%" icon={Inbox} />
        <StatCard label="Published blogs" value={analytics?.publishedBlogs ?? "—"} icon={FileText} />
        <StatCard label="Published stories" value={analytics?.publishedStories ?? "—"} icon={Sparkles} />
        <StatCard label="Average rating" value={analytics?.avgRating ?? "—"} delta="+0.1" icon={Star} />
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
        <div className="rounded-4xl bg-cloud p-7 shadow-card ring-1 ring-black/[0.03]">
          <h2 className="font-display text-lg font-semibold text-ink">
            Weekly quiz completions
          </h2>
          <p className="mt-1 text-sm text-stone">A steady, healthy rhythm.</p>
          {analytics && <MiniBars data={analytics.weekly} className="mt-8" />}
        </div>

        <div className="rounded-4xl bg-cloud p-7 shadow-card ring-1 ring-black/[0.03]">
          <h2 className="font-display text-lg font-semibold text-ink">
            Result distribution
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

      <div className="rounded-4xl border border-dashed border-line bg-cloud/50 p-7 text-sm text-stone">
        Analytics shown here are computed from your live content and quiz
        submissions. Connect Firebase and Supabase to persist and aggregate
        this data across sessions and devices.
      </div>
    </div>
  );
}
