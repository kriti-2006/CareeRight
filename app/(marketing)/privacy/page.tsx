import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How The Backbench Founder collects, uses, and protects your information.",
};

export default function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Privacy Policy"
      updated="June 2025"
      sections={[
        {
          heading: "What we collect",
          body: [
            "When you take the founder quiz, we store your answers and the result so we can show it to you and improve our recommendations. If you contact us, we keep your message and email address.",
            "We collect basic, anonymised analytics about how the site is used — pages visited and features engaged with — to make the experience better.",
          ],
        },
        {
          heading: "How we use it",
          body: [
            "We use your information to deliver your quiz result, respond to enquiries, and improve our guidance. We do not sell your personal data to anyone.",
          ],
        },
        {
          heading: "Where it lives",
          body: [
            "Content and submissions are stored in Firebase (our primary database) and mirrored to Supabase for backup and analytics. Both are secured and access-controlled.",
          ],
        },
        {
          heading: "Your choices",
          body: [
            "You can request a copy of your data or ask us to delete it at any time by emailing us. We will respond within a reasonable timeframe.",
          ],
        },
        {
          heading: "Cookies",
          body: [
            "We use a small number of functional cookies to remember your preferences. We do not use invasive third-party advertising trackers.",
          ],
        },
      ]}
    />
  );
}
