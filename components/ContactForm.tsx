"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Send } from "lucide-react";

const topics = ["General enquiry", "The book", "Speaking & press", "Partnerships"];

const field =
  "w-full rounded-2xl border border-line bg-paper/50 px-4 py-3.5 text-[15px] text-ink placeholder:text-stone/70 outline-none transition-colors focus:border-moss focus:bg-cloud focus:ring-2 focus:ring-moss/20";
const label = "mb-2 block text-sm font-medium text-ink";

export function ContactForm() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    topic: topics[0],
    message: "",
  });

  const update = (k: keyof typeof form) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    // In production this would post to an API route / Firebase function.
    setSent(true);
  };

  return (
    <div className="rounded-6xl bg-cloud p-7 shadow-card ring-1 ring-black/[0.03] sm:p-10">
      <AnimatePresence mode="wait">
        {sent ? (
          <motion.div
            key="done"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center py-10 text-center"
          >
            <span className="grid h-14 w-14 place-items-center rounded-full bg-moss/15 text-moss">
              <Check className="h-6 w-6" />
            </span>
            <h3 className="mt-5 font-display text-2xl font-semibold text-ink">
              Message sent
            </h3>
            <p className="mt-2 max-w-sm text-stone">
              Thanks, {form.name || "there"}. We read every message and usually
              reply within two working days.
            </p>
            <button
              onClick={() => {
                setSent(false);
                setForm({ name: "", email: "", topic: topics[0], message: "" });
              }}
              className="mt-6 text-sm font-medium text-moss hover:text-forest"
            >
              Send another
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onSubmit={submit}
            className="space-y-5"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className={label} htmlFor="name">
                  Your name
                </label>
                <input
                  id="name"
                  required
                  value={form.name}
                  onChange={update("name")}
                  placeholder="Jordan Ellis"
                  className={field}
                />
              </div>
              <div>
                <label className={label} htmlFor="email">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={update("email")}
                  placeholder="you@example.com"
                  className={field}
                />
              </div>
            </div>

            <div>
              <label className={label} htmlFor="topic">
                What&apos;s it about?
              </label>
              <select
                id="topic"
                value={form.topic}
                onChange={update("topic")}
                className={field}
              >
                {topics.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </div>

            <div>
              <label className={label} htmlFor="message">
                Message
              </label>
              <textarea
                id="message"
                required
                rows={5}
                value={form.message}
                onChange={update("message")}
                placeholder="Tell us how we can help…"
                className={`${field} resize-none`}
              />
            </div>

            <button
              type="submit"
              className="pill w-full gap-3 bg-forest py-4 text-[15px] font-medium text-cloud shadow-soft transition-all duration-300 ease-out-expo hover:-translate-y-0.5 hover:bg-forest-deep hover:shadow-lift focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-honey focus-visible:ring-offset-2 focus-visible:ring-offset-cloud"
            >
              Send message
              <Send className="h-4 w-4" />
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
