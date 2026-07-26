"use client";

import { ContentManager } from "@/components/dashboard/ContentManager";
import type { Testimonial } from "@/data/testimonials";

export default function DashboardTestimonials() {
  return (
    <ContentManager<Testimonial>
      title="Testimonials"
      subtitle="Curate what readers say about the book."
      collection="testimonials"
      columns={[
        { key: "name", label: "Name", primary: true },
        { key: "role", label: "Role" },
      ]}
      fields={[
        { key: "name", label: "Name" },
        { key: "role", label: "Role" },
        { key: "rating", label: "Rating (1–5)", type: "number" },
        { key: "quote", label: "Quote", type: "textarea", full: true },
      ]}
      makeNew={() => ({
        id: `tm_${Date.now()}`,
        name: "",
        role: "",
        rating: 5,
        quote: "",
        status: "draft",
      })}
    />
  );
}
