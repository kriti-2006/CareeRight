"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Compass,
  Sparkles,
  Check,
  RefreshCw,
  Briefcase,
  Target,
} from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import {
  quizQuestions,
  scoreQuiz,
  dimensionLabels,
  type Dimension,
  type QuizResult,
} from "@/data/quiz";
import { submitQuizResult } from "@/services/dataService";

const ease = [0.16, 1, 0.3, 1] as const;

type Stage = "intro" | "question" | "computing" | "result";

const accentMap: Record<
  string,
  { bar: string; soft: string; text: string; ring: string }
> = {
  moss: { bar: "bg-moss", soft: "bg-moss/15", text: "text-moss", ring: "ring-moss/25" },
  forest: { bar: "bg-forest", soft: "bg-forest/[0.08]", text: "text-forest", ring: "ring-forest/20" },
  honey: { bar: "bg-honey", soft: "bg-honey/20", text: "text-honeydeep", ring: "ring-honey/30" },
  sage: { bar: "bg-sage", soft: "bg-sage/25", text: "text-forest", ring: "ring-sage/40" },
};

export function QuizExperience() {
  const reduce = useReducedMotion();
  const [stage, setStage] = useState<Stage>("intro");
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [result, setResult] = useState<QuizResult | null>(null);

  const q = quizQuestions[index];
  const progress = ((index + (stage === "result" ? 1 : 0)) / quizQuestions.length) * 100;

  const slide = {
    enter: (d: number) => ({ opacity: 0, x: reduce ? 0 : d * 40 }),
    center: { opacity: 1, x: 0 },
    exit: (d: number) => ({ opacity: 0, x: reduce ? 0 : d * -40 }),
  };

  function choose(optionIndex: number) {
    const next = { ...answers, [q.id]: optionIndex };
    setAnswers(next);
    setDir(1);
    window.setTimeout(() => {
      if (index < quizQuestions.length - 1) {
        setIndex((i) => i + 1);
      } else {
        setStage("computing");
        window.setTimeout(() => {
          setResult(scoreQuiz(next));
          setStage("result");
        }, 1400);
      }
    }, 280);
  }

  function back() {
    if (index === 0) {
      setStage("intro");
      return;
    }
    setDir(-1);
    setIndex((i) => i - 1);
  }

  function restart() {
    setAnswers({});
    setIndex(0);
    setResult(null);
    setStage("intro");
  }

  return (
    <div className="mx-auto w-full max-w-3xl">
      {/* Progress rail (hidden on intro & result-of-computing) */}
      {stage === "question" && (
        <div className="mb-8">
          <div className="mb-3 flex items-center justify-between text-xs font-medium text-stone">
            <span className="uppercase tracking-[0.18em] text-moss">
              {q.section}
            </span>
            <span>
              {index + 1} / {quizQuestions.length}
            </span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-ink/[0.06]">
            <motion.div
              className="h-full rounded-full bg-moss"
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5, ease }}
            />
          </div>
        </div>
      )}

      <AnimatePresence mode="wait" custom={dir}>
        {/* INTRO */}
        {stage === "intro" && (
          <motion.div
            key="intro"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.5, ease }}
            className="rounded-6xl bg-cloud p-8 text-center shadow-card ring-1 ring-black/[0.03] sm:p-14"
          >
            <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-moss/15 text-moss">
              <Compass className="h-6 w-6" />
            </span>
            <h1 className="display mt-6 text-[clamp(2rem,4.4vw,3rem)] text-ink">
              Find your founder strengths.
            </h1>
            <p className="mx-auto mt-5 max-w-md text-lg leading-relaxed text-stone">
              A free companion to the book. A few honest questions about how you
              like to build — no wrong answers, just go with your instinct.
            </p>
            <div className="mx-auto mt-8 flex max-w-sm flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-stone">
              <span>· About 5 minutes</span>
              <span>· No sign-up</span>
              <span>· Free result</span>
            </div>
            <button
              onClick={() => setStage("question")}
              className="pill mx-auto mt-9 h-14 gap-3 bg-forest px-8 text-base font-medium text-cloud shadow-soft transition-all duration-300 ease-out-expo hover:-translate-y-0.5 hover:bg-forest-deep hover:shadow-lift focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-honey focus-visible:ring-offset-2 focus-visible:ring-offset-cloud"
            >
              Begin the quiz
              <span className="grid h-8 w-8 place-items-center rounded-full bg-cloud/15">
                <ArrowRight className="h-4 w-4" />
              </span>
            </button>
          </motion.div>
        )}

        {/* QUESTION */}
        {stage === "question" && (
          <motion.div
            key={q.id}
            custom={dir}
            variants={slide}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.4, ease }}
            className="rounded-6xl bg-cloud p-7 shadow-card ring-1 ring-black/[0.03] sm:p-10"
          >
            <h2 className="font-display text-2xl font-semibold leading-snug text-ink sm:text-3xl">
              {q.prompt}
            </h2>
            {q.helper && <p className="mt-3 text-stone">{q.helper}</p>}

            <div className="mt-7 space-y-3">
              {q.options.map((opt, i) => {
                const selected = answers[q.id] === i;
                return (
                  <button
                    key={opt.label}
                    onClick={() => choose(i)}
                    className={`group flex w-full items-center gap-4 rounded-2xl border px-5 py-4 text-left text-[15px] transition-all duration-200 ${
                      selected
                        ? "border-moss bg-moss/[0.08] text-ink"
                        : "border-line bg-paper/40 text-ink/80 hover:border-moss/40 hover:bg-moss/[0.04]"
                    }`}
                  >
                    <span
                      className={`grid h-8 w-8 flex-none place-items-center rounded-full text-sm font-semibold transition-colors ${
                        selected
                          ? "bg-moss text-cloud"
                          : "bg-ink/[0.05] text-stone group-hover:bg-moss/15 group-hover:text-moss"
                      }`}
                    >
                      {selected ? (
                        <Check className="h-4 w-4" />
                      ) : (
                        String.fromCharCode(65 + i)
                      )}
                    </span>
                    {opt.label}
                  </button>
                );
              })}
            </div>

            <div className="mt-8 flex items-center justify-between">
              <button
                onClick={back}
                className="inline-flex items-center gap-2 text-sm font-medium text-stone transition-colors hover:text-ink"
              >
                <ArrowLeft className="h-4 w-4" /> Back
              </button>
              <span className="text-xs text-stone">
                Pick the closest answer
              </span>
            </div>
          </motion.div>
        )}

        {/* COMPUTING */}
        {stage === "computing" && (
          <motion.div
            key="computing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center rounded-6xl bg-forest p-14 text-center text-cloud shadow-card"
          >
            <motion.span
              className="grid h-16 w-16 place-items-center rounded-full bg-cloud/10 text-honey"
              animate={{ rotate: reduce ? 0 : 360 }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "linear" }}
            >
              <Compass className="h-7 w-7" />
            </motion.span>
            <h2 className="display mt-7 text-2xl text-cloud sm:text-3xl">
              Reading your signals…
            </h2>
            <p className="mt-3 text-sage">Matching your answers to a founder profile.</p>
          </motion.div>
        )}

        {/* RESULT */}
        {stage === "result" && result && (
          <ResultView key="result" result={result} onRestart={restart} reduce={!!reduce} />
        )}
      </AnimatePresence>
    </div>
  );
}

