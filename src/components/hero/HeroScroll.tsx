"use client";

import { useEffect, useRef } from "react";
import { HeroLabels } from "@/components/hero/HeroLabels";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { SpringValue } from "@/lib/spring";
import { useReducedMotion } from "@/lib/hooks/useMediaQuery";

const SCROLL_LENGTH_VH = 120; // spec: 120vh extra scroll
const OVERLAY_MAX = 0.25;

const H1_STYLE: React.CSSProperties = {
  fontSize: "clamp(56px, 15.5vw, 280px)",
  lineHeight: 0.85,
  letterSpacing: "-0.055em",
  fontWeight: 600,
  whiteSpace: "nowrap",
  margin: 0,
};

function WordsLayer({ color }: { color: string }) {
  return (
    <div
      aria-hidden={false}
      className="pointer-events-none absolute inset-0 flex flex-col justify-center px-[var(--idept-gutter)]"
      style={{
        "--idept-gutter": "clamp(20px, 3.4vw, 48px)",
        color,
      } as React.CSSProperties}
    >
      <h1 data-hero-word="LATINA" style={H1_STYLE}>
        LATINA
      </h1>
      <span
        data-hero-word="DEV©"
        aria-hidden="true"
        style={{ ...H1_STYLE, alignSelf: "flex-end" }}
      >
        DEV©
      </span>
    </div>
  );
}

/**
 * Hero "Scroll to open" (spec §Hero): 220vh section with a sticky stage;
 * scroll progress (spring 140/30/.4) opens a center clip-path window
 * revealing a full-bleed image while the two word layers slide apart and
 * cross-fade. Mouse parallax on the image (spring 80/20, ±24px).
 */
export function HeroScroll({
  wordLeft = "LATINA",
  wordRight = "DEV©",
  image = "/images/hero-window.jpg",
}: {
  wordLeft?: string;
  wordRight?: string;
  image?: string;
}) {
  const reduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const windowRef = useRef<HTMLDivElement>(null);
  const imgWrapRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const outerWordsRef = useRef<HTMLDivElement>(null);
  const innerWordsRef = useRef<HTMLDivElement>(null);

  // parallax springs
  const px = useRef(new SpringValue(0, { stiffness: 80, damping: 20 }));
  const py = useRef(new SpringValue(0, { stiffness: 80, damping: 20 }));

  useEffect(() => {
    if (reduced) return;
    const section = sectionRef.current;
    const win = windowRef.current;
    const imgWrap = imgWrapRef.current;
    const overlay = overlayRef.current;
    const outerWords = outerWordsRef.current;
    const innerWords = innerWordsRef.current;
    if (!section || !win || !imgWrap || !overlay || !outerWords || !innerWords)
      return;

    const progress = new SpringValue(0, { stiffness: 140, damping: 30, mass: 0.4 });

    const apply = () => {
      const p = progress.get();
      const t = Math.min(1, p / 0.85); // window opens over 0→0.85
      const insetY = 33 * (1 - t);
      const insetX = 36 * (1 - t);
      const radius = 6 * (1 - t);
      win.style.clipPath = `inset(${insetY}% ${insetX}% ${insetY}% ${insetX}% round ${radius}px)`;
      const scale = 1.35 + (1 - 1.35) * Math.min(1, p);
      imgWrap.style.transform = `scale(${scale})`;
      overlay.style.opacity = String(OVERLAY_MAX * Math.min(1, p));
      const wordShift = 55 * t; // vw
      const fade = p < 0.55 ? 1 : Math.max(0, 1 - (p - 0.55) / 0.3);
      outerWords.style.transform = `translateX(${-wordShift}vw)`;
      outerWords.style.opacity = String(fade);
      innerWords.style.transform = `translateX(${wordShift}vw)`;
      innerWords.style.opacity = String(fade);
    };

    progress.onUpdate(apply);
    // initial state
    gsap.set(win, { clipPath: "inset(33% 36% 33% 36% round 6px)" });
    apply();

    // parallax springs → image wrap
    const unsubX = px.current.onUpdate((v) => {
      if (imgWrapRef.current && py.current)
        imgWrapRef.current.style.translate = `${v}px ${py.current.get()}px`;
    });

    const st = ScrollTrigger.create({
      trigger: section,
      start: "start start",
      end: "end end",
      onUpdate: (self) => progress.set(self.progress),
    });

    return () => {
      st.kill();
      unsubX();
      progress.destroy();
    };
  }, [reduced]);

  // mouse parallax (±24px, mouse only)
  const onPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reduced || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    px.current.set(nx * -24);
    py.current.set(ny * -24);
    e.currentTarget.dataset.parallaxX = String(nx * -24);
    e.currentTarget.dataset.parallaxY = String(ny * -24);
  };

  if (reduced) {
    return (
      <section
        aria-label={`${wordLeft} ${wordRight}`}
        data-testid="hero-static"
        className="relative h-screen min-h-[560px] w-full overflow-hidden bg-bg"
      >
        <img
          src={image}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/25" />
        <div className="absolute inset-x-[var(--idept-gutter)] bottom-16 flex flex-col gap-1">
          <h1 data-hero-word={wordLeft} style={{ ...H1_STYLE, color: "#F2F1EE" }}>
            {wordLeft}
          </h1>
          <span
            data-hero-word={wordRight}
            aria-hidden="true"
            style={{ ...H1_STYLE, color: "#F2F1EE", alignSelf: "flex-end" }}
          >
            {wordRight}
          </span>
        </div>
        <HeroLabels timeZone="Europe/Berlin" />
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      onPointerMove={onPointerMove}
      data-testid="hero-section"
      aria-label={`${wordLeft} ${wordRight}`}
      data-parallax-x="0"
      data-parallax-y="0"
      className="relative w-full bg-bg"
      style={{
        height: `${100 + SCROLL_LENGTH_VH}vh`,
        "--idept-gutter": "clamp(20px, 3.4vw, 48px)",
      } as React.CSSProperties}
    >
      <div className="sticky top-0 h-screen min-h-[560px] overflow-hidden">
        <HeroLabels timeZone="Europe/Berlin" />

        <div ref={outerWordsRef} className="absolute inset-0 will-change-transform">
          <WordsLayer color="var(--text)" />
        </div>

        {/* clip window — image + inverted words inside */}
        <div
          ref={windowRef}
          data-testid="hero-window"
          className="absolute inset-0 will-change-[clip-path]"
        >
          <div ref={imgWrapRef} className="absolute -inset-6 will-change-transform">
            <img
              src={image}
              alt=""
              draggable={false}
              className="h-full w-full object-cover"
            />
          </div>
          <div ref={overlayRef} className="absolute inset-0 bg-black" style={{ opacity: 0 }} />
          <div ref={innerWordsRef} className="absolute inset-0 will-change-transform">
            <WordsLayer color="#F2F1EE" />
          </div>
        </div>
      </div>
    </section>
  );
}
