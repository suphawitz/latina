"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { scrollVelocity } from "@/lib/scrollVelocity";
import { SpringValue } from "@/lib/spring";
import { wrapX, speedMultiplier, skewFor } from "@/lib/marqueeMath";
import { useReducedMotion } from "@/lib/hooks/useMediaQuery";

/**
 * Velocity marquee (spec §Velocity Marquee): ticker-driven seamless loop
 * whose speed multiplies with scroll velocity, flips direction with scroll
 * sign, and skews by velocity. Static wrapped fallback when reduced-motion.
 */
export function VelocityMarquee({
  items,
  separator = "✳",
  speed = 60,
  size = 72,
  direction = "left",
  gap = 32,
  skew = true,
  outline = false,
  className,
}: {
  items: string[];
  separator?: string;
  speed?: number;
  size?: number;
  direction?: "left" | "right";
  gap?: number;
  skew?: boolean;
  outline?: boolean;
  className?: string;
}) {
  const reduced = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const track = trackRef.current;
    const copy = copyRef.current;
    if (reduced || !root || !track || !copy) return;

    const width = () => copy.getBoundingClientRect().width;
    const x = { current: 0 };
    let dirSign = direction === "left" ? -1 : 1;
    const vel = scrollVelocity();
    const skewSpring = new SpringValue(0, { stiffness: 400, damping: 50 });

    const unsub = vel.onUpdate((v) => {
      if (skew) skewSpring.set(skewFor(v));
      // flip travel direction with scroll direction
      if (v < -0.05) dirSign = direction === "left" ? 1 : -1;
      else if (v > 0.05) dirSign = direction === "left" ? -1 : 1;
    });

    const tick = () => {
      const w = width();
      if (w <= 0) return;
      const multiplier = speedMultiplier(vel.get());
      x.current = wrapX(
        x.current + dirSign * speed * multiplier * (gsap.ticker.deltaRatio(60) / 60),
        w,
      );
      track.style.transform = `translateX(${x.current}px) skewX(${
        skew ? skewSpring.get() : 0
      }deg)`;
    };
    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
      unsub();
      skewSpring.destroy();
    };
  }, [reduced, speed, direction, skew]);

  if (reduced) {
    return (
      <div className={className} style={{ overflow: "hidden", width: "100%" }}>
        <div
          className="flex flex-wrap items-center"
          style={{ columnGap: gap, rowGap: 8 }}
        >
          {items.map((t, i) => (
            <span
              key={i}
              className="font-medium whitespace-nowrap"
              style={{
                fontFamily: "var(--font-geist-sans)",
                fontSize: `calc(${size}px * 0.6)`,
                letterSpacing: "-0.04em",
                lineHeight: 1.1,
              }}
            >
              {t}
              {i < items.length - 1 && (
                <span style={{ color: "var(--accent)", marginLeft: gap }}>
                  {separator}
                </span>
              )}
            </span>
          ))}
        </div>
      </div>
    );
  }

  const textStyle: React.CSSProperties = {
    fontFamily: "var(--font-geist-sans)",
    fontSize: size,
    fontWeight: 500,
    letterSpacing: "-0.04em",
    lineHeight: 1.1,
    whiteSpace: "nowrap",
  };

  const renderCopy = (hidden: boolean, idx: number) => (
    <div
      key={idx}
      data-copy
      aria-hidden={hidden || undefined}
      ref={idx === 0 ? copyRef : undefined}
      className="flex shrink-0 items-center"
      style={{ gap, paddingRight: gap }}
    >
      {items.map((t, i) => (
        <span key={i} className="inline-flex items-center" style={{ gap }}>
          <span
            className={outline ? "outline-marquee-text" : ""}
            style={{
              ...textStyle,
              color: outline ? "transparent" : "currentColor",
              WebkitTextStroke: outline ? `1px currentColor` : undefined,
            }}
          >
            {t}
          </span>
          <span
            data-separator
            aria-hidden="true"
            style={{ ...textStyle, color: "var(--accent)" }}
          >
            {separator}
          </span>
        </span>
      ))}
    </div>
  );

  return (
    <div
      ref={rootRef}
      role="marquee"
      aria-label={items.join(", ")}
      className={`overflow-hidden ${className ?? ""}`}
      style={{ width: "100%" }}
    >
      <div ref={trackRef} className="flex w-max will-change-transform">
        {renderCopy(false, 0)}
        {renderCopy(true, 1)}
        {renderCopy(true, 2)}
      </div>
    </div>
  );
}
