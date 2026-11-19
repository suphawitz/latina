"use client";

import Link from "next/link";

/**
 * Bordered 56px button (spec): 1px border, radius 4, hover inverts
 * bg↔text tokens. Used for section CTAs.
 */
export function Button({
  href,
  label,
  className,
}: {
  href: string;
  label: string;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`inline-flex h-14 items-center justify-center gap-2 rounded-[4px] border border-text px-7 text-[15px] font-medium tracking-[-0.01em] text-text transition-colors duration-300 hover:bg-text hover:text-bg ${className ?? ""}`}
    >
      {label}
      <span aria-hidden>↗</span>
    </Link>
  );
}
