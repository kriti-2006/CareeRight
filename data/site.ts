export const site = {
  name: "The Backbench Founder",
  shortName: "Backbench Founder",
  tagline: "Start building before you graduate.",
  domain: "backbenchfounder.example",
  email: "hello@backbenchfounder.example",
  founded: 2017,
  nav: [
    { label: "The Book", href: "/book" },
    { label: "Inside", href: "/book#chapters" },
    { label: "The Author", href: "/about" },
    { label: "Quiz", href: "/quiz" },
    { label: "Reviews", href: "/testimonials" },
  ],
  footerNav: {
    "The Book": [
      { label: "About the book", href: "/book" },
      { label: "Inside the book", href: "/book#chapters" },
      { label: "Buy now", href: "/book#buy" },
      { label: "Reviews", href: "/testimonials" },
    ],
    Explore: [
      { label: "The Author", href: "/about" },
      { label: "Founder Quiz", href: "/quiz" },
      { label: "Journal", href: "/blogs" },
      { label: "Founder Stories", href: "/stories" },
    ],
    More: [
      { label: "Contact", href: "/contact" },
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
    ],
  },
  social: [
    { label: "Instagram", href: "#" },
    { label: "LinkedIn", href: "#" },
    { label: "YouTube", href: "#" },
  ],
  stats: [
    { value: "2", label: "startups built & scaled" },
    { value: "1000s", label: "students mentored" },
    { value: "2017", label: "teaching founders since" },
  ],
};

export type NavItem = { label: string; href: string };
