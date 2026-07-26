import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { BlogCard } from "@/components/BlogCard";
import { blogs, getBlog } from "@/data/blogs";
import { formatDate } from "@/lib/utils";

export function generateStaticParams() {
  return blogs.map((b) => ({ slug: b.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const blog = getBlog(params.slug);
  if (!blog) return { title: "Article not found" };
  return { title: blog.title, description: blog.excerpt };
}

export default function BlogDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const blog = getBlog(params.slug);
  if (!blog) notFound();

  const related = blogs
    .filter((b) => b.slug !== blog.slug && b.status === "published")
    .slice(0, 3);

  return (
    <>
      <article className="px-3 pt-28 sm:px-4 sm:pt-32">
        <Container className="max-w-[760px]">
          <Reveal>
            <Link
              href="/blogs"
              className="inline-flex items-center gap-2 text-sm font-medium text-stone transition-colors hover:text-ink"
            >
              <ArrowLeft className="h-4 w-4" /> Back to the journal
            </Link>
          </Reveal>

          <Reveal delay={0.05}>
            <div className="mt-8 flex flex-wrap items-center gap-3 text-sm text-stone">
              <span className="rounded-full bg-forest/[0.06] px-3 py-1 text-[11px] font-medium uppercase tracking-[0.16em] text-moss">
                {blog.category}
              </span>
              <span>{formatDate(blog.date)}</span>
              <span aria-hidden>·</span>
              <span>{blog.readMinutes} min read</span>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <h1 className="display mt-5 text-[clamp(2rem,4.4vw,3.2rem)] text-ink">
              {blog.title}
            </h1>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="mt-7 flex items-center gap-3 border-y border-line py-5">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-forest font-display text-sm font-semibold text-cloud">
                {blog.author.charAt(0)}
              </span>
              <div className="text-sm">
                <div className="font-semibold text-ink">{blog.author}</div>
                <div className="text-xs text-stone">Author of The Backbench Founder</div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.16}>
            <div className="mt-8 space-y-6 text-[18px] leading-[1.75] text-ink/80">
              <p className="font-display text-xl font-medium text-ink">
                {blog.excerpt}
              </p>
              {blog.body.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </Reveal>

          <Reveal>
            <div className="mt-12 rounded-4xl bg-forest p-8 text-cloud sm:p-10">
              <h2 className="font-display text-2xl font-semibold">
                Curious where you fit?
              </h2>
              <p className="mt-3 max-w-md text-sage">
                Take the free founder quiz and discover where to start, with real
                next steps.
              </p>
              <ButtonLink
                href="/quiz"
                variant="cream"
                size="lg"
                withArrow
                className="mt-6"
              >
                Take the quiz
              </ButtonLink>
            </div>
          </Reveal>
        </Container>
      </article>

      <section className="py-20 sm:py-24">
        <Container>
          <h2 className="display text-[clamp(1.6rem,3vw,2.2rem)] text-ink">
            Keep reading
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {related.map((b, i) => (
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
