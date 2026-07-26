export type Testimonial = {
  id: string;
  name: string;
  role: string;
  quote: string;
  rating: number;
  status: "published" | "draft";
};

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Hannah W.",
    role: "Final-year student",
    rating: 5,
    quote:
      "Every startup book assumes you already have money and a network. This one actually meets students where they are.",
    status: "published",
  },
  {
    id: "t2",
    name: "Rohit M.",
    role: "Engineering undergrad",
    rating: 5,
    quote:
      "I shipped my first product with no code and got paying users before my semester ended. The playbook just works.",
    status: "published",
  },
  {
    id: "t3",
    name: "Aisha B.",
    role: "Design student",
    rating: 5,
    quote:
      "No hype, no jargon — just a clear, honest path from idea to first revenue. I finally stopped waiting and started.",
    status: "published",
  },
  {
    id: "t4",
    name: "James P.",
    role: "Recent graduate",
    rating: 4,
    quote:
      "The validation chapter alone saved me months. I killed a bad idea early and doubled down on one people wanted.",
    status: "published",
  },
  {
    id: "t5",
    name: "Sofia L.",
    role: "Bootcamp student",
    rating: 5,
    quote:
      "I recommend The Backbench Founder to everyone in my cohort. It's the most practical thing I've read on starting up.",
    status: "draft",
  },
];
