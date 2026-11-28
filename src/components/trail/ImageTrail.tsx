"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { useReducedMotion, useFinePointer } from "@/lib/hooks/useMediaQuery";

export const TRAIL_DISTANCE = 90; // px cursor travels between spawns (spec)
const MAX_CONCURRENT = 11;
const LIFETIME = 0.9; // seconds (spec)
const IMG_W = 200;
const IMG_H = 250; // 200w × 250h = width × 1.25 (spec)

type TrailImage = { id: number; x: number; y: number; rot: number; src: string };

/**
 * Playground image trail (spec §Playground): every ≥90px of mouse travel
 * spawns a spring-scaled image at the cursor (max 11, 0.9s lifetime).
 * Touch / reduced-motion → static 3-col grid of the first 6 images.
 */
export function ImageTrail({
  images,
  eyebrow = "(04) Playground",
  title,
}: {
  images: string[];
  eyebrow?: string;
  title: string;
}) {
  const reduced = useReducedMotion();
  const fine = useFinePointer();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  // SSR + first paint render the static grid; the trail activates after
  // hydration so the fine-pointer branch never mismatches server HTML.
  const animate = mounted && !reduced && fine;

  const lastPoint = useRef<{ x: number; y: number } | null>(null);
  const counter = useRef(0);
  const timeouts = useRef<Set<ReturnType<typeof setTimeout>>>(new Set());
  const [spawned, setSpawned] = useState<TrailImage[]>([]);

  useEffect(
    () => () => {
      timeouts.current.forEach(clearTimeout);
      timeouts.current.clear();
    },
    [],
  );

  const onPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!animate || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const last = lastPoint.current;
    if (last && Math.hypot(x - last.x, y - last.y) < TRAIL_DISTANCE) return;
    lastPoint.current = { x, y };

    const id = counter.current++;
    const rot = (Math.random() - 0.5) * 16;
    const src = images[id % images.length];
    setSpawned((list) => [
      ...list.slice(-1 * (MAX_CONCURRENT - 1)),
      { id, x, y, rot, src },
    ]);

    const t = setTimeout(() => {
      // exit: fade + shrink + drop (spec) before removal
      const node = document.querySelector(`[data-trail-id="${id}"]`);
      const remove = () => {
        setSpawned((list) => list.filter((img) => img.id !== id));
        timeouts.current.delete(t);
      };
      if (node instanceof HTMLElement) {
        gsap.to(node, {
          opacity: 0,
          scale: 0.85,
          y: 24,
          duration: 0.5,
          ease: "power2.out",
          onComplete: remove,
        });
        // hard safety: remove even if the tween was interrupted
        setTimeout(remove, 600);
      } else {
        remove();
      }
    }, LIFETIME * 1000);
    timeouts.current.add(t);

    // spring entrance on the new node
    requestAnimationFrame(() => {
      const node = document.querySelector(`[data-trail-id="${id}"]`);
      if (node instanceof HTMLElement) {
        gsap.fromTo(
          node,
          { opacity: 0, scale: 0.6, rotate: rot * 2 },
          { opacity: 1, scale: 1, rotate: rot, duration: 0.5, ease: "back.out(1.4)" },
        );
      }
    });
  };

  return (
    <section
      data-testid="trail-section"
      onPointerMove={onPointerMove}
      className={`relative h-[640px] w-full overflow-hidden tablet:h-[560px] desktop:h-[620px] ${
        animate ? "cursor-crosshair" : ""
      }`}

    >
      <div className="pointer-events-none absolute inset-0 z-0 flex flex-col items-center justify-center gap-4 px-6 text-center">
        <span className="mono-label text-muted">{eyebrow}</span>
        <p className="m-0 max-w-[820px] text-[clamp(28px,4.4vw,56px)] font-medium leading-none tracking-[-0.045em] [text-wrap:balance]">
          {title}
        </p>
      </div>

      {animate ? (
        <div className="absolute inset-0">
          {spawned.map((img) => (
            <Image
              key={img.id}
              data-testid="trail-img"
              data-trail-id={img.id}
              src={img.src}
              alt=""
              width={IMG_W}
              height={IMG_H}
              draggable={false}
              className="pointer-events-none absolute z-[1] rounded-[4px] object-cover"
              style={{
                left: img.x - IMG_W / 2,
                top: img.y - IMG_H / 2,
                width: IMG_W,
                height: IMG_H,
                rotate: `${img.rot}deg`,
              }}
            />
          ))}
        </div>
      ) : (
        <div
          data-testid="trail-grid"
          className="grid h-full grid-cols-3 content-center gap-2 px-6"
        >
          {images.slice(0, 6).map((src, i) => (
            <div key={i} className="relative min-h-20 overflow-hidden rounded-[4px]">
              <Image
                src={src}
                alt=""
                fill
                sizes="(max-width: 810px) 33vw, 30vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
