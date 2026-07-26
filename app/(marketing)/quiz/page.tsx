import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { QuizExperience } from "@/components/quiz/QuizExperience";

export const metadata: Metadata = {
  title: "Founder Quiz",
  description:
    "A few honest questions that reveal your founder strengths — where to start, and which chapters of the book to read first.",
};

export default function QuizPage() {
  return (
    <section className="px-3 pb-8 pt-28 sm:px-4 sm:pt-32">
      <Container>
        <QuizExperience />
      </Container>
    </section>
  );
}
