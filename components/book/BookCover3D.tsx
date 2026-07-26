"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { book } from "@/data/book";

const ease = [0.16, 1, 0.3, 1] as const;

/**
 * A cinematic hardcover book that opens on its hinge.
 * The front cover swings out on the left spine, inner pages fan,
 * and the first spread of content fades in.
 */
export function BookCover3D() {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();

  const swing = reduce ? -20 : -168;

  return (
    <div className="flex flex-col items-center">
      <div
        className="book-scene relative"
        style={{ width: 300, height: 496 }}
      >
        {/* Ground shadow */}
        <motion.div
          className="absolute left-1/2 top-[92%] h-8 rounded-[100%] bg-ink/25 blur-2xl"
          animate={{
            width: open ? 360 : 240,
            x: "-50%",
            opacity: open ? 0.35 : 0.28,
          }}
          transition={{ duration: 1, ease }}
        />

        <motion.div
          className="preserve-3d relative h-full w-full"
          animate={{
            x: open ? 150 : 0,
            rotateY: open ? 6 : reduce ? 0 : -18,
            rotateX: reduce ? 0 : 6,
          }}
          transition={{ duration: 1.1, ease }}
          style={{ transformStyle: "preserve-3d" }}
        >
          {/* Back cover */}
          <div
            className="absolute inset-0 rounded-r-[6px] rounded-l-[3px] bg-forest-deep shadow-lift"
            style={{ transform: "translateZ(-14px)" }}
          />

          {/* Page block (thickness) */}
          {[10, 7, 4].map((z, i) => (
            <div
              key={z}
              className="absolute inset-y-[6px] left-[6px] right-[4px] rounded-r-sm bg-[#F1EAD8]"
              style={{
                transform: `translateZ(-${z}px)`,
                filter: `brightness(${0.9 + i * 0.03})`,
              }}
            />
          ))}

          {/* Inner right page (revealed content) */}
          <div className="absolute inset-y-[6px] left-[6px] right-[4px] overflow-hidden rounded-r-sm bg-[#FBF6EA] px-6 py-8 shadow-inner">
            <AnimatePresence>
              {open && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, ease, delay: 0.55 }}
                >
                  <p className="font-serif text-[11px] uppercase tracking-[0.24em] text-honeydeep">
                    Introduction
                  </p>
                  <p className="mt-4 font-serif text-[15px] italic leading-relaxed text-ink/80">
                    &ldquo;{book.pullQuote}&rdquo;
                  </p>
                  <div className="mt-5 space-y-2">
                    {book.chapters.slice(0, 4).map((c) => (
                      <div key={c.n} className="flex gap-3 text-[12px] text-ink/70">
                        <span className="font-serif text-honeydeep">{c.n}</span>
                        <span className="font-serif">{c.title}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Fanning loose pages */}
          {!reduce &&
            [1, 2, 3].map((p) => (
              <motion.div
                key={p}
                className="absolute inset-y-[7px] left-[6px] right-[5px] origin-left rounded-r-sm bg-[#FCF8EE] backface-hidden"
                style={{ transformStyle: "preserve-3d" }}
                animate={{ rotateY: open ? -18 * p - 6 : 0 }}
                transition={{ duration: 1, ease, delay: open ? 0.08 * p : 0 }}
              />
            ))}

          {/* Front cover (swings open) */}
          <motion.div
            className="preserve-3d absolute inset-0 origin-left"
            style={{ transformStyle: "preserve-3d" }}
            animate={{ rotateY: open ? swing : 0 }}
            transition={{ duration: 1.15, ease }}
          >
            {/* Front face */}
            <div
              className="backface-hidden absolute inset-0 overflow-hidden rounded-r-[6px] rounded-l-[3px] shadow-lift"
              style={{ backfaceVisibility: "hidden" }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={book.cover}
                alt={`Cover of ${book.title} by ${book.author}`}
                className="h-full w-full object-cover"
              />
              {/* Spine shading */}
              <div className="absolute inset-y-0 left-0 w-6 bg-gradient-to-r from-black/40 to-transparent" />
              {/* Sheen */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-white/15" />
            </div>

            {/* Inside face of the cover */}
            <div
              className="absolute inset-0 rounded-l-[6px] rounded-r-[3px] bg-[#EFE7D5] px-6 py-8"
              style={{
                transform: "rotateY(180deg)",
                backfaceVisibility: "hidden",
              }}
            >
              <AnimatePresence>
                {open && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.6 }}
                    className="flex h-full flex-col justify-center text-center"
                  >
                    <p className="font-serif text-xs uppercase tracking-[0.3em] text-honeydeep">
                      A book by
                    </p>
                    <p className="mt-3 font-serif text-2xl text-ink">{book.author}</p>
                    <div className="mx-auto mt-4 h-px w-16 bg-honey/50" />
                    <p className="mt-4 px-2 font-serif text-[13px] italic leading-relaxed text-ink/70">
                      For students who refuse to wait for permission to begin.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Toggle */}
      <button
        onClick={() => setOpen((v) => !v)}
        className="pill mt-10 h-12 gap-3 bg-forest px-6 text-[15px] font-medium text-cloud shadow-soft transition-all duration-300 ease-out-expo hover:-translate-y-0.5 hover:bg-forest-deep hover:shadow-lift focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-honey focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
        aria-pressed={open}
      >
        {open ? "Close the book" : "Open the book"}
        <span className="grid h-8 w-8 place-items-center rounded-full bg-cloud/15">
          <motion.svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            animate={{ rotate: open ? 180 : 0 }}
            transition={{ duration: 0.4, ease }}
          >
            <path
              d="M6 9l6 6 6-6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </motion.svg>
        </span>
      </button>
    </div>
  );
}
