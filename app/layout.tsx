import type { Metadata } from "next";
import { Bricolage_Grotesque, Inter, Fraunces } from "next/font/google";
import "./globals.css";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const serif = Fraunces({
  subsets: ["latin"],
  style: ["italic", "normal"],
  weight: ["400", "500"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://backbenchfounder.example"),
  title: {
    default: "The Backbench Founder — How to Build a Startup Before You Graduate",
    template: "%s · The Backbench Founder",
  },
  description:
    "The Backbench Founder by Dr. Arpit Sharma is a practical playbook for students who want to launch, validate, and earn their first revenue — with no-code tools and a zero-budget approach — before they graduate.",
  keywords: [
    "student entrepreneurship",
    "startup for students",
    "no-code startup",
    "bootstrap startup",
    "The Backbench Founder",
    "Dr. Arpit Sharma",
  ],
  openGraph: {
    title: "The Backbench Founder — How to Build a Startup Before You Graduate",
    description:
      "A practical playbook for student founders. Launch, validate, and earn your first revenue before you graduate.",
    type: "website",
    siteName: "The Backbench Founder",
    images: ["/book-cover.jpg"],
  },
  twitter: { card: "summary_large_image", images: ["/book-cover.jpg"] },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${sans.variable} ${serif.variable}`}
    >
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
