/**
 * The career recommendation quiz.
 *
 * Each answer nudges one or more of six career "dimensions". We tally the
 * weights across all answers, then translate the leading dimension into a
 * career archetype with real roles and next steps. The second-strongest
 * dimension is used to add nuance ("with a strong X streak").
 */

export type Dimension =
  | "investigate"
  | "build"
  | "create"
  | "guide"
  | "organize"
  | "lead";

export type QuizOption = {
  label: string;
  weights: Partial<Record<Dimension, number>>;
};

export type QuizQuestion = {
  id: string;
  section: string;
  prompt: string;
  helper?: string;
  options: QuizOption[];
};

export type Archetype = {
  key: Dimension;
  title: string;
  tagline: string;
  summary: string;
  roles: string[];
  strengths: string[];
  nextSteps: string[];
  accent: string; // tailwind color token name
};

export const quizQuestions: QuizQuestion[] = [
  {
    id: "energy",
    section: "Interests",
    prompt: "Which of these would you happily lose an afternoon to?",
    helper: "Pick the one that pulls you in most naturally.",
    options: [
      { label: "Getting to the bottom of why something works", weights: { investigate: 2, build: 1 } },
      { label: "Making something with my hands or in code", weights: { build: 2, create: 1 } },
      { label: "Designing how something looks and feels", weights: { create: 2, investigate: 1 } },
      { label: "Helping someone work through a problem", weights: { guide: 2, lead: 1 } },
    ],
  },
  {
    id: "strength",
    section: "Strengths",
    prompt: "Friends and colleagues tend to come to you for…",
    options: [
      { label: "A clear-headed analysis of the options", weights: { investigate: 2, organize: 1 } },
      { label: "A practical fix that actually works", weights: { build: 2, organize: 1 } },
      { label: "A fresh idea or a better way to present it", weights: { create: 2, lead: 1 } },
      { label: "Calm, encouraging advice", weights: { guide: 2, create: 1 } },
    ],
  },
  {
    id: "workstyle",
    section: "Work style",
    prompt: "Your ideal working day is mostly…",
    options: [
      { label: "Deep, focused solo work", weights: { investigate: 2, build: 1 } },
      { label: "Building and shipping tangible things", weights: { build: 2, lead: 1 } },
      { label: "Collaborating and bouncing ideas around", weights: { guide: 1, create: 1, lead: 1 } },
      { label: "Coordinating people and moving parts", weights: { organize: 2, lead: 1 } },
    ],
  },
  {
    id: "subject",
    section: "Favourite subjects",
    prompt: "In school, which lessons felt least like work?",
    options: [
      { label: "Maths & science", weights: { investigate: 2, build: 1 } },
      { label: "Art, design & writing", weights: { create: 2, guide: 1 } },
      { label: "Business & economics", weights: { lead: 2, organize: 1 } },
      { label: "Psychology & humanities", weights: { guide: 2, investigate: 1 } },
    ],
  },
  {
    id: "personality",
    section: "Personality",
    prompt: "Which statement fits you best?",
    options: [
      { label: "I love a puzzle no one else has cracked", weights: { investigate: 2, create: 1 } },
      { label: "I feel best when I've made something real", weights: { build: 2, create: 1 } },
      { label: "I notice how people feel before they say it", weights: { guide: 2, create: 1 } },
      { label: "I'm happiest when I'm driving things forward", weights: { lead: 2, organize: 1 } },
    ],
  },
  {
    id: "environment",
    section: "Environment",
    prompt: "You do your best work when…",
    options: [
      { label: "Everything is well-structured and predictable", weights: { organize: 2, investigate: 1 } },
      { label: "There's room to experiment and improvise", weights: { create: 2, build: 1 } },
      { label: "The stakes are high and momentum matters", weights: { lead: 2, build: 1 } },
      { label: "I'm supporting a team or a person to succeed", weights: { guide: 2, organize: 1 } },
    ],
  },
  {
    id: "reward",
    section: "Motivation",
    prompt: "At the end of a project, what feels most rewarding?",
    options: [
      { label: "Understanding something no one else had figured out", weights: { investigate: 2, lead: 1 } },
      { label: "A finished, working thing people use", weights: { build: 2, organize: 1 } },
      { label: "Something beautiful or original I'm proud of", weights: { create: 2, guide: 1 } },
      { label: "Seeing someone grow because of my help", weights: { guide: 2, lead: 1 } },
    ],
  },
  {
    id: "goal",
    section: "Career goals",
    prompt: "Ten years out, you'd love to be known as someone who…",
    options: [
      { label: "Solves the hard, important problems", weights: { investigate: 2, build: 1 } },
      { label: "Builds things that last", weights: { build: 2, lead: 1 } },
      { label: "Shapes how things look and feel", weights: { create: 2, lead: 1 } },
      { label: "Brings out the best in people and teams", weights: { guide: 1, lead: 1, organize: 1 } },
    ],
  },
];

