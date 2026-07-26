import { PageHeader } from "@/components/layout/PageHeader";
import { Container } from "@/components/ui/Container";

export type LegalSection = { heading: string; body: string[] };

export function LegalPage({
  eyebrow,
  title,
  updated,
  sections,
}: {
  eyebrow: string;
  title: string;
  updated: string;
  sections: LegalSection[];
}) {
  return (
    <>
      <PageHeader eyebrow={eyebrow} title={title} intro={`Last updated ${updated}.`} />
      <section className="py-16 sm:py-20">
        <Container className="max-w-[760px]">
          <div className="space-y-10">
            {sections.map((s, i) => (
              <div key={s.heading}>
                <h2 className="font-display text-xl font-semibold text-ink">
                  <span className="mr-3 text-honey">{String(i + 1).padStart(2, "0")}</span>
                  {s.heading}
                </h2>
                <div className="mt-4 space-y-4 text-[16px] leading-relaxed text-stone">
                  {s.body.map((p, j) => (
                    <p key={j}>{p}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <p className="mt-14 border-t border-line pt-8 text-sm text-stone">
            This is sample legal copy for demonstration and is not legal advice.
            Replace it with your own reviewed policy before launch.
          </p>
        </Container>
      </section>
    </>
  );
}
