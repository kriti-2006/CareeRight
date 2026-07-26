import { type LucideIcon, TrendingUp } from "lucide-react";

export function StatCard({
  label,
  value,
  delta,
  icon: Icon,
}: {
  label: string;
  value: string | number;
  delta?: string;
  icon: LucideIcon;
}) {
  return (
    <div className="rounded-4xl bg-cloud p-6 shadow-card ring-1 ring-black/[0.03]">
      <div className="flex items-center justify-between">
        <span className="grid h-10 w-10 place-items-center rounded-2xl bg-moss/15 text-moss">
          <Icon className="h-5 w-5" />
        </span>
        {delta && (
          <span className="inline-flex items-center gap-1 rounded-full bg-moss/10 px-2.5 py-1 text-xs font-medium text-moss">
            <TrendingUp className="h-3.5 w-3.5" />
            {delta}
          </span>
        )}
      </div>
      <div className="mt-5 font-display text-3xl font-semibold text-ink">
        {value}
      </div>
      <div className="mt-1 text-sm text-stone">{label}</div>
    </div>
  );
}

export function MiniBars({
  data,
  className,
}: {
  data: { label: string; value: number }[];
  className?: string;
}) {
  const max = Math.max(...data.map((d) => d.value), 1);
  return (
    <div className={className}>
      <div className="flex h-40 items-end gap-3">
        {data.map((d) => (
          <div key={d.label} className="flex flex-1 flex-col items-center gap-2">
            <div
              className="w-full rounded-t-lg bg-gradient-to-t from-moss to-sage transition-all"
              style={{ height: `${(d.value / max) * 100}%` }}
              title={`${d.label}: ${d.value}`}
            />
            <span className="text-[11px] text-stone">{d.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
