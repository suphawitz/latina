"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { SpringValue } from "@/lib/spring";
import { radiusFor, opacityFor, blurFor } from "@/lib/wheelMath";
import { pad2 } from "@/lib/format";
import { useReducedMotion } from "@/lib/hooks/useMediaQuery";

export type WheelItem = {
  title: string;
  text: string;
  tags: string[];
  image: string;
};

/** Fixed-precision style strings — server and client must match exactly. */
const f3 = (n: number) => n.toFixed(3);

const LABEL = {
  fontFamily: "var(--font-geist-mono), ui-monospace, monospace",
  fontSize: 11,
  lineHeight: 1.3,
  letterSpacing: "0.04em",
  textTransform: "uppercase" as const,
  fontWeight: 500,
};

/**
 * Kinetic Wheel (spec §Kinetic Wheel): CSS-3D prism of service faces driven
 * by scroll (sticky 320px/item), pointer drag (0.35×, snap), arrow keys and
 * click — all through a (120/22/.6) rotation spring. Blur rises with page
 * scroll; mobile (<760px) and reduced-motion get a flat list.
 */
export function KineticWheel({
  items,
  showPreview = true,
  stickyTop = 110,
  scrollPerItem = 320,
  step = 22,
  perspective = 1400,
}: {
  items: WheelItem[];
  showPreview?: boolean;
  stickyTop?: number;
  scrollPerItem?: number;
  step?: number;
  perspective?: number;
}) {
  const reduced = useReducedMotion();
  const [narrow, setNarrow] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const measureRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = measureRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver((entries) => {
      const w = Math.round(entries[0].contentRect.width);
      setNarrow(w > 0 && w < 760);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  if (reduced || narrow) return <FlatList items={items} showPreview={showPreview} />;

  return (
    <Wheel3D
      items={items}
      showPreview={showPreview}
      stickyTop={stickyTop}
      scrollPerItem={scrollPerItem}
      step={step}
      perspective={perspective}
    />
  );
}

function FlatList({
  items,
  showPreview = true,
}: {
  items: WheelItem[];
  showPreview?: boolean;
}) {
  const [active, setActive] = useState(0);
  const item = items[Math.min(active, items.length - 1)];
  return (
    <div className="flex w-full flex-col gap-8 desktop:grid desktop:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] desktop:items-center desktop:gap-16">
      <ul role="listbox" aria-label="Services" className="m-0 list-none border-t border-border p-0">
        {items.map((it, i) => (
          <li key={it.title} role="option" aria-selected={i === active} data-testid="wheel-list-row" className="border-b border-border">
            <button
              type="button"
              onClick={() => setActive(i)}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              className="flex w-full cursor-pointer items-baseline justify-between border-none bg-transparent p-0 py-3.5 text-left"
            >
              <span
                className="font-medium tracking-[-0.045em]"
                style={{
                  fontSize: 52,
                  lineHeight: 1,
                  color: i === active ? "var(--accent)" : "var(--text)",
                  transition: "color 0.3s",
                }}
              >
                {it.title}
              </span>
              <span className="mono-label text-muted">({pad2(i + 1)})</span>
            </button>
          </li>
        ))}
      </ul>
      {showPreview && <CompactPreview item={item} index={active} total={items.length} />}
    </div>
  );
}

function CompactPreview({
  item,
  index,
  total,
}: {
  item: WheelItem;
  index: number;
  total: number;
}) {
  return (
    <div className="flex flex-col gap-4">
      <div className="relative aspect-video w-full overflow-hidden rounded-[4px] bg-surface">
        <img
          key={item.image}
          src={item.image}
          alt={item.title}
          className="absolute inset-0 h-full w-full object-cover"
          style={{ animation: "fadeIn .2s ease" }}
        />
        <span className="mono-label absolute left-3 top-3 text-[#F2F1EE] mix-blend-difference">
          ({pad2(index + 1)}/{pad2(total)})
        </span>
      </div>
      <PreviewMeta item={item} />
    </div>
  );
}

function PreviewMeta({ item }: { item: WheelItem }) {
  return (
    <>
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
    </>
  );
}

function Wheel3D({
  items,
  showPreview,
  stickyTop,
  scrollPerItem,
  step,
  perspective,
}: {
  items: WheelItem[];
  showPreview: boolean;
  stickyTop: number;
  scrollPerItem: number;
  step: number;
  perspective: number;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const wheelRef = useRef<HTMLDivElement>(null);
  const blurRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [rotation, setRotation] = useState(0);
  const [previewH, setPreviewH] = useState(600);

  const rotationSpring = useRef<SpringValue | null>(null);
  const dragRef = useRef<{ y: number; start: number } | null>(null);
  const commitRef = useRef<(() => void) | null>(null);

  const n = items.length;
  const itemH = 84;
  const visualH = itemH * 1.05;
  const radius = radiusFor(visualH, step);

  // total rotation target = scrollBase + dragOffset
  const scrollBaseRef = useRef(0);
  const dragOffsetRef = useRef(0);

  // measure the sticky row (content-driven) → container scroll length.
  // Observing the container itself would feed back (height = measured + N*320
  // re-measured every RO cycle → runaway page height).
  useEffect(() => {
    const el = stickyRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver((entries) => {
      const h = Math.round(entries[0].contentRect.height);
      setPreviewH((prev) => (prev === h ? prev : h));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // rotation spring + scroll trigger + blur
  useEffect(() => {
    rotationSpring.current = new SpringValue(0, {
      stiffness: 120,
      damping: 22,
      mass: 0.6,
    });
    const unsubs = [
      rotationSpring.current.onUpdate((v) => {
        setRotation(v);
        if (wheelRef.current)
          wheelRef.current.style.transform = `rotateX(${v}deg) translateZ(${-radius}px)`;
        const idx = Math.max(
          0,
          Math.min(n - 1, Math.round(v / step)),
        );
        setActive((prev) => (prev === idx ? prev : idx));
      }),
    ];

    const st = ScrollTrigger.create({
      trigger: containerRef.current,
      start: `top ${stickyTop}px`,
      end: "bottom bottom",
      onUpdate: (self) => {
        scrollBaseRef.current = self.progress * (n - 1) * step;
        commit();
      },
    });

    const onScroll = () => {
      if (blurRef.current)
        blurRef.current.style.filter = `blur(${blurFor(window.scrollY)}px)`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    function commit() {
      rotationSpring.current?.set(
        scrollBaseRef.current + dragOffsetRef.current,
      );
    }

    // expose commit for pointer handlers
    commitRef.current = commit;

    return () => {
      unsubs.forEach((u) => u());
      st.kill();
      window.removeEventListener("scroll", onScroll);
      rotationSpring.current?.destroy();
      rotationSpring.current = null;
      commitRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [n, step, stickyTop]);

  const goToIndex = (idx: number) => {
    const clamped = Math.max(0, Math.min(n - 1, idx));
    setActive(clamped); // intent drives selection synchronously
    dragOffsetRef.current = clamped * step - scrollBaseRef.current;
    commitRef.current?.();
  };

  const onPointerDown = (e: React.PointerEvent) => {
    dragRef.current = { y: e.clientY, start: dragOffsetRef.current };
    try {
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    } catch {
      /* jsdom */
    }
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragRef.current) return;
    dragOffsetRef.current =
      dragRef.current.start - (e.clientY - dragRef.current.y) * 0.35;
    commitRef.current?.();
    if (viewportRef.current)
      viewportRef.current.dataset.rotation = String(dragOffsetRef.current);
  };
  const onPointerUp = () => {
    if (!dragRef.current) return;
    dragRef.current = null;
    // snap to nearest face
    const current = scrollBaseRef.current + dragOffsetRef.current;
    const idx = Math.max(0, Math.min(n - 1, Math.round(current / step)));
    setActive(idx);
    dragOffsetRef.current = idx * step - scrollBaseRef.current;
    commitRef.current?.();
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      goToIndex(active + 1);
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      goToIndex(active - 1);
    }
  };

  const current = items[Math.min(active, n - 1)];

  return (
    <div
      ref={containerRef}
      className="relative w-full"
      style={{ height: previewH + Math.max(0, n - 1) * scrollPerItem }}
    >
      <div
        ref={stickyRef}
        className="sticky flex w-full items-center gap-16"
        style={{ top: stickyTop }}
      >
        <div
          ref={viewportRef}
          tabIndex={0}
          role="listbox"
          aria-label="Services"
          aria-activedescendant={`kw-item-${active}`}
          onKeyDown={onKeyDown}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          data-testid="wheel-viewport"
          data-cursor="Drag"
          data-rotation="0"
          className="relative flex-1 cursor-grab select-none outline-none"
          style={{
            height: visualH * 6.2,
            perspective,
            touchAction: "pan-x",
          }}
        >
          <div ref={blurRef} className="absolute inset-0">
            {/* divider lines */}
            <div
              aria-hidden="true"
              className="absolute left-0 right-0 h-px bg-border"
              style={{ top: `calc(50% - ${visualH / 2 + 8}px)` }}
            />
            <div
              aria-hidden="true"
              className="absolute left-0 right-0 h-px bg-border"
              style={{ top: `calc(50% + ${visualH / 2 + 8}px)` }}
            />
            {/* 3D wheel */}
            <div
              ref={wheelRef}
              aria-hidden="true"
              className="absolute left-0 right-0 top-1/2 h-0"
              style={{
                transformStyle: "preserve-3d",
                transform: `translateZ(${f3(-radius)}px)`,
              }}
            >
              {items.map((it, i) => {
                const faceAngle = -i * step;
                const opacity = opacityFor(faceAngle, rotation, step);
                return (
                  <div
                    key={it.title}
                    id={`kw-item-${i}`}
                    role="option"
                    aria-selected={i === active}
                    data-testid={`wheel-item-${i}`}
                    onClick={() => goToIndex(i)}
                    className="absolute left-0 right-0 flex cursor-pointer items-center justify-between gap-4"
                    style={{
                      height: `${f3(visualH)}px`,
                      top: `${f3(-visualH / 2)}px`,
                      transform: `rotateX(${faceAngle}deg) translateZ(${f3(radius)}px)`,
                      backfaceVisibility: "hidden",
                      opacity: f3(opacity),
                    }}
                  >
                    <span
                      className="whitespace-nowrap font-medium tracking-[-0.045em]"
                      style={{
                        fontFamily: "var(--font-geist-sans)",
                        fontSize: itemH,
                        lineHeight: 1,
                        color: i === active ? "var(--accent)" : "var(--text)",
                        transform: i === active ? "translateX(12px)" : "translateX(0)",
                        transition: "color 0.3s, transform 0.3s",
                      }}
                    >
                      {it.title}
                    </span>
                    <span className="mono-label text-muted">{pad2(i + 1)}</span>
                  </div>
                );
              })}
            </div>
            {/* counter */}
            <span className="mono-label absolute right-0 text-muted" style={{ top: `calc(50% - ${visualH / 2 + 28}px)` }}>
              ({pad2(active + 1)}/{pad2(n)})
            </span>
            {/* mask fade */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                WebkitMaskImage:
                  "linear-gradient(to bottom, transparent 0%, #000 22%, #000 78%, transparent 100%)",
                maskImage:
                  "linear-gradient(to bottom, transparent 0%, #000 22%, #000 78%, transparent 100%)",
              }}
            />
          </div>
        </div>

        {showPreview && (
          <div className="hidden desktop:block" style={{ width: "min(520px, 38vw)" }}>
            <div className="relative w-full overflow-hidden rounded-[4px] bg-surface" style={{ aspectRatio: "4 / 5", maxHeight: "calc(100vh - 300px)", minHeight: 260 }}>
              <img
                key={current.image}
                src={current.image}
                alt={current.title}
                className="absolute inset-0 h-full w-full object-cover"
                style={{ animation: "fadeIn .2s ease" }}
              />
              <span className="mono-label absolute left-3 top-3 text-[#F2F1EE] mix-blend-difference">
                ({pad2(active + 1)}/{pad2(n)})
              </span>
            </div>
            <PreviewMeta item={current} />
          </div>
        )}
      </div>
    </div>
  );
}
