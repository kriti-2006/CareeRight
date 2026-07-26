import { GraduationCap, Rocket, Users } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { book } from "@/data/book";

const credentials = [
  { icon: Rocket, label: "2 startups built & scaled" },
  { icon: Users, label: "Thousands of students mentored" },
  { icon: GraduationCap, label: "PhD in Entrepreneurship" },
];

export function AuthorSection() {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          {/* Portrait / monogram */}
          <Reveal>
            <div className="relative mx-auto w-full max-w-[340px]">
              <div className="grain relative aspect-[4/5] overflow-hidden rounded-6xl bg-forest shadow-lift">
                <div className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-honey/20 blur-3xl" />
                <div className="flex h-full flex-col items-center justify-center px-8 text-center">
                  <span className="grid h-28 w-28 place-items-center rounded-full bg-cloud/10 ring-1 ring-cloud/15">
                    <span className="font-display text-4xl font-bold text-cloud">
                      AS
                    </span>
                  </span>
                  <p className="mt-6 font-display text-2xl font-semibold text-cloud">
                    {book.author}
                  </p>
                  <p className="mt-1 text-sm text-sage">
                    Founder · Educator · Author
                  </p>
                  <div className="mx-auto mt-4 h-px w-14 bg-honey/50" />
                  <p className="mt-4 font-serif text-sm italic leading-relaxed text-sage/90">
                    &ldquo;Building, failing, and starting again.&rdquo;
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Bio */}
          <div>
            <Reveal>
              <span className="eyebrow">The author</span>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="display mt-5 text-[clamp(2rem,4.4vw,3.2rem)] text-ink">
                Written by someone who has actually built.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-stone">
                {book.authorBio}
              </p>
            </Reveal>

            <Reveal delay={0.16}>
              <ul className="mt-8 flex flex-col gap-3">
                {credentials.map((c) => (
                  <li key={c.label} className="flex items-center gap-3">
                    <span className="grid h-10 w-10 flex-none place-items-center rounded-2xl bg-moss/15 text-moss">
                      <c.icon className="h-5 w-5" />
                    </span>
                    <span className="text-[15px] font-medium text-ink">
                      {c.label}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.22}>
              <div className="mt-9">
                <ButtonLink href="/about" variant="outline" size="lg" withArrow>
                  More about the author
                </ButtonLink>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
