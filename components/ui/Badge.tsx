import { cn } from "@/lib/utils";

type Tone = "draft" | "published" | "neutral" | "honey";

const tones: Record<Tone, string> = {
  published: "bg-moss/15 text-moss ring-moss/20",
  draft: "bg-honey/15 text-honeydeep ring-honey/25",
  neutral: "bg-ink/[0.05] text-stone ring-black/5",
  honey: "bg-honey/20 text-honeydeep ring-honey/30",
};

export function Badge({
  tone = "neutral",
  children,
  className,
}: {
  tone?: Tone;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-medium ring-1 ring-inset",
        tones[tone],
        className
      )}
    >
      {children}
    </span>
  );
}
