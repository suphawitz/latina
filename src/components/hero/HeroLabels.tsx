"use client";

import { LiveClock } from "@/components/header/LiveClock";

function Label({
  pos,
  children,
}: {
  pos: "top-left" | "top-right" | "bottom-left" | "bottom-right";
  children: React.ReactNode;
}) {
  const map = {
    "top-left": "top-[88px] left-0",
    "top-right": "top-[88px] right-0 text-right",
    "bottom-left": "bottom-6 left-0",
    "bottom-right": "bottom-6 right-0 text-right",
  } as const;
  return (
    <div
      className={`mono-label pointer-events-none absolute max-w-[45%] ${map[pos]}`}
    >
      {children}
    </div>
  );
}

/** Four corner mono labels (spec: gutter clamp(20px,3.4vw,48px), top 88 / bottom 24). */
export function HeroLabels({
  timeZone,
  showClock = true,
  left = "(Index) Independent creative agency",
  right = "Berlin",
  bottomLeft = "52.5200° N, 13.4050° E",
  bottomRight = "Scroll to open ↓",
}: {
  timeZone?: string;
  showClock?: boolean;
  left?: string;
  right?: string;
  bottomLeft?: string;
  bottomRight?: string;
}) {
  return (
    <div
      className="absolute inset-0"
      style={{ "--idept-gutter": "clamp(20px, 3.4vw, 48px)" } as React.CSSProperties}
    >
      <div className="absolute inset-x-0 top-0 bottom-0 px-[var(--idept-gutter)]">
        <Label pos="top-left">{left}</Label>
        <Label pos="top-right">
          {right}
          {showClock && timeZone && (
            <>
              {" "}
              <LiveClock timeZone={timeZone} />
            </>
          )}
        </Label>
        <Label pos="bottom-left">{bottomLeft}</Label>
        <Label pos="bottom-right">{bottomRight}</Label>
      </div>
    </div>
  );
}
