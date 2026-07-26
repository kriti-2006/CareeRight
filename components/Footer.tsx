import Link from "next/link";
import { site } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";

export function Footer() {
  return (
    <footer className="mt-24 pb-8">
      <Container>
        {/* CTA band */}
        <div className="grain relative overflow-hidden rounded-6xl bg-forest px-6 py-14 text-cloud sm:px-14 sm:py-20">
          <div
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-honey/20 blur-3xl"
            aria-hidden
          />
          <div className="relative grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-end">
            <div>
              <span className="eyebrow text-sage">Your next move</span>
              <h2 className="display mt-5 text-[clamp(2rem,4.6vw,3.6rem)] text-cloud">
                Stop waiting for graduation. <br />
                Start building before it ends.
              </h2>
              <p className="mt-5 max-w-lg text-lg text-sage">
                The Backbench Founder is a practical playbook for students who
                refuse to wait. Get your copy, or take the free companion quiz
                first.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-end">
              <ButtonLink href="/book#buy" variant="cream" size="lg" withArrow className="w-full sm:w-auto">
                Buy the book
              </ButtonLink>
              <ButtonLink
                href="/quiz"
                variant="ghost"
                size="lg"
                className="w-full text-cloud hover:bg-cloud/10 sm:w-auto"
              >
                Take the quiz
              </ButtonLink>
            </div>
          </div>
        </div>

        {/* Link columns */}
        <div className="mt-16 grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div>
            <Link href="/" className="flex items-center gap-2">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-forest text-cloud">
                <span className="font-display text-lg font-bold">B</span>
              </span>
              <span className="font-display text-2xl font-bold tracking-tightest">
                Backbench<span className="text-moss">Founder</span>
              </span>
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-stone">
              A practical playbook for student founders — how to launch,
              validate, and earn your first revenue before you graduate. By
              Dr. Arpit Sharma.
            </p>
            <div className="mt-6 flex gap-2">
              {site.social.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  className="rounded-full bg-ink/[0.05] px-3.5 py-2 text-xs font-medium text-stone transition-colors hover:bg-ink/[0.08] hover:text-ink"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          {Object.entries(site.footerNav).map(([heading, links]) => (
            <div key={heading}>
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-ink">
                {heading}
              </h3>
              <ul className="mt-5 space-y-3">
                {links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="text-sm text-stone transition-colors hover:text-ink"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-line pt-8 text-sm text-stone sm:flex-row">
          <p>
            © {new Date().getFullYear()} {site.name}. Crafted with care.
          </p>
          <p>Since {site.founded}</p>
        </div>
      </Container>
    </footer>
  );
}
