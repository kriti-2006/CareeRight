"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Save, Star } from "lucide-react";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { upsert } from "@/services/dataService";
import { book as seedBook } from "@/data/book";

const inputCls =
  "w-full rounded-2xl border border-line bg-cloud px-4 py-3 text-[15px] outline-none focus:border-moss focus:ring-2 focus:ring-moss/20";
const labelCls = "mb-1.5 block text-sm font-medium text-ink";

export default function DashboardBook() {
  const [form, setForm] = useState({
    title: seedBook.title,
    subtitle: seedBook.subtitle,
    author: seedBook.author,
    price: seedBook.price,
    pages: seedBook.pages,
    description: seedBook.description,
    pullQuote: seedBook.pullQuote,
  });
  const [saved, setSaved] = useState(false);

  const update =
    (k: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [k]: e.target.value }));

  async function save() {
    await upsert("books", { id: "primary-book", ...form });
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2500);
  }

  return (
    <div className="space-y-8">
      <DashboardHeader
        title="Book content"
        subtitle="Edit the details of the featured book shown across the site."
        actions={
          <button
            onClick={save}
            className="inline-flex items-center gap-2 rounded-full bg-forest px-4 py-2 text-sm font-medium text-cloud shadow-soft transition-colors hover:bg-forest-deep"
          >
            <Save className="h-4 w-4" /> Save changes
          </button>
        }
      />

      <AnimatePresence>
        {saved && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="flex items-center gap-2 rounded-2xl bg-moss/10 px-4 py-3 text-sm font-medium text-moss"
          >
            <Check className="h-4 w-4" /> Book content saved.
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid gap-6 lg:grid-cols-[1.4fr_0.6fr]">
        <div className="rounded-4xl bg-cloud p-7 shadow-card ring-1 ring-black/[0.03] sm:p-8">
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className={labelCls}>Title</label>
              <input className={inputCls} value={form.title} onChange={update("title")} />
            </div>
            <div className="sm:col-span-2">
              <label className={labelCls}>Subtitle</label>
              <input className={inputCls} value={form.subtitle} onChange={update("subtitle")} />
            </div>
            <div>
              <label className={labelCls}>Author</label>
              <input className={inputCls} value={form.author} onChange={update("author")} />
            </div>
            <div>
              <label className={labelCls}>Price</label>
              <input className={inputCls} value={form.price} onChange={update("price")} />
            </div>
            <div className="sm:col-span-2">
              <label className={labelCls}>Description</label>
              <textarea rows={5} className={`${inputCls} resize-none`} value={form.description} onChange={update("description")} />
            </div>
            <div className="sm:col-span-2">
              <label className={labelCls}>Pull quote</label>
              <textarea rows={3} className={`${inputCls} resize-none`} value={form.pullQuote} onChange={update("pullQuote")} />
            </div>
          </div>
        </div>

        {/* Live preview */}
        <div className="rounded-4xl bg-forest p-7 text-cloud shadow-card">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-sage">
            Live preview
          </p>
          <div className="mt-5 aspect-[3/4] w-24 rounded-lg bg-gradient-to-br from-forest-soft to-forest-deep shadow-lift ring-1 ring-cloud/10" />
          <h3 className="mt-5 font-display text-xl font-semibold text-cloud">
            {form.title}
          </h3>
          <p className="mt-2 text-sm text-sage">{form.subtitle}</p>
          <div className="mt-3 flex items-center gap-1.5 text-sm text-sage">
            <Star className="h-4 w-4 fill-honey text-honey" />
            <span className="font-medium text-cloud">{seedBook.rating}</span>
            <span>· {form.author}</span>
          </div>
          <p className="mt-4 text-xs leading-relaxed text-sage/90 line-clamp-6">
            {form.description}
          </p>
        </div>
      </div>
    </div>
  );
}
