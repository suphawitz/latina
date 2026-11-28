"use client";

import { useEffect, useRef, useState } from "react";
import { SpringValue } from "@/lib/spring";
import { useReducedMotion, useFinePointer } from "@/lib/hooks/useMediaQuery";

type Mode = "default" | "magnet" | "label";

const STYLE_ID = "latina-cursor-style";

/** cursor:none on everything except text-entry surfaces. */
function injectHideNative() {
  if (document.getElementById(STYLE_ID)) return;
  const style = document.createElement("style");
  style.id = STYLE_ID;
  style.textContent =
    "html, html *:not(input):not(textarea):not(select):not([contenteditable='true']) { cursor: none !important; }";
  document.head.appendChild(style);
}

function removeHideNative() {
  document.getElementById(STYLE_ID)?.remove();
}

/**
 * Three-mode custom cursor (spec §Custom cursor):
 * default ring+dot (difference blend) / magnet pill over short controls /
 * accent label circle over [data-cursor] + image links. Fine-pointer only.
 */
export function CustomCursor({
  size = 36,
  viewLabel = "View",
  blend = true,
}: {
  size?: number;
  viewLabel?: string;
  blend?: boolean;
}) {
  const reduced = useReducedMotion();
  const fine = useFinePointer();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const [mode, setMode] = useState<Mode>("default");
  const [label, setLabel] = useState("");
  const [active, setActive] = useState(false);

  const posRef = useRef<HTMLDivElement>(null);
  const circleRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLSpanElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const lastPoint = useRef({ x: -100, y: -100 });

  const x = useRef<SpringValue | null>(null);
  const y = useRef<SpringValue | null>(null);
  const w = useRef<SpringValue | null>(null);
  const h = useRef<SpringValue | null>(null);

  useEffect(() => {
    x.current = new SpringValue(-100, { stiffness: 380, damping: 32, mass: 0.5 });
    y.current = new SpringValue(-100, { stiffness: 380, damping: 32, mass: 0.5 });
    w.current = new SpringValue(size, { stiffness: 300, damping: 26, mass: 1 });
    h.current = new SpringValue(size, { stiffness: 300, damping: 26, mass: 1 });
    const unsubs = [
      x.current.onUpdate((v) => {
        if (posRef.current && y.current)
          posRef.current.style.transform = `translate(${v}px, ${y.current.get()}px)`;
      }),
      y.current.onUpdate((v) => {
        if (posRef.current && x.current)
          posRef.current.style.transform = `translate(${x.current.get()}px, ${v}px)`;
      }),
      w.current.onUpdate((v) => {
        if (circleRef.current) circleRef.current.style.width = `${v}px`;
      }),
      h.current.onUpdate((v) => {
        if (circleRef.current) circleRef.current.style.height = `${v}px`;
      }),
    ];
    return () => {
      unsubs.forEach((u) => u());
      Object.values({ x, y, w, h }).forEach((s) => s.current?.destroy());
    };
  }, [size]);

  useEffect(() => {
    if (!fine || reduced) {
      removeHideNative();
      return;
    }

    const detect = (
      target: Element | null,
      clientX: number,
      clientY: number,
    ) => {
      const labelHost = target?.closest("[data-cursor]");
      const link = target?.closest("a");
      const control = target?.closest(
        "button, [role='button'], [data-magnetic]",
      );

      if (labelHost) {
        setMode("label");
        setLabel(labelHost.getAttribute("data-cursor") || viewLabel);
        x.current?.set(clientX);
        y.current?.set(clientY);
        w.current?.set(size * 2.4);
        h.current?.set(size * 2.4);
        return;
      }
      if (link && link.querySelector("img")) {
        setMode("label");
        setLabel(viewLabel);
        x.current?.set(clientX);
        y.current?.set(clientY);
        w.current?.set(size * 2.4);
        h.current?.set(size * 2.4);
        return;
      }
      const magnetHost = control ?? (link && link.getBoundingClientRect().height < 80 ? link : null);
      if (magnetHost && magnetHost.getBoundingClientRect().height < 80) {
        const box = magnetHost.getBoundingClientRect();
        const cx = box.left + box.width / 2;
        const cy = box.top + box.height / 2;
        setMode("magnet");
        x.current?.set(cx + (clientX - cx) * 0.25);
        y.current?.set(cy + (clientY - cy) * 0.25);
        w.current?.set(box.width + 14);
        h.current?.set(box.height + 14);
        return;
      }
      setMode("default");
      setLabel("");
      x.current?.set(clientX);
      y.current?.set(clientY);
      w.current?.set(size);
      h.current?.set(size);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      setActive(true);
      lastPoint.current = { x: e.clientX, y: e.clientY };
      detect(
        e.target instanceof Element ? e.target : null,
        e.clientX,
        e.clientY,
      );
    };

    const onScroll = () => {
      const { x: px, y: py } = lastPoint.current;
      if (px < 0) return;
      detect(document.elementFromPoint(px, py), px, py);
    };

    const onLeave = () => setActive(false);

    injectHideNative();
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      removeHideNative();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [fine, reduced, size, viewLabel]);

  if (!mounted || !fine || reduced) return null;

  const isLabel = mode === "label";
  const isMagnet = mode === "magnet";

  return (
    <div
      data-testid="cursor-root"
      data-mode={mode}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[10000]"
      style={{
        mixBlendMode: blend && !isLabel && !isMagnet ? "difference" : "normal",
      }}
    >
      <div
        ref={posRef}
        className="fixed left-0 top-0"
        style={{
          transform: "translate(-100px, -100px)",
          opacity: active ? 1 : 0,
          transition: "opacity 0.2s",
        }}
      >
        <div
          ref={circleRef}
          className="absolute grid place-items-center overflow-hidden rounded-full border"
          style={{
            transform: "translate(-50%, -50%)",
            width: size,
            height: size,
            borderColor: isLabel ? "var(--accent)" : "rgb(255,255,255)",
            backgroundColor: isLabel ? "var(--accent)" : "rgba(0,0,0,0)",
            boxSizing: "border-box",
          }}
        >
          <span
            ref={dotRef}
            className="block rounded-full bg-white"
            style={{
              width: 6,
              height: 6,
              opacity: isLabel || isMagnet ? 0 : 1,
              transition: "opacity 0.2s",
            }}
          />
          <span
            ref={labelRef}
            data-testid="cursor-label"
            className="mono-label absolute whitespace-nowrap"
            style={{
              color: "rgb(12,12,12)",
              opacity: isLabel ? 1 : 0,
              transform: isLabel ? "scale(1)" : "scale(0.6)",
              transition: "opacity 0.2s, transform 0.2s",
            }}
          >
            {label}
          </span>
        </div>
      </div>
    </div>
  );
}
