"use client";

import { motion } from "framer-motion";
import { Star, BookOpen, Headphones, Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { book } from "@/data/book";

const ease = [0.16, 1, 0.3, 1] as const;

export function FeaturedBook() {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          {/* Cover */}
          <Reveal className="order-last lg:order-first">
            <div className="relative mx-auto w-fit [perspective:1600px]">
              <div
                className="pointer-events-none absolute -inset-8 rounded-full bg-honey/15 blur-3xl"
                aria-hidden
              />
              <motion.div
                initial={{ rotateY: -22, rotateX: 6 }}
                whileInView={{ rotateY: -14, rotateX: 4 }}
                whileHover={{ rotateY: -6, rotateX: 2, scale: 1.02 }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease }}
                className="relative [transform-style:preserve-3d]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={book.cover}
                  alt={`Cover of ${book.title}`}
                  width={300}
                  height={420}
                  className="rounded-r-xl rounded-l-sm shadow-lift"
                />
                <div
                  className="absolute inset-y-0 left-0 w-8 rounded-l-sm bg-gradient-to-r from-black/45 to-transparent"
                  aria-hidden
                />
              </motion.div>
            </div>
          </Reveal>

          {/* Details */}
          <div>
            <Reveal>
              <span className="eyebrow">The book</span>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="display mt-5 text-[clamp(2rem,4.4vw,3.4rem)] text-ink">
                {book.title}
              </h2>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="mt-3 text-lg text-moss">{book.subtitle}</p>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-stone">
                <span className="inline-flex items-center gap-1.5">
                  <Star className="h-4 w-4 fill-honey text-honey" />
                  <span className="font-semibold text-ink">{book.rating}</span>
                  <span>({book.reviews.toLocaleString()} reviews)</span>
                </span>
                <span aria-hidden>·</span>
                <span>by {book.author}</span>
                <span aria-hidden>·</span>
                <span>{book.pages} pages</span>
                <span aria-hidden>·</span>
                <span className="font-semibold text-ink">{book.price}</span>
              </div>
            </Reveal>

            <Reveal delay={0.16}>
              <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-stone">
                {book.description}
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <ul className="mt-7 grid max-w-xl gap-2.5 sm:grid-cols-2">
                {book.takeaways.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-ink/80">
                    <Check className="mt-0.5 h-4 w-4 flex-none text-moss" />
                    {f}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.24}>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <ButtonLink href="/book" size="lg" withArrow>
                  Open the book
                </ButtonLink>
                <div className="flex items-center gap-3 text-sm text-stone">
                  <BookOpen className="h-4 w-4" />
                  <span>{book.formats.join(" · ")}</span>
                  <Headphones className="h-4 w-4" />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