export const archetypes: Record<Dimension, Archetype> = {
  investigate: {
    key: "investigate",
    title: "The Investigator",
    tagline: "You're happiest turning uncertainty into understanding.",
    summary:
      "You're drawn to depth over breadth — the kind of person who wants to know why, not just what. Careers that give you real problems and the time to solve them properly will keep you engaged for the long run.",
    roles: ["Data Scientist", "UX Researcher", "Research Analyst", "Strategy Consultant", "Product Analyst"],
    strengths: ["Analytical thinking", "Intellectual patience", "Pattern recognition", "Independent judgement"],
    nextSteps: [
      "Pick one field you're curious about and spend a weekend going deep.",
      "Look for roles with 'analyst', 'researcher', or 'strategy' in the title.",
      "Read chapter 3 of The Backbench Founder on finding a problem worth solving.",
    ],
    accent: "moss",
  },
  build: {
    key: "build",
    title: "The Builder",
    tagline: "You think best with your hands on the thing itself.",
    summary:
      "You get restless with pure theory and come alive when you're making something real. You value competence and craft, and you'd rather ship an imperfect thing than debate a perfect one forever.",
    roles: ["Software Engineer", "Civil Engineer", "Product Manager", "Architect", "Skilled Trades Lead"],
    strengths: ["Practical problem-solving", "Craftsmanship", "Persistence", "Systems thinking"],
    nextSteps: [
      "Start a small project this week and finish it, however rough.",
      "Explore engineering, product, and skilled-craft pathways.",
      "Read chapter 6 on validating before you build more.",
    ],
    accent: "forest",
  },
  create: {
    key: "create",
    title: "The Creator",
    tagline: "You see the version of things that doesn't exist yet.",
    summary:
      "You're wired for originality and expression. You notice aesthetics, story, and experience where others see only function — and you're energised by making things that move people.",
    roles: ["Product Designer", "Art Director", "Writer", "Brand Strategist", "Filmmaker"],
    strengths: ["Original thinking", "Aesthetic judgement", "Storytelling", "Empathy for the audience"],
    nextSteps: [
      "Build a small portfolio of things you've made, even side projects.",
      "Explore design, content, and brand pathways.",
      "Read chapter 4 on building without code.",
    ],
    accent: "honey",
  },
  guide: {
    key: "guide",
    title: "The Guide",
    tagline: "You're at your best when you're helping others rise.",
    summary:
      "People and their growth are what light you up. You read the room, you care about impact on individuals, and you find deep meaning in work where relationships and development are central.",
    roles: ["Counsellor", "Teacher / Trainer", "People / HR Lead", "Instructional Designer", "Healthcare Professional"],
    strengths: ["Empathy", "Communication", "Patience", "Emotional intelligence"],
    nextSteps: [
      "Find one way to mentor or teach something this month.",
      "Explore education, coaching, healthcare, and people-team pathways.",
      "Read chapter 5 on finding your first ten users.",
    ],
    accent: "sage",
  },
  organize: {
    key: "organize",
    title: "The Organiser",
    tagline: "You turn chaos into something that runs beautifully.",
    summary:
      "You have a rare talent for structure — for seeing the messy whole and quietly making it work. You value reliability and clarity, and teams tend to run smoother the moment you're involved.",
    roles: ["Operations Lead", "Project Manager", "Business Analyst", "Program Director", "Supply-Chain Manager"],
    strengths: ["Structure & planning", "Reliability", "Coordination", "Attention to detail"],
    nextSteps: [
      "Volunteer to organise one messy project and document how you fixed it.",
      "Explore operations, project management, and program pathways.",
      "Read chapter 8 on marketing on a zero budget.",
    ],
    accent: "moss",
  },
  lead: {
    key: "lead",
    title: "The Driver",
    tagline: "You move things forward and bring people with you.",
    summary:
      "You're energised by momentum, ownership, and outcomes. You're comfortable with risk and persuasion, and you'd rather shape direction than follow it — which points toward entrepreneurial and leadership work.",
    roles: ["Founder / Entrepreneur", "Sales Lead", "Product Lead", "Marketing Director", "General Manager"],
    strengths: ["Initiative", "Persuasion", "Comfort with risk", "Bias to action"],
    nextSteps: [
      "Take ownership of one outcome end-to-end at work or school.",
      "Explore founder, commercial, and general-management pathways.",
      "Read chapter 9 on launching before you graduate.",
    ],
    accent: "honey",
  },
};

export const dimensionLabels: Record<Dimension, string> = {
  investigate: "Investigating",
  build: "Building",
  create: "Creating",
  guide: "Guiding",
  organize: "Organising",
  lead: "Driving",
};

export type QuizResult = {
  primary: Archetype;
  secondary: Archetype;
  fit: number; // 0–100
  scores: Record<Dimension, number>;
};

/** Turn a set of chosen option indices into a career result. */
export function scoreQuiz(answers: Record<string, number>): QuizResult {
  const scores: Record<Dimension, number> = {
    investigate: 0,
    build: 0,
    create: 0,
    guide: 0,
    organize: 0,
    lead: 0,
  };

  for (const q of quizQuestions) {
    const choice = answers[q.id];
    const option = q.options[choice];
    if (!option) continue;
    for (const [dim, w] of Object.entries(option.weights)) {
      scores[dim as Dimension] += w ?? 0;
    }
  }

  const ranked = (Object.keys(scores) as Dimension[]).sort(
    (a, b) => scores[b] - scores[a]
  );
  const primaryKey = ranked[0];
  const secondaryKey = ranked[1];

  const total = Object.values(scores).reduce((a, b) => a + b, 0) || 1;
  // Fit blends dominance of the top dimension with a pleasant floor.
  const dominance = scores[primaryKey] / total;
  const fit = Math.round(Math.min(97, 74 + dominance * 60));

  return {
    primary: archetypes[primaryKey],
    secondary: archetypes[secondaryKey],
    fit,
    scores,
  };
}
