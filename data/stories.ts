export type Story = {
  id: string;
  name: string;
  from: string;
  to: string;
  quote: string;
  body: string;
  status: "published" | "draft";
  tag: string;
};

export const stories: Story[] = [
  {
    id: "s1",
    name: "Elena M.",
    from: "2nd-year student",
    to: "Founder, study-tools app",
    tag: "Built before graduating",
    quote:
      "I always thought you needed funding to start. The book showed me how to launch with no-code tools and zero budget.",
    body: "Elena built a simple study-planner using no-code tools between classes. Following the validation loop from the book, she found her first ten users on campus and turned it into a small paid product before her third year even began.",
    status: "published",
  },
  {
    id: "s2",
    name: "Devon R.",
    from: "Undecided graduate",
    to: "Founder, local services marketplace",
    tag: "First venture",
    quote:
      "I finished university with no plan. The playbook gave me a way to start instead of just applying for jobs.",
    body: "Devon spotted a problem students kept complaining about and shipped a rough marketplace to test it. The bootstrap chapter helped him earn his first revenue without spending a rupee on ads.",
    status: "published",
  },
  {
    id: "s3",
    name: "Priya K.",
    from: "Final-year student",
    to: "Founder, creator newsletter",
    tag: "Zero-budget launch",
    quote:
      "I didn't need permission or a big launch — I needed to start small and validate. That's exactly what this taught me.",
    body: "Priya used the marketing-on-a-zero-budget approach to grow a niche newsletter to its first paying subscribers, all while finishing her degree.",
    status: "published",
  },
  {
    id: "s4",
    name: "Samuel O.",
    from: "Backbencher",
    to: "Founder, campus food-ordering",
    tag: "Started from the classroom",
    quote:
      "I thought founders were a different kind of person. Turns out I just needed a problem worth solving and a first step.",
    body: "Samuel launched a campus food-ordering experiment with a no-code stack, validated demand in a week, and pivoted twice using the book's persist-or-pivot framework before finding traction.",
    status: "draft",
  },
];
