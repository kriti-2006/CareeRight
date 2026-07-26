import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Hero } from "@/components/home/Hero";
import { HowItWorks } from "@/components/home/HowItWorks";
import { FeaturedBook } from "@/components/home/FeaturedBook";
import { AuthorSection } from "@/components/home/AuthorSection";
import { QuizPreview } from "@/components/home/QuizPreview";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { BlogCard } from "@/components/BlogCard";
import { StoryCard } from "@/components/StoryCard";
import { TestimonialCard } from "@/components/TestimonialCard";
import { blogs } from "@/data/blogs";
import { stories } from "@/data/stories";
import { testimonials } from "@/data/testimonials";

function SeeAll({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-ink ring-1 ring-ink/15 transition-colors hover:bg-ink/[0.04]"
    >
      {children}
      <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-out-expo group-hover:translate-x-0.5" />
    </Link>
  );
}

export default function HomePage() {
  const publishedStories = stories.filter((s) => s.status === "published").slice(0, 3);
  const publishedBlogs = blogs.filter((b) => b.status === "published").slice(0, 3);
  const publishedTestimonials = testimonials
    .filter((t) => t.status === "published")
    .slice(0, 4);

  return (
    <>
      <Hero />
      <HowItWorks />
      <FeaturedBook />
      <AuthorSection />
      <QuizPreview />

      {/* Stories */}
      <section className="py-20 sm:py-28">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Founder stories"
              title="Students who started before they graduated."
              intro="Real journeys from readers who stopped waiting — and built something of their own from the classroom."
            />
            <SeeAll href="/stories">All stories</SeeAll>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {publishedStories.map((s, i) => (
              <Reveal key={s.id} delay={i * 0.06}>
                <StoryCard story={s} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Blogs */}
      <section className="py-20 sm:py-28">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="From the journal"
              title="Ideas worth thinking about slowly."
              intro="Short, honest essays on choosing work that fits — without the hustle-culture noise."
            />
            <SeeAll href="/blogs">Read the journal</SeeAll>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {publishedBlogs.map((b, i) => (
              <Reveal key={b.slug} delay={i * 0.06}>
                <BlogCard blog={b} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Testimonials */}
      <section className="py-20 sm:py-28">
        <Container>
          <SectionHeading
            align="center"
            eyebrow="Reviews"
            title="What readers say about the book."
            intro="A practical, honest playbook that finally makes starting feel possible — that's the review we hear most."
          />
          <div className="mt-12 columns-1 gap-6 sm:columns-2 lg:columns-2 [&>*]:mb-6">
            {publishedTestimonials.map((t) => (
              <TestimonialCard key={t.id} t={t} />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
