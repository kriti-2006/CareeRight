import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/LegalPage";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "The terms that govern your use of The Backbench Founder.",
};

export default function TermsPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Terms of Service"
      updated="June 2025"
      sections={[
        {
          heading: "Using this site",
          body: [
            "By using this site, the founder quiz, or the book materials, you agree to these terms. If you don't agree, please don't use the service.",
          ],
        },
        {
          heading: "Guidance, not advice",
          body: [
            "The Backbench Founder offers educational content for general informational purposes. It is not professional, financial, or legal advice, and results should be treated as a starting point for your own decisions.",
          ],
        },
        {
          heading: "Your content",
          body: [
            "You keep ownership of anything you submit. By submitting content you grant us a limited licence to store and process it so we can provide the service.",
          ],
        },
        {
          heading: "Intellectual property",
          body: [
            "The book, quiz, written content, and brand are the property of their respective owners and may not be copied or redistributed without permission.",
          ],
        },
        {
          heading: "Changes",
          body: [
            "We may update these terms as the service evolves. We'll post the revised date at the top of this page when we do.",
          ],
        },
      ]}
    />
  );
}
