import type { Metadata } from "next";
import { Star } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { TestimonialCard } from "@/components/TestimonialCard";
import { testimonials } from "@/data/testimonials";
import { book } from "@/data/book";

export const metadata: Metadata = {
  title: "Reviews",
  description: "What readers say about The Backbench Founder by Dr. Arpit Sharma.",
};

export default function TestimonialsPage() {
  const published = testimonials.filter((t) => t.status === "published");
  const avg =
    published.reduce((a, t) => a + t.rating, 0) / (published.length || 1);

  return (
    <>
      <PageHeader
        eyebrow="Reviews"
        title="What readers say about the book."
        intro="We hear the same thing again and again: practical, honest, and finally doable. Here's what readers say in their own words."
      />

      <section className="py-16 sm:py-20">
        <Container>
          <Reveal>
            <div className="mb-12 flex flex-wrap items-center justify-center gap-8 rounded-6xl bg-forest px-8 py-10 text-cloud">
              <div className="text-center">
                <div className="font-display text-5xl font-semibold">
                  {avg.toFixed(1)}
                </div>
                <div className="mt-2 flex justify-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-honey text-honey" />
                  ))}
                </div>
                <div className="mt-2 text-xs uppercase tracking-[0.14em] text-sage">
                  average rating
                </div>
              </div>
              <div className="h-16 w-px bg-cloud/15" aria-hidden />
              <div className="text-center">
                <div className="font-display text-5xl font-semibold">{book.reviews}</div>
                <div className="mt-3 text-xs uppercase tracking-[0.14em] text-sage">
                  reader reviews
                </div>
              </div>
              <div className="h-16 w-px bg-cloud/15" aria-hidden />
              <div className="text-center">
                <div className="font-display text-5xl font-semibold">10</div>
                <div className="mt-3 text-xs uppercase tracking-[0.14em] text-sage">
                  chapters, one playbook
                </div>
              </div>
            </div>
          </Reveal>

          <div className="columns-1 gap-6 sm:columns-2 lg:columns-3 [&>*]:mb-6">
            {published.map((t) => (
              <TestimonialCard key={t.id} t={t} />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
