import type { Metadata } from "next";
import { Rocket, Wrench, Users, GraduationCap } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { book } from "@/data/book";

export const metadata: Metadata = {
  title: "The Author",
  description: `${book.author}, author of ${book.title} — entrepreneur, educator, and mentor to thousands of student founders.`,
};

const principles = [
  {
    icon: Rocket,
    title: "Zero-budget, student-first",
    body: "You don't need funding or permission to begin. His ventures — and his teaching — start from what a student can build today, for free.",
  },
  {
    icon: Wrench,
    title: "Execution over theory",
    body: "Everything he shares was learned hands-on across product, sales, and growth — through building and shipping, not lecturing.",
  },
  {
    icon: Users,
    title: "Built with real users",
    body: "Attracting thousands of users taught him what to prioritise and what to avoid. Validation with real people comes before everything.",
  },
  {
    icon: GraduationCap,
    title: "Grounded, not glamorous",
    body: "A PhD in Entrepreneurship, but a philosophy rooted in the gritty reality of building, failing, and starting again.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="The author"
        title="Meet Dr. Arpit Sharma."
        intro="An entrepreneur and educator who has spent years building startups and teaching students to do the same — without waiting for graduation, funding, or permission."
      />

      {/* Bio / philosophy */}
      <section className="py-20 sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
            <Reveal>
              <div className="grain relative overflow-hidden rounded-6xl bg-forest p-8 text-cloud sm:p-12">
                <span className="grid h-24 w-24 place-items-center rounded-full bg-cloud/10 ring-1 ring-cloud/15">
                  <span className="font-display text-3xl font-bold text-cloud">
                    AS
                  </span>
                </span>
                <p className="mt-8 font-display text-2xl font-medium leading-snug sm:text-3xl">
                  &ldquo;{book.coverQuote}&rdquo;
                </p>
                <p className="mt-6 text-sage">
                  It's the question that runs through everything he builds and
                  teaches — and the reason he wrote {book.title}.
                </p>
              </div>
            </Reveal>

            <div className="flex flex-col justify-center">
              <Reveal>
                <span className="eyebrow">His story</span>
              </Reveal>
              <Reveal delay={0.05}>
                <h2 className="display mt-5 text-[clamp(1.8rem,3.6vw,2.6rem)] text-ink">
                  Built two startups. Mentored thousands.
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <div className="mt-6 space-y-4 text-[17px] leading-relaxed text-stone">
                  <p>{book.authorBio}</p>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      {/* Principles */}
      <section className="py-20 sm:py-24">
        <Container>
          <SectionHeading
            align="center"
            eyebrow="What he teaches"
            title="The principles behind the playbook."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {principles.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.06}>
                <div className="h-full rounded-4xl bg-cloud p-7 shadow-card ring-1 ring-black/[0.03]">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-moss/15 text-moss">
                    <v.icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-semibold text-ink">
                    {v.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-stone">
                    {v.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Book CTA */}
      <section className="pb-24 pt-4">
        <Container>
          <Reveal>
            <div className="grid items-center gap-10 rounded-6xl bg-cloud p-8 shadow-card ring-1 ring-black/[0.03] sm:grid-cols-[0.5fr_1fr] sm:p-12">
              <div className="mx-auto w-40">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={book.cover}
                  alt={`Cover of ${book.title}`}
                  className="w-full rounded-r-lg rounded-l-sm shadow-lift"
                />
              </div>
              <div>
                <span className="eyebrow">His book</span>
                <h3 className="mt-4 font-display text-2xl font-semibold text-ink sm:text-3xl">
                  {book.title}
                </h3>
                <p className="mt-3 max-w-md text-[15px] leading-relaxed text-stone">
                  {book.subtitle} — a practical playbook for students who refuse
                  to wait.
                </p>
                <div className="mt-6">
                  <ButtonLink href="/book" size="lg" withArrow>
                    Explore the book
                  </ButtonLink>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
