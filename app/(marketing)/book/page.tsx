import type { Metadata } from "next";
import { Star, Check, BookOpen, Quote } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BookCover3D } from "@/components/book/BookCover3D";
import { book } from "@/data/book";

export const metadata: Metadata = {
  title: "The Book",
  description: `${book.title} by ${book.author} — ${book.subtitle}`,
};

export default function BookPage() {
  return (
    <>
      {/* Hero: the opening book */}
      <section className="px-3 pt-24 sm:px-4 sm:pt-28">
        <Container className="max-w-[1280px] px-0 sm:px-0">
          <div className="grain relative overflow-hidden rounded-[2.5rem] bg-forest px-6 py-16 sm:rounded-6xl sm:px-12 sm:py-20">
            <div
              className="pointer-events-none absolute -right-24 top-0 h-80 w-80 rounded-full bg-honey/15 blur-3xl"
              aria-hidden
            />
            <div className="relative grid items-center gap-14 lg:grid-cols-[1fr_1fr]">
              <div className="text-cloud">
                <span className="eyebrow text-sage">The featured book</span>
                <h1 className="display mt-5 text-[clamp(2.4rem,5vw,4rem)] text-cloud">
                  {book.title}
                </h1>
                <p className="mt-4 text-lg text-sage">{book.subtitle}</p>

                <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-sage">
                  <span className="inline-flex items-center gap-1.5">
                    <Star className="h-4 w-4 fill-honey text-honey" />
                    <span className="font-semibold text-cloud">
                      {book.rating}
                    </span>
                    <span>({book.reviews.toLocaleString()})</span>
                  </span>
                  <span aria-hidden>·</span>
                  <span>by {book.author}</span>
                  <span aria-hidden>·</span>
                  <span>{book.pages} pages</span>
                </div>

                <p className="mt-6 max-w-md leading-relaxed text-sage">
                  {book.description}
                </p>

                <div className="mt-9 flex flex-wrap items-center gap-3">
                  <ButtonLink
                    href="#buy"
                    variant="cream"
                    size="lg"
                    withArrow
                  >
                    Buy for {book.price}
                  </ButtonLink>
                  <span className="text-sm text-sage">
                    {book.formats.join(" · ")} · {book.publisher}
                  </span>
                </div>
              </div>

              {/* The signature interaction */}
              <div className="flex justify-center py-6">
                <BookCover3D />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Pull quote */}
      <section className="py-20 sm:py-24">
        <Container>
          <Reveal>
            <figure className="mx-auto max-w-3xl text-center">
              <Quote className="mx-auto h-8 w-8 text-honey" />
              <blockquote className="mt-6 font-display text-[clamp(1.6rem,3.4vw,2.4rem)] font-medium leading-snug text-ink">
                &ldquo;{book.pullQuote}&rdquo;
              </blockquote>
              <figcaption className="mt-6 text-sm uppercase tracking-[0.16em] text-moss">
                From the introduction
              </figcaption>
            </figure>
          </Reveal>
        </Container>
      </section>

      {/* Chapters + what's inside */}
      <section id="chapters" className="scroll-mt-28 pb-8 sm:pb-12">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
            <div>
              <SectionHeading
                eyebrow="Inside the book"
                title="Ten chapters, one playbook."
              />
              <ol className="mt-10 divide-y divide-line">
                {book.chapters.map((c, i) => (
                  <Reveal key={c.n} delay={i * 0.04}>
                    <li className="flex items-baseline gap-5 py-5">
                      <span className="font-display text-lg font-semibold text-honey">
                        {c.n}
                      </span>
                      <span className="font-display text-xl font-medium text-ink">
                        {c.title}
                      </span>
                    </li>
                  </Reveal>
                ))}
              </ol>
            </div>

            <Reveal>
              <div id="buy" className="scroll-mt-28 rounded-6xl bg-cloud p-8 shadow-card ring-1 ring-black/[0.03] sm:p-10">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-moss/15 text-moss">
                  <BookOpen className="h-5 w-5" />
                </span>
                <h3 className="mt-5 font-display text-2xl font-semibold text-ink">
                  What you&apos;ll take away
                </h3>
                <ul className="mt-6 space-y-3">
                  {book.takeaways.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-[15px] text-ink/80">
                      <Check className="mt-0.5 h-5 w-5 flex-none text-moss" />
                      {f}
                    </li>
                  ))}
                </ul>

                <div className="mt-8 border-t border-line pt-6">
                  <ButtonLink href={book.buyUrl} size="lg" withArrow className="w-full">
                    Get your copy — {book.price}
                  </ButtonLink>
                  <p className="mt-3 text-center text-xs text-stone">
                    {book.formats.join(" & ")} · Published by {book.publisher}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
