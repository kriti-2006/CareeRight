"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "cream" | "ghost" | "outline";
type Size = "sm" | "md" | "lg";

const base =
  "pill group relative select-none disabled:opacity-50 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-honey focus-visible:ring-offset-2 focus-visible:ring-offset-paper";

const variants: Record<Variant, string> = {
  primary:
    "bg-forest text-cloud shadow-soft hover:bg-forest-deep hover:shadow-lift",
  cream:
    "bg-cloud text-ink shadow-soft ring-1 ring-black/5 hover:shadow-lift hover:-translate-y-0.5",
  outline:
    "bg-transparent text-ink ring-1 ring-ink/15 hover:ring-ink/40 hover:bg-ink/[0.03]",
  ghost: "bg-transparent text-ink hover:bg-ink/[0.05]",
};

const sizes: Record<Size, string> = {
  sm: "h-10 px-5 text-sm",
  md: "h-12 px-6 text-[15px]",
  lg: "h-14 px-7 text-base",
};

type CommonProps = {
  variant?: Variant;
  size?: Size;
  withArrow?: boolean;
  className?: string;
  children: React.ReactNode;
};

function Inner({
  children,
  withArrow,
  variant = "primary",
}: {
  children: React.ReactNode;
  withArrow?: boolean;
  variant?: Variant;
}) {
  return (
    <>
      <span className="relative z-10">{children}</span>
      {withArrow && (
        <span
          className={cn(
            "relative z-10 grid h-8 w-8 place-items-center rounded-full transition-transform duration-300 ease-out-expo group-hover:translate-x-0.5",
            variant === "primary"
              ? "bg-cloud/15 text-cloud"
              : "bg-forest text-cloud"
          )}
        >
          <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-out-expo group-hover:translate-x-0.5" />
        </span>
      )}
    </>
  );
}

export function Button({
  variant = "primary",
  size = "md",
  withArrow,
  className,
  children,
  ...rest
}: CommonProps & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={cn(base, variants[variant], sizes[size], withArrow && "pr-2", className)}
      {...rest}
    >
      <Inner withArrow={withArrow} variant={variant}>
        {children}
      </Inner>
    </button>
  );
}

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  withArrow,
  className,
  children,
}: CommonProps & { href: string }) {
  return (
    <Link
      href={href}
      className={cn(base, variants[variant], sizes[size], withArrow && "pr-2", className)}
    >
      <Inner withArrow={withArrow} variant={variant}>
        {children}
      </Inner>
    </Link>
  );
}
