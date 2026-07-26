import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { StoryCard } from "@/components/StoryCard";
import { stories } from "@/data/stories";

export const metadata: Metadata = {
  title: "Stories",
  description:
    "Real journeys from students who launched their first venture with The Backbench Founder.",
};

export default function StoriesPage() {
  const published = stories.filter((s) => s.status === "published");

  return (
    <>
      <PageHeader
        eyebrow="Stories"
        title="Quiet reroutes, not fresh starts."
        intro="The best ventures often start small and quiet. Here are real students who stopped waiting, built something of their own, and the first move that got them going."
      />

      <section className="py-16 sm:py-20">
        <Container>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {published.map((s, i) => (
              <Reveal key={s.id} delay={i * 0.06}>
                <StoryCard story={s} />
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="mt-16 flex flex-col items-center gap-5 rounded-6xl bg-cloud p-10 text-center shadow-card ring-1 ring-black/[0.03] sm:p-14">
              <h2 className="display text-[clamp(1.6rem,3.4vw,2.4rem)] text-ink">
                Your story could start with one quiz.
              </h2>
              <p className="max-w-md text-stone">
                Ten quiet minutes is often all it takes to see the next right
                move.
              </p>
              <ButtonLink href="/quiz" size="lg" withArrow>
                Take the founder quiz
              </ButtonLink>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
