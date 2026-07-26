"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { site } from "@/data/site";
import { ButtonLink } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

function Wordmark() {
  return (
    <Link href="/" className="group flex items-center gap-2" aria-label="The Backbench Founder home">
      <span className="grid h-8 w-8 place-items-center rounded-full bg-forest text-cloud transition-transform duration-300 ease-out-expo group-hover:rotate-[10deg]">
        <span className="font-display text-lg font-bold leading-none">B</span>
      </span>
      <span className="font-display text-xl font-bold tracking-tightest text-ink">
        Backbench<span className="text-moss">Founder</span>
      </span>
    </Link>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4">
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={cn(
          "pointer-events-auto flex w-full max-w-[1160px] items-center justify-between rounded-full px-3 py-2.5 pl-5 transition-all duration-500 ease-out-expo",
          scrolled
            ? "bg-cloud/85 shadow-soft ring-1 ring-black/5 backdrop-blur-xl"
            : "bg-cloud/40 ring-1 ring-black/[0.04] backdrop-blur-md"
        )}
      >
        <Wordmark />

        <div className="hidden items-center gap-1 lg:flex">
          {site.nav.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative rounded-full px-4 py-2 text-sm font-medium transition-colors",
                  active ? "text-ink" : "text-stone hover:text-ink"
                )}
              >
                {active && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-ink/[0.06]"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                {item.label}
              </Link>
            );
          })}
        </div>

        <div className="hidden items-center gap-2 lg:flex">
          <ButtonLink href="/book#buy" size="sm" withArrow>
            Buy the book
          </ButtonLink>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className="grid h-11 w-11 place-items-center rounded-full bg-ink/[0.05] text-ink lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-auto absolute top-[76px] mx-4 w-[calc(100%-2rem)] max-w-[1160px] rounded-4xl bg-cloud p-4 shadow-lift ring-1 ring-black/5 lg:hidden"
          >
            <div className="flex flex-col">
              {site.nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-2xl px-4 py-3 text-base font-medium text-ink hover:bg-ink/[0.04]"
                >
                  {item.label}
                </Link>
              ))}
              <ButtonLink href="/book#buy" className="mt-2 w-full" withArrow>
                Buy the book
              </ButtonLink>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
