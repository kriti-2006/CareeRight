import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const steps = [
  {
    n: "01",
    title: "Read the playbook",
    body: "No heavy funding, no elite network, no advanced tech. Learn the no-code tools and bootstrap mindset that let you start from the classroom.",
  },
  {
    n: "02",
    title: "Build & validate",
    body: "Ship a first version without writing code, find your first ten users, and test the idea against real people before building more.",
  },
  {
    n: "03",
    title: "Launch & earn",
    body: "Turn attention into your first revenue with a zero-budget approach — and launch your venture before you ever graduate.",
  },
];

export function HowItWorks() {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="The method"
          title="From backbench to founder — in three moves."
          intro="You don't need permission or a perfect plan. You need a problem worth solving, tools that don't cost a fortune, and the nerve to start now."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.08}>
              <div className="relative h-full rounded-4xl bg-cloud p-8 shadow-card ring-1 ring-black/[0.03]">
                <span className="font-display text-5xl font-semibold text-honey/40">
                  {s.n}
                </span>
                <h3 className="mt-4 font-display text-xl font-semibold text-ink">
                  {s.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-stone">
                  {s.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
