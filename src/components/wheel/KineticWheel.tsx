"use client";

import Image from "next/image";
import { useState } from "react";
import { pad2 } from "@/lib/format";

export type WheelItem = {
  title: string;
  text: string;
  tags: string[];
  image: string;
};

const TITLE = {
  fontFamily: "var(--font-geist-sans)",
  fontSize: "clamp(36px, 4.6vw, 72px)",
  fontWeight: 500,
  lineHeight: 1,
  letterSpacing: "-0.045em",
};

/**
 * Services list — normal document-flow rows (no 3D folding). Hover, focus
 * or click selects the active row; the preview card follows the selection.
 */
export function KineticWheel({
  items,
  showPreview = true,
}: {
  items: WheelItem[];
  showPreview?: boolean;
}) {
  const [active, setActive] = useState(0);
  const item = items[Math.min(active, items.length - 1)];

  return (
    <div className="flex w-full flex-col gap-10 desktop:grid desktop:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] desktop:items-start desktop:gap-16">
      <ul
        role="listbox"
        aria-label="Services"
        className="m-0 list-none border-t border-border p-0"
      >
        {items.map((it, i) => (
          <li
            key={it.title}
            role="option"
            aria-selected={i === active}
            data-testid="wheel-list-row"
            className="border-b border-border"
          >
            <button
              type="button"
              onClick={() => setActive(i)}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              className="flex w-full cursor-pointer items-baseline justify-between gap-4 border-none bg-transparent py-5 text-left"
            >
              <span
                className="transition-[color,transform] duration-300"
                style={{
                  ...TITLE,
                  color: i === active ? "var(--accent)" : "var(--text)",
                  transform: i === active ? "translateX(12px)" : "translateX(0)",
                }}
              >
                {it.title}
              </span>
              <span className="mono-label text-muted">{pad2(i + 1)}</span>
            </button>
          </li>
        ))}
      </ul>

      {showPreview && (
        <div className="flex flex-col gap-4 desktop:sticky desktop:top-[110px]">
          <div className="relative aspect-video w-full overflow-hidden rounded-[4px] bg-surface desktop:aspect-[4/5]">
            <ImageItem src={item.image} alt={item.title} />
            <span className="mono-label absolute left-3 top-3 text-[#F2F1EE] mix-blend-difference">
              ({pad2(active + 1)}/{pad2(items.length)})
            </span>
          </div>
          <p className="m-0 text-[16px] leading-[1.5] text-muted">{item.text}</p>
          <div className="flex flex-wrap gap-1.5">
            {item.tags.map((t) => (
              <span
                key={t}
                className="mono-label rounded-full border border-border px-2.5 py-1.5 text-text"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function ImageItem({ src, alt }: { src: string; alt: string }) {
  return (
    <Image
      key={src}
      src={src}
      alt={alt}
      fill
      sizes="(max-width: 810px) 100vw, 40vw"
      className="object-cover"
      style={{ animation: "fadeIn .2s ease" }}
    />
  );
}
