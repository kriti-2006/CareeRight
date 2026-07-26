import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Blog } from "@/data/blogs";
import { formatDate } from "@/lib/utils";

export function BlogCard({ blog }: { blog: Blog }) {
  return (
    <Link
      href={`/blogs/${blog.slug}`}
      className="group flex h-full flex-col rounded-4xl bg-cloud p-7 shadow-card ring-1 ring-black/[0.03] transition-all duration-300 ease-out-expo hover:-translate-y-1 hover:shadow-lift"
    >
      <div className="flex items-center justify-between">
        <span className="rounded-full bg-forest/[0.06] px-3 py-1 text-[11px] font-medium uppercase tracking-[0.16em] text-moss">
          {blog.category}
        </span>
        <span className="grid h-9 w-9 place-items-center rounded-full bg-ink/[0.04] text-stone transition-all duration-300 ease-out-expo group-hover:bg-forest group-hover:text-cloud">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>

      <h3 className="mt-6 font-display text-xl font-semibold leading-snug text-ink transition-colors group-hover:text-forest">
        {blog.title}
      </h3>
      <p className="mt-3 flex-1 text-[15px] leading-relaxed text-stone">
        {blog.excerpt}
      </p>

      <div className="mt-6 flex items-center gap-3 border-t border-line pt-5 text-xs text-stone">
        <span className="font-medium text-ink">{blog.author}</span>
        <span aria-hidden>·</span>
        <span>{formatDate(blog.date)}</span>
        <span aria-hidden>·</span>
        <span>{blog.readMinutes} min read</span>
      </div>
    </Link>
  );
}
