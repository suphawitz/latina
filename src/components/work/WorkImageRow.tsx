"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { SpringValue } from "@/lib/spring";
import { pad2 } from "@/lib/format";

export type WorkRowProject = {
  slug: string;
  title: string;
  category: string;
  year: string;
  cover: string;
};

const EXPAND = 6; // spec: hovered strip grows to flexGrow 6

/**
 * Selected Work accordion row (spec §Selected Work): hovered card springs to
 * flexGrow 6 (170/26/.9), image scales 1.15→1 over 1.1s cubic-bezier
 * (.22,1,.36,1), vertical labels flip, meta slides up. Narrow containers get
 * a scroll-snap carousel (cards 78% wide).
 */
export function WorkImageRow({
  projects,
  narrow = false,
  rowHeight = 560,
}: {
  projects: WorkRowProject[];
  narrow?: boolean;
  rowHeight?: number;
}) {
  const rowRef = useRef<HTMLDivElement>(null);
  const [measuredNarrow, setMeasuredNarrow] = useState(false);
  const isNarrow = narrow || measuredNarrow;

  useEffect(() => {
    const el = rowRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver((entries) => {
      const w = Math.round(entries[0].contentRect.width);
      setMeasuredNarrow(w > 0 && w < 700);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  if (isNarrow) return <MobileCarousel projects={projects} />;

  return <AccordionRow projects={projects} rowHeight={rowHeight} />;
}

function AccordionRow({
  projects,
  rowHeight,
}: {
  projects: WorkRowProject[];
  rowHeight: number;
}) {
  const rowRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const [hovered, setHovered] = useState<number>(-1);

  // flexGrow springs — one per card
  const growRef = useRef<SpringValue[]>([]);
  useEffect(() => {
    growRef.current = projects.map(
      (_, i) => new SpringValue(1, { stiffness: 170, damping: 26, mass: 0.9 }),
    );
    const unsubs = growRef.current.map((spring, i) => {
      const card = cardRefs.current[i];
      if (card) card.style.flexGrow = "1";
      return spring.onUpdate((v) => {
        if (card) card.style.flexGrow = String(v);
      });
    });
    return () => {
      unsubs.forEach((u) => u());
      growRef.current.forEach((s) => s.destroy());
      growRef.current = [];
    };
  }, [projects.length]);

  // drive the flexGrow springs — state alone never moves the widths
  const setGrow = (target: number) => {
    growRef.current.forEach((spring, i) => spring.set(i === target ? EXPAND : 1));
  };

  const onKeyNav = (e: React.KeyboardEvent, index: number) => {
    let next = -1;
    if (e.key === "ArrowRight" || e.key === "ArrowDown")
      next = Math.min(projects.length - 1, index + 1);
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = Math.max(0, index - 1);
    if (next >= 0) {
      e.preventDefault();
      cardRefs.current[next]?.focus();
    }
  };

  return (
    <div
      ref={rowRef}
      data-testid="work-row"
      className="flex w-full gap-2"
      style={{ height: rowHeight }}
    >
      {projects.map((p, i) => {
        const expanded = hovered === i;
        return (
          <Link
            key={p.slug}
            ref={(el) => {
              cardRefs.current[i] = el;
            }}
            href={`/work/${p.slug}`}
            data-testid="work-card"
            data-cursor="View"
            data-expanded={String(expanded)}
            aria-label={`${p.title} — ${p.category}, ${p.year}`}
            onMouseEnter={() => {
              setHovered(i);
              setGrow(i);
            }}
            onFocus={() => {
              setHovered(i);
              setGrow(i);
            }}
            onKeyDown={(e) => onKeyNav(e, i)}
            className="group relative block min-w-0 shrink grow-0 basis-0 overflow-hidden rounded-[4px] no-underline outline-offset-3"
            style={{ flexGrow: 1 }}
          >
            {/* image — scales 1.15→1 when expanded */}
            <div
              className="absolute inset-0 transition-transform duration-1100 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{ transform: expanded ? "scale(1)" : "scale(1.15)" }}
            >
              <Image
                src={p.cover}
                alt={p.title}
                fill
                sizes="(max-width: 810px) 100vw, 16vw"
                draggable={false}
                className="object-cover transition-[filter] duration-300"
                style={{ filter: expanded ? "brightness(1)" : "brightness(0.8)" }}
              />
            </div>

            {/* shade */}
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(to top, #000 0%, rgba(0,0,0,0.2) 55%, rgba(0,0,0,0) 100%)",
                opacity: expanded ? 0.45 : Math.min(1, 0.7),
                transition: "opacity 0.45s cubic-bezier(0.22,1,0.36,1)",
              }}
            />

            {/* vertical label — visible when NOT expanded */}
            <span
              data-testid="work-vertical-label"
              data-hidden={String(expanded)}
              aria-hidden="true"
              className="mono-label absolute bottom-4 left-1/2 whitespace-nowrap text-[#F2F1EE]"
              style={{
                transform: "translateX(-50%) rotate(180deg)",
                writingMode: "vertical-rl",
                opacity: expanded ? 0 : 1,
                transition: "opacity 0.25s",
              }}
            >
              {`${pad2(i + 1)} — ${p.title}`}
            </span>

            {/* meta — slides up when expanded */}
            <div
              data-testid="work-meta"
              data-visible={String(expanded)}
              className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4"
              style={{
                opacity: expanded ? 1 : 0,
                transform: expanded ? "translateY(0)" : "translateY(16px)",
                transition:
                  "opacity 0.45s cubic-bezier(0.22,1,0.36,1), transform 0.45s cubic-bezier(0.22,1,0.36,1)",
                transitionDelay: expanded ? "0.15s" : "0s",
              }}
            >
              <div className="flex min-w-0 flex-col gap-2.5">
                <span className="mono-label text-[#F2F1EE] opacity-75">
                  ({pad2(i + 1)}) {p.category}
                </span>
                <span className="text-[32px] font-medium leading-none tracking-[-0.035em] text-[#F2F1EE]">
                  {p.title}
                </span>
              </div>
              <span className="mono-label text-[#F2F1EE]">{p.year}</span>
            </div>
          </Link>
        );
      })}
    </div>
  );
}

function MobileCarousel({ projects }: { projects: WorkRowProject[] }) {
  return (
    <div
      data-testid="work-row-mobile"
      className="no-scrollbar flex w-full snap-x snap-mandatory gap-3 overflow-x-auto"
      style={{ WebkitOverflowScrolling: "touch" }}
    >
      {projects.map((p, i) => (
        <Link
          key={p.slug}
          href={`/work/${p.slug}`}
          data-testid="work-card"
          className="flex w-[78%] shrink-0 snap-start flex-col gap-3 no-underline"
        >
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[4px]">
            <Image
              src={p.cover}
              alt={p.title}
              fill
              sizes="(max-width: 810px) 78vw, 50vw"
              draggable={false}
              className="object-cover"
            />
          </div>
          <div className="flex items-baseline justify-between gap-3">
            <span className="text-[22px] font-medium tracking-[-0.035em] text-text">
              {p.title}
            </span>
            <span className="mono-label text-text opacity-60">{p.year}</span>
          </div>
          <span className="mono-label text-text opacity-60">
            {p.category}
          </span>
        </Link>
      ))}
    </div>
  );
}
