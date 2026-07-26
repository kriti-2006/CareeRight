import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { BlogCard } from "@/components/BlogCard";
import { blogs } from "@/data/blogs";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Journal",
  description:
    "Short, honest essays on choosing work that fits — without the hustle-culture noise.",
};

export default function BlogsPage() {
  const published = blogs.filter((b) => b.status === "published");
  const [featured, ...rest] = published;

  return (
    <>
      <PageHeader
        eyebrow="The journal"
        title="Ideas worth thinking about slowly."
        intro="Honest, practical writing on starting up as a student — bootstrapping, no-code, validation, and launching before you graduate."
      />

      <section className="py-16 sm:py-20">
        <Container>
          {featured && (
            <Reveal>
              <Link
                href={`/blogs/${featured.slug}`}
                className="group grid overflow-hidden rounded-6xl bg-forest text-cloud shadow-card ring-1 ring-black/[0.03] lg:grid-cols-[1.1fr_0.9fr]"
              >
                <div className="grain relative p-8 sm:p-12">
                  <span className="rounded-full bg-cloud/10 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.16em] text-sage">
                    {featured.category}
                  </span>
                  <h2 className="display mt-6 text-[clamp(1.8rem,3.6vw,2.8rem)] text-cloud">
                    {featured.title}
                  </h2>
                  <p className="mt-4 max-w-lg text-sage">{featured.excerpt}</p>
                  <div className="mt-8 flex items-center gap-3 text-sm text-sage">
                    <span className="font-medium text-cloud">
                      {featured.author}
                    </span>
                    <span aria-hidden>·</span>
                    <span>{formatDate(featured.date)}</span>
                    <span aria-hidden>·</span>
                    <span>{featured.readMinutes} min read</span>
                  </div>
                </div>
                <div className="relative hidden items-center justify-center bg-moss/20 lg:flex">
                  <span className="grid h-16 w-16 place-items-center rounded-full bg-cloud text-forest transition-transform duration-300 ease-out-expo group-hover:scale-110">
                    <ArrowUpRight className="h-6 w-6" />
                  </span>
                </div>
              </Link>
            </Reveal>
          )}

          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((b, i) => (
              <Reveal key={b.slug} delay={i * 0.06}>
                <BlogCard blog={b} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