function ResultView({
  result,
  onRestart,
  reduce,
}: {
  result: QuizResult;
  onRestart: () => void;
  reduce: boolean;
}) {
  const { primary, secondary, fit, scores } = result;
  const a = accentMap[primary.accent] ?? accentMap.moss;
  const maxScore = useMemo(
    () => Math.max(...Object.values(scores), 1),
    [scores]
  );

  const [saved, setSaved] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  async function save(e: React.FormEvent) {
    e.preventDefault();
    await submitQuizResult({
      name,
      email,
      primary: primary.title,
      secondary: secondary.title,
      fit,
    });
    setSaved(true);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease }}
      className="space-y-6"
    >
      {/* Headline card */}
      <div className="grain relative overflow-hidden rounded-6xl bg-forest p-8 text-cloud shadow-lift sm:p-12">
        <div
          className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-honey/20 blur-3xl"
          aria-hidden
        />
        <div className="relative flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-cloud/10 px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-sage">
              <Sparkles className="h-3.5 w-3.5" /> Your founder profile
            </span>
            <h1 className="display mt-5 text-[clamp(2.2rem,5vw,3.6rem)] text-cloud">
              {primary.title}
            </h1>
            <p className="mt-3 max-w-md text-lg text-sage">{primary.tagline}</p>
            <p className="mt-2 text-sm text-sage/80">
              with a strong{" "}
              <span className="font-medium text-cloud">
                {secondary.title.replace("The ", "")}
              </span>{" "}
              streak
            </p>
          </div>

          {/* Fit ring */}
          <div className="relative mx-auto h-32 w-32 flex-none sm:mx-0">
            <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
              <circle cx="60" cy="60" r="52" fill="none" stroke="rgba(252,250,245,0.12)" strokeWidth="10" />
              <motion.circle
                cx="60"
                cy="60"
                r="52"
                fill="none"
                stroke="#C69B4B"
                strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray={2 * Math.PI * 52}
                initial={{ strokeDashoffset: 2 * Math.PI * 52 }}
                animate={{ strokeDashoffset: 2 * Math.PI * 52 * (1 - fit / 100) }}
                transition={{ duration: 1.3, ease, delay: 0.3 }}
              />
            </svg>
            <div className="absolute inset-0 grid place-items-center text-center">
              <div>
                <div className="font-display text-3xl font-semibold text-cloud">
                  {fit}%
                </div>
                <div className="text-[10px] uppercase tracking-[0.16em] text-sage">
                  fit
                </div>
              </div>
            </div>
          </div>
        </div>

        <p className="relative mt-8 max-w-2xl leading-relaxed text-sage">
          {primary.summary}
        </p>
      </div>

      {/* Roles + strengths + next steps */}
      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-4xl bg-cloud p-7 shadow-card ring-1 ring-black/[0.03]">
          <h3 className="flex items-center gap-2 font-display text-lg font-semibold text-ink">
            <Briefcase className="h-5 w-5 text-moss" /> Roles to explore
          </h3>
          <div className="mt-5 flex flex-wrap gap-2">
            {primary.roles.map((r) => (
              <span
                key={r}
                className={`rounded-full px-3.5 py-1.5 text-sm font-medium ring-1 ring-inset ${a.soft} ${a.text} ${a.ring}`}
              >
                {r}
              </span>
            ))}
          </div>

          <h3 className="mt-8 flex items-center gap-2 font-display text-lg font-semibold text-ink">
            <Sparkles className="h-5 w-5 text-moss" /> Your standout strengths
          </h3>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {primary.strengths.map((s) => (
              <li key={s} className="flex items-center gap-2 text-[15px] text-ink/80">
                <Check className="h-4 w-4 flex-none text-moss" /> {s}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-4xl bg-cloud p-7 shadow-card ring-1 ring-black/[0.03]">
          <h3 className="flex items-center gap-2 font-display text-lg font-semibold text-ink">
            <Target className="h-5 w-5 text-moss" /> Your next steps
          </h3>
          <ol className="mt-5 space-y-4">
            {primary.nextSteps.map((step, i) => (
              <li key={i} className="flex gap-3">
                <span className="grid h-7 w-7 flex-none place-items-center rounded-full bg-forest text-xs font-semibold text-cloud">
                  {i + 1}
                </span>
                <span className="text-[15px] leading-relaxed text-ink/80">
                  {step}
                </span>
              </li>
            ))}
          </ol>

          {/* Dimension breakdown */}
          <div className="mt-8 border-t border-line pt-6">
            <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-stone">
              Your profile
            </h4>
            <div className="mt-4 space-y-2.5">
              {(Object.keys(scores) as Dimension[])
                .sort((x, y) => scores[y] - scores[x])
                .map((dim) => (
                  <div key={dim} className="flex items-center gap-3">
                    <span className="w-24 flex-none text-xs text-stone">
                      {dimensionLabels[dim]}
                    </span>
                    <div className="h-2 flex-1 overflow-hidden rounded-full bg-ink/[0.06]">
                      <motion.div
                        className="h-full rounded-full bg-moss"
                        initial={{ width: 0 }}
                        animate={{ width: `${(scores[dim] / maxScore) * 100}%` }}
                        transition={{ duration: 1, ease, delay: 0.2 }}
                      />
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div>

      {/* Save + CTA */}
      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-4xl bg-cloud p-7 shadow-card ring-1 ring-black/[0.03]">
          {saved ? (
            <div className="flex h-full flex-col items-start justify-center">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-moss/15 text-moss">
                <Check className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-display text-lg font-semibold text-ink">
                Result saved
              </h3>
              <p className="mt-2 text-sm text-stone">
                We&apos;ve saved your direction. You can retake the quiz any time
                to see how it shifts.
              </p>
            </div>
          ) : (
            <form onSubmit={save}>
              <h3 className="font-display text-lg font-semibold text-ink">
                Save your result
              </h3>
              <p className="mt-1 text-sm text-stone">
                Keep a copy of your direction and next steps.
              </p>
              <div className="mt-4 space-y-3">
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full rounded-2xl border border-line bg-paper/50 px-4 py-3 text-[15px] outline-none focus:border-moss focus:bg-cloud focus:ring-2 focus:ring-moss/20"
                />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email (optional)"
                  className="w-full rounded-2xl border border-line bg-paper/50 px-4 py-3 text-[15px] outline-none focus:border-moss focus:bg-cloud focus:ring-2 focus:ring-moss/20"
                />
                <button
                  type="submit"
                  className="pill h-12 w-full gap-2 bg-forest text-[15px] font-medium text-cloud transition-all hover:bg-forest-deep"
                >
                  Save my result <Check className="h-4 w-4" />
                </button>
              </div>
            </form>
          )}
        </div>

        <div className="flex flex-col justify-center rounded-4xl bg-forest p-7 text-cloud shadow-card">
          <h3 className="font-display text-xl font-semibold">
            Read the book next
          </h3>
          <p className="mt-2 text-sage">
            {primary.nextSteps[primary.nextSteps.length - 1]}
          </p>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/book" variant="cream" withArrow>
              Explore the book
            </ButtonLink>
            <button
              onClick={onRestart}
              className="pill h-12 gap-2 bg-cloud/10 px-5 text-[15px] font-medium text-cloud ring-1 ring-cloud/15 transition-colors hover:bg-cloud/15"
            >
              <RefreshCw className="h-4 w-4" /> Retake
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
