export type Blog = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  date: string;
  readMinutes: number;
  status: "published" | "draft";
  body: string[];
};

export const blogs: Blog[] = [
  {
    id: "you-dont-need-funding",
    slug: "you-dont-need-funding",
    title: "You don't need funding to start — you need a problem",
    excerpt:
      "The myth that you need investors before you begin quietly stops thousands of student founders. Here's what to do instead.",
    category: "Bootstrapping",
    author: "Dr. Arpit Sharma",
    date: "2026-06-12",
    readMinutes: 6,
    status: "published",
    body: [
      "The most expensive myth in student entrepreneurship is that you need money to begin. You don't. You need a problem people actually feel, and the willingness to solve a small version of it this week.",
      "Funding is a tool for scaling something that already works — not for discovering whether it works at all. Raising too early usually buys you speed in the wrong direction.",
      "Start by writing down three problems you've personally complained about in the last month. One of them is probably a business. Your job is not to fund it; it's to test it.",
    ],
  },
  {
    id: "first-ten-users",
    slug: "first-ten-users",
    title: "How to find your first ten users (without a marketing budget)",
    excerpt:
      "The gap between an idea and a business is usually just ten real users. Here's how to reach them for free.",
    category: "Validation",
    author: "Dr. Arpit Sharma",
    date: "2026-05-28",
    readMinutes: 5,
    status: "published",
    body: [
      "Your first ten users won't come from ads. They'll come from the communities you're already in — your class group, your hostel, the clubs you belong to, the forums you read.",
      "Don't pitch. Ask. Describe the problem you're solving and watch whether people lean in or politely change the subject. Interest is data; enthusiasm is a signal.",
      "Ten users who genuinely want what you're building will teach you more than a thousand anonymous visitors. Talk to them relentlessly before you build anything more.",
    ],
  },
  {
    id: "build-without-code",
    slug: "build-without-code",
    title: "Ship your first product without writing a single line of code",
    excerpt:
      "No-code tools mean you can launch a real, usable product this weekend. Here's the minimal stack to start with.",
    category: "No-code",
    author: "Dr. Arpit Sharma",
    date: "2026-05-10",
    readMinutes: 7,
    status: "published",
    body: [
      "You don't need to be a developer to launch. A form, a spreadsheet, and a simple no-code app builder can stand in for an entire product while you learn what people actually want.",
      "The goal of your first build isn't to impress anyone — it's to be usable enough that a real person can get value from it. Ugly and working beats beautiful and imaginary.",
      "Once demand is obvious, you can invest in something more polished. Until then, every hour spent coding is an hour not spent talking to users.",
    ],
  },
  {
    id: "launch-before-you-graduate",
    slug: "launch-before-you-graduate",
    title: "Why launching before you graduate is an unfair advantage",
    excerpt:
      "College is the cheapest time you'll ever have to start something. Most students waste it waiting.",
    category: "Mindset",
    author: "Dr. Arpit Sharma",
    date: "2026-04-22",
    readMinutes: 5,
    status: "draft",
    body: [
      "As a student, your costs are low, your time is flexible, and your campus is a built-in test market. You will rarely have a better environment to experiment in.",
      "Launching now doesn't mean betting your future on one idea. It means building the muscle of shipping, failing, and starting again — the single most valuable skill a founder can have.",
      "Don't just finish your degree. Start building before it ends.",
    ],
  },
];

export const getBlog = (slug: string) => blogs.find((b) => b.slug === slug);
