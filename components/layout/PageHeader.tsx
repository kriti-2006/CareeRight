import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

export function PageHeader({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: React.ReactNode;
  intro?: string;
}) {
  return (
    <header className="px-3 pt-28 sm:px-4 sm:pt-32">
      <Container>
        <div className="max-w-3xl">
          <Reveal>
            <span className="eyebrow">{eyebrow}</span>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="display mt-5 text-[clamp(2.4rem,5.4vw,4.2rem)] text-ink">
              {title}
            </h1>
          </Reveal>
          {intro && (
            <Reveal delay={0.1}>
              <p className="mt-6 text-lg leading-relaxed text-stone">{intro}</p>
            </Reveal>
          )}
        </div>
      </Container>
    </header>
  );
}
