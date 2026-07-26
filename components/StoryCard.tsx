import { ArrowRight } from "lucide-react";
import type { Story } from "@/data/stories";

export function StoryCard({ story }: { story: Story }) {
  return (
    <figure className="flex h-full flex-col rounded-4xl bg-cloud p-7 shadow-card ring-1 ring-black/[0.03]">
      <div className="flex items-center gap-2 text-sm">
        <span className="rounded-full bg-ink/[0.05] px-3 py-1 font-medium text-stone">
          {story.from}
        </span>
        <ArrowRight className="h-4 w-4 text-honey" />
        <span className="rounded-full bg-moss/15 px-3 py-1 font-medium text-moss">
          {story.to}
        </span>
      </div>

      <blockquote className="mt-6 flex-1 font-display text-lg font-medium leading-snug text-ink">
        &ldquo;{story.quote}&rdquo;
      </blockquote>

      <p className="mt-5 text-[15px] leading-relaxed text-stone">{story.body}</p>

      <figcaption className="mt-6 flex items-center gap-3 border-t border-line pt-5">
        <span className="grid h-10 w-10 place-items-center rounded-full bg-forest font-display text-sm font-semibold text-cloud">
          {story.name.charAt(0)}
        </span>
        <div className="text-sm">
          <div className="font-semibold text-ink">{story.name}</div>
          <div className="text-xs uppercase tracking-[0.14em] text-moss">
            {story.tag}
          </div>
        </div>
      </figcaption>
    </figure>
  );
}
