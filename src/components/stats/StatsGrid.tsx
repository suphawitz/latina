"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { pad2 } from "@/lib/format";
import { useReducedMotion } from "@/lib/hooks/useMediaQuery";

export type Stat = { value: string; label: string };

/**
 * Numbers grid (spec §Numbers): 4 bordered-top cards, staggered y30+fade
 * reveal (spring feel ≈ back.out(1.1) 0.8s, stagger .08) that replays on
 * every re-entry. 2 cols on tablet/phone.
 */
export function StatsGrid({ stats }: { stats: Stat[] }) {
  const gridRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid || reduced) return;
    const cards = grid.querySelectorAll('[data-testid="stat-card"]');
    const tween = gsap.fromTo(
      cards,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "back.out(1.1)",
        stagger: 0.08,
        scrollTrigger: {
          trigger: grid,
          start: "top 70%",
          toggleActions: "restart none none reset", // replays on re-entry
        },
      },
    );
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [reduced]);

  return (
    <div
      ref={gridRef}
      data-testid="stats-grid"
      className="grid w-full grid-cols-2 gap-4 tablet:grid-cols-2 tablet:gap-6 desktop:grid-cols-4 desktop:gap-6"
    >
      {stats.map((s, i) => (
        <div
          key={s.label}
          data-testid="stat-card"
          className="flex flex-col gap-14 border-t border-text pb-2 pt-4"
          style={{ opacity: reduced ? 1 : 0, transform: reduced ? "none" : "translateY(30px)" }}
        >
          <span className="mono-label text-muted">({pad2(i + 1)})</span>
          <div className="flex flex-col gap-2">
            <span className="text-[clamp(56px,7vw,96px)] font-medium leading-none tracking-[-0.05em]">
              {s.value}
            </span>
            <span className="text-[16px] text-muted">{s.label}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
