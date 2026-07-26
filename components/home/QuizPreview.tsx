"use client";

import { motion } from "framer-motion";
import { Compass, Clock, ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

const ease = [0.16, 1, 0.3, 1] as const;

const sampleOptions = [
  "Spotting a problem people keep complaining about",
  "Building a rough version and shipping it fast",
  "Designing how the product looks and feels",
  "Talking to users and selling the idea",
];

export function QuizPreview() {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <div className="grain relative overflow-hidden rounded-6xl bg-forest px-6 py-14 text-cloud sm:px-14 sm:py-20">
          <div
            className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-moss/30 blur-3xl"
            aria-hidden
          />
          <div className="relative grid items-center gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
            <div>
              <span className="eyebrow text-sage">The companion quiz</span>
              <h2 className="display mt-5 text-[clamp(2rem,4.4vw,3.4rem)] text-cloud">
                Not sure where <br />
                to start? Find out.
              </h2>
              <p className="mt-5 max-w-md text-lg leading-relaxed text-sage">
                A free companion to the book. Answer a few honest questions and
                discover your founder strengths — where you should begin, and
                which chapters to read first.
              </p>

              <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm text-sage">
                <span className="inline-flex items-center gap-2">
                  <Clock className="h-4 w-4" /> About 5 minutes
                </span>
                <span className="inline-flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4" /> No sign-up to start
                </span>
                <span className="inline-flex items-center gap-2">
                  <Compass className="h-4 w-4" /> Personalised result
                </span>
              </div>

              <div className="mt-10">
                <ButtonLink href="/quiz" variant="cream" size="lg" withArrow>
                  Start the quiz
                </ButtonLink>
              </div>
            </div>

            {/* Sample question card */}
            <Reveal>
              <div className="rounded-4xl bg-cloud p-6 text-ink shadow-lift sm:p-8">
                <div className="flex items-center justify-between text-xs font-medium text-stone">
                  <span className="uppercase tracking-[0.18em] text-moss">
                    Question 1 of 8
                  </span>
                  <span>Interests</span>
                </div>
                <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-ink/[0.06]">
                  <motion.div
                    className="h-full rounded-full bg-moss"
                    initial={{ width: "0%" }}
                    whileInView={{ width: "12.5%" }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9, ease, delay: 0.2 }}
                  />
                </div>

                <h3 className="mt-6 font-display text-xl font-semibold leading-snug">
                  When you picture starting something, what pulls you first?
                </h3>

                <div className="mt-5 space-y-2.5">
                  {sampleOptions.map((opt, i) => (
                    <motion.div
                      key={opt}
                      initial={{ opacity: 0, y: 8 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, ease, delay: 0.15 + i * 0.08 }}
                      className={`flex items-center gap-3 rounded-2xl border px-4 py-3 text-[15px] transition-colors ${
                        i === 0
                          ? "border-moss/40 bg-moss/[0.08] text-ink"
                          : "border-line bg-paper/40 text-stone"
                      }`}
                    >
                      <span
                        className={`grid h-6 w-6 flex-none place-items-center rounded-full text-xs font-semibold ${
                          i === 0
                            ? "bg-moss text-cloud"
                            : "bg-ink/[0.05] text-stone"
                        }`}
                      >
                        {String.fromCharCode(65 + i)}
                      </span>
                      {opt}
                    </motion.div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
