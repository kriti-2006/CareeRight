import type { Metadata } from "next";
import Link from "next/link";
import { Sidebar } from "@/components/dashboard/Sidebar";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "The Backbench Founder content management.",
  robots: { index: false },
};

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-paper">
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Mobile brand bar */}
        <div className="flex items-center justify-between border-b border-line bg-cloud/60 px-5 py-4 lg:hidden">
          <Link href="/dashboard" className="flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-forest text-cloud">
              <span className="font-display text-base font-bold">C</span>
            </span>
            <span className="font-display text-lg font-bold text-ink">
              Dashboard
            </span>
          </Link>
          <Link href="/" className="text-sm font-medium text-moss">
            View site
          </Link>
        </div>

        <main className="mx-auto w-full max-w-[1080px] flex-1 px-5 py-8 sm:px-8 sm:py-10">
          {children}
        </main>
      </div>
    </div>
  );
}
