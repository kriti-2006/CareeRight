import { Star } from "lucide-react";
import type { Testimonial } from "@/data/testimonials";

export function TestimonialCard({ t }: { t: Testimonial }) {
  return (
    <figure className="break-inside-avoid rounded-4xl bg-cloud p-7 shadow-card ring-1 ring-black/[0.03]">
      <div className="flex gap-0.5" aria-label={`${t.rating} out of 5`}>
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={
              i < t.rating
                ? "h-4 w-4 fill-honey text-honey"
                : "h-4 w-4 text-line"
            }
          />
        ))}
      </div>

      <blockquote className="mt-5 text-[17px] leading-relaxed text-ink">
        &ldquo;{t.quote}&rdquo;
      </blockquote>

      <figcaption className="mt-6 flex items-center gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-full bg-sage/40 font-display text-sm font-semibold text-forest">
          {t.name.charAt(0)}
        </span>
        <div className="text-sm">
          <div className="font-semibold text-ink">{t.name}</div>
          <div className="text-xs text-stone">{t.role}</div>
        </div>
      </figcaption>
    </figure>
  );
}
