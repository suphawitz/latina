"use client";

import Image from "next/image";
import Link from "next/link";

/**
 * Media card with clipped cover + hover scale — shared by /work project
 * cards and archive-style listings.
 */
export function CoverCard({
  href,
  title,
  blurb,
  meta,
  cover,
  testId,
}: {
  href: string;
  title: string;
  blurb?: string;
  meta: string[];
  cover: string;
  testId?: string;
}) {
  return (
    <Link
      href={href}
      data-testid={testId}
      data-cursor="View"
      className="group flex flex-col gap-4 no-underline"
    >
      <div className="relative w-full overflow-hidden rounded-[4px] bg-surface" style={{ height: 360 }}>
        <div className="absolute inset-0 scale-100 transition-transform duration-500 ease-out will-change-transform group-hover:scale-[1.06]">
          <Image
            src={cover}
            alt={title}
            fill
            sizes="(max-width: 810px) 100vw, 50vw"
            draggable={false}
            className="object-cover"
          />
        </div>
      </div>
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-[24px] font-medium tracking-[-0.035em] text-text">
          {title}
        </span>
        <span className="mono-label shrink-0 text-muted">{meta[0]}</span>
      </div>
      {blurb && (
        <p className="m-0 max-w-[520px] text-[15px] leading-[1.5] text-muted">
          {blurb}
        </p>
      )}
      <span className="mono-label text-muted opacity-70">{meta.join(" · ")}</span>
    </Link>
  );
}
