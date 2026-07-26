"use client";

import { ContentManager } from "@/components/dashboard/ContentManager";
import type { Blog } from "@/data/blogs";

const categories = ["Bootstrapping", "Validation", "No-code", "Mindset"];

export default function DashboardBlogs() {
  return (
    <ContentManager<Blog>
      title="Blogs"
      subtitle="Write and publish essays for the journal."
      collection="blogs"
      columns={[
        { key: "title", label: "Article", primary: true },
        { key: "category", label: "Category" },
      ]}
      fields={[
        { key: "title", label: "Title", full: true, placeholder: "A better question to ask…" },
        { key: "excerpt", label: "Excerpt", type: "textarea", full: true },
        { key: "category", label: "Category", type: "select", options: categories },
        { key: "author", label: "Author" },
        { key: "date", label: "Date", placeholder: "2025-06-12" },
        { key: "readMinutes", label: "Read time (min)", type: "number" },
        { key: "slug", label: "URL slug", full: true, placeholder: "a-better-question" },
      ]}
      makeNew={() => ({
        id: `blog_${Date.now()}`,
        slug: `new-post-${Date.now()}`,
        title: "",
        excerpt: "",
        category: "Mindset",
        author: "Dr. Arpit Sharma",
        date: new Date().toISOString().slice(0, 10),
        readMinutes: 5,
        status: "draft",
        body: ["Write your article here."],
      })}
    />
  );
}
