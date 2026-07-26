"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Star, Rocket, BookOpen } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { site } from "@/data/site";
import { book } from "@/data/book";

const ease = [0.16, 1, 0.3, 1] as const;

function BookVisual() {
  const reduce = useReducedMotion();
  return (
    <div className="relative mx-auto w-full max-w-[400px]">
      <div className="absolute inset-8 rounded-full bg-honey/20 blur-3xl" aria-hidden />

      <motion.div
        initial={{ opacity: 0, y: 30, rotateY: reduce ? 0 : -18, rotateX: 8 }}
        animate={{ opacity: 1, y: 0, rotateY: reduce ? 0 : -14, rotateX: 6 }}
        transition={{ duration: 1.1, ease }}
        whileHover={reduce ? undefined : { rotateY: -6, rotateX: 3, y: -6 }}
        className="relative mx-auto w-[74%]"
        style={{ transformStyle: "preserve-3d", perspective: 1200 }}
      >
        <div className="relative overflow-hidden rounded-r-xl rounded-l-md shadow-lift ring-1 ring-black/10">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={book.cover}
            alt={`Cover of ${book.title} by ${book.author}`}
            className="block h-full w-full object-cover"
          />
          <div className="absolute inset-y-0 left-0 w-5 bg-gradient-to-r from-black/35 to-transparent" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-white/20" />
        </div>
        <div className="absolute -bottom-6 left-1/2 h-8 w-3/4 -translate-x-1/2 rounded-[100%] bg-ink/30 blur-2xl" aria-hidden />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease, delay: 0.7 }}
        className="absolute -left-1 top-8 flex items-center gap-2 rounded-full bg-cloud/95 py-2 pl-2 pr-4 shadow-lift ring-1 ring-black/5 backdrop-blur sm:-left-6"
      >
        <span className="grid h-8 w-8 place-items-center rounded-full bg-honey/20 text-honeydeep">
          <Star className="h-4 w-4 fill-honey text-honey" />
        </span>
        <div className="leading-tight">
          <p className="text-sm font-semibold text-ink">{book.rating} / 5</p>
          <p className="text-[11px] text-stone">{book.reviews} reviews</p>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16, x: 10 }}
        animate={{ opacity: 1, y: 0, x: 0 }}
        transition={{ duration: 0.8, ease, delay: 0.9 }}
        className="absolute -right-2 bottom-10 w-[184px] rounded-3xl bg-cloud/95 p-4 shadow-lift ring-1 ring-black/5 backdrop-blur sm:-right-6"
      >
        <div className="flex items-center gap-2 text-moss">
          <Rocket className="h-4 w-4" />
          <span className="text-[11px] font-semibold uppercase tracking-[0.18em]">
            The method
          </span>
        </div>
        <p className="mt-2 font-display text-[15px] font-semibold leading-tight text-ink">
          No-code. Bootstrap. Launch before you graduate.
        </p>
      </motion.div>
    </div>
  );
}

export function Hero() {
  return (
    <section className="px-3 pt-24 sm:px-4 sm:pt-28">
      <Container className="max-w-[1280px] px-0 sm:px-0">
        <div className="grain relative overflow-hidden rounded-[2.5rem] bg-forest px-6 py-14 sm:rounded-6xl sm:px-12 sm:py-16 lg:px-16 lg:py-20">
          <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-moss/25 blur-3xl" aria-hidden />
          <div className="pointer-events-none absolute -bottom-20 right-10 h-80 w-80 rounded-full bg-honey/15 blur-3xl" aria-hidden />

          <div className="relative grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <motion.span
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease }}
                className="inline-flex items-center gap-2 rounded-full bg-cloud/10 px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.22em] text-sage ring-1 ring-cloud/10"
              >
                <BookOpen className="h-3.5 w-3.5" />
                A startup playbook for students
              </motion.span>

              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease, delay: 0.08 }}
                className="display mt-6 text-[clamp(2.5rem,6vw,4.6rem)] text-cloud"
              >
                Start building{" "}
                <span className="relative whitespace-nowrap text-honey">
                  before
                  <svg
                    className="absolute -bottom-2 left-0 w-full"
                    viewBox="0 0 300 12"
                    fill="none"
                    aria-hidden
                  >
                    <motion.path
                      d="M2 8C60 3 130 3 180 6C220 8 260 7 298 4"
                      stroke="#C69B4B"
                      strokeWidth="3"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 1, ease, delay: 0.7 }}
                    />
                  </svg>
                </span>{" "}
                you graduate.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease, delay: 0.18 }}
                className="mt-7 max-w-md text-lg leading-relaxed text-sage"
              >
                While your classmates chase placements, learn to launch,
                validate, and earn your first revenue — with no-code tools and a
                zero-budget approach. A practical playbook for students who
                refuse to wait.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease, delay: 0.26 }}
                className="mt-9 flex flex-col gap-3 sm:flex-row"
              >
                <ButtonLink href="/book#buy" variant="cream" size="lg" withArrow>
                  Buy the book · {book.price}
                </ButtonLink>
                <ButtonLink
                  href="/quiz"
                  variant="ghost"
                  size="lg"
                  className="text-cloud ring-1 ring-cloud/20 hover:bg-cloud/10"
                >
                  Take the founder quiz
                </ButtonLink>
              </motion.div>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, ease, delay: 0.4 }}
                className="mt-7 font-serif text-[15px] italic text-sage/90"
              >
                &ldquo;{book.coverQuote}&rdquo;
                <span className="mt-1 block text-xs not-italic tracking-wide text-sage/70">
                  — {book.author}
                </span>
              </motion.p>

              <motion.dl
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease, delay: 0.34 }}
                className="mt-10 flex flex-wrap gap-x-10 gap-y-5 border-t border-cloud/10 pt-8"
              >
                {site.stats.map((s) => (
                  <div key={s.label}>
                    <dt className="font-display text-3xl font-semibold text-cloud">
                      {s.value}
                    </dt>
                    <dd className="mt-1 text-xs uppercase tracking-[0.14em] text-sage">
                      {s.label}
                    </dd>
                  </div>
                ))}
              </motion.dl>
            </div>

            <div className="order-first lg:order-last">
              <BookVisual />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
