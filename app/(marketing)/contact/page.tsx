import type { Metadata } from "next";
import { Mail, MessageCircle, Clock } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "@/components/ContactForm";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch about The Backbench Founder.",
};

const details = [
  { icon: Mail, title: "Email us", body: site.email },
  { icon: Clock, title: "Response time", body: "Within two working days" },
  { icon: MessageCircle, title: "Prefer the quiz?", body: "Start with your free result" },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Let's talk."
        intro="Questions about the book, the quiz, or working together? We'd love to hear from you."
      />

      <section className="py-16 sm:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div className="flex flex-col gap-4">
              {details.map((d, i) => (
                <Reveal key={d.title} delay={i * 0.06}>
                  <div className="flex items-start gap-4 rounded-4xl bg-cloud p-6 shadow-card ring-1 ring-black/[0.03]">
                    <span className="grid h-11 w-11 flex-none place-items-center rounded-2xl bg-moss/15 text-moss">
                      <d.icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-ink">
                        {d.title}
                      </h3>
                      <p className="mt-1 text-[15px] text-stone">{d.body}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.1}>
              <ContactForm />
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
