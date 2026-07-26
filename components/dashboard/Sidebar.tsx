"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  FileText,
  Sparkles,
  Quote,
  BookOpen,
  Inbox,
  BarChart3,
  ArrowUpRight,
} from "lucide-react";
import { cn } from "@/lib/utils";

const nav = [
  { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { label: "Blogs", href: "/dashboard/blogs", icon: FileText },
  { label: "Stories", href: "/dashboard/stories", icon: Sparkles },
  { label: "Testimonials", href: "/dashboard/testimonials", icon: Quote },
  { label: "Book", href: "/dashboard/book", icon: BookOpen },
  { label: "Submissions", href: "/dashboard/submissions", icon: Inbox },
  { label: "Analytics", href: "/dashboard/analytics", icon: BarChart3 },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="sticky top-0 hidden h-screen w-[264px] flex-none flex-col border-r border-line bg-cloud/60 p-5 lg:flex">
      <Link href="/dashboard" className="flex items-center gap-2 px-2 py-2">
        <span className="grid h-9 w-9 place-items-center rounded-full bg-forest text-cloud">
          <span className="font-display text-lg font-bold">C</span>
        </span>
        <span className="font-display text-xl font-bold tracking-tightest text-ink">
          Backbench<span className="text-moss">Founder</span>
        </span>
      </Link>

      <p className="mt-6 px-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-stone">
        Manage
      </p>

      <nav className="mt-3 flex flex-1 flex-col gap-1">
        {nav.map((item) => {
          const active =
            item.href === "/dashboard"
              ? pathname === item.href
              : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-medium transition-colors",
                active
                  ? "bg-forest text-cloud shadow-soft"
                  : "text-stone hover:bg-ink/[0.04] hover:text-ink"
              )}
            >
              <item.icon className="h-[18px] w-[18px]" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <Link
        href="/"
        className="mt-4 flex items-center justify-between rounded-2xl bg-ink/[0.04] px-4 py-3 text-sm font-medium text-ink transition-colors hover:bg-ink/[0.07]"
      >
        View live site
        <ArrowUpRight className="h-4 w-4" />
      </Link>
    </aside>
  );
}
