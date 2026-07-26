import type { Blog } from "@/data/blogs";
import type { Story } from "@/data/stories";
import type { Testimonial } from "@/data/testimonials";

export type CollectionName =
  | "blogs"
  | "stories"
  | "testimonials"
  | "books"
  | "submissions";

export type Status = "published" | "draft";

/** A quiz submission stored for the dashboard. */
export type Submission = {
  id: string;
  name: string;
  email?: string;
  primary: string;
  secondary: string;
  fit: number;
  date: string;
  status: Status;
};

export type EntityMap = {
  blogs: Blog;
  stories: Story;
  testimonials: Testimonial;
  submissions: Submission;
  books: Record<string, unknown>;
};

export type Analytics = {
  totalSubmissions: number;
  publishedBlogs: number;
  publishedStories: number;
  avgRating: number;
  weekly: { label: string; value: number }[];
  topArchetypes: { label: string; value: number }[];
};
