"use client";

import { ContentManager } from "@/components/dashboard/ContentManager";
import type { Story } from "@/data/stories";

export default function DashboardStories() {
  return (
    <ContentManager<Story>
      title="Stories"
      subtitle="Share journeys from people who found their direction."
      collection="stories"
      columns={[
        { key: "name", label: "Person", primary: true },
        { key: "to", label: "Now" },
      ]}
      fields={[
        { key: "name", label: "Name" },
        { key: "tag", label: "Tag", placeholder: "Built before graduating" },
        { key: "from", label: "From (role)" },
        { key: "to", label: "To (role)" },
        { key: "quote", label: "Pull quote", type: "textarea", full: true },
        { key: "body", label: "Story", type: "textarea", full: true },
      ]}
      makeNew={() => ({
        id: `story_${Date.now()}`,
        name: "",
        from: "",
        to: "",
        tag: "Built before graduating",
        quote: "",
        body: "",
        status: "draft",
      })}
    />
  );
}
