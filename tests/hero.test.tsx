import { render, screen, cleanup, fireEvent, act } from "@testing-library/react";
import { HeroScroll } from "@/components/hero/HeroScroll";
import { afterEach, describe, expect, it } from "vitest";

afterEach(cleanup);

function mouseMove(el: HTMLElement, x = 300, y = 200) {
  act(() => {
    const ev = new MouseEvent("pointermove", {
      bubbles: true,
      clientX: x,
      clientY: y,
    }) as PointerEvent;
    Object.defineProperty(ev, "pointerType", { value: "mouse" });
    el.dispatchEvent(ev);
  });
}

describe("HeroScroll", () => {
  it("renders dual-layer words: dark outside + light inside clip window", () => {
    render(<HeroScroll />);
    // exactly ONE h1 (inner layer is aria-hidden spans — no duplicate heading)
    const h1s = document.querySelectorAll("h1");
    expect(h1s.length).toBe(1);
    expect(h1s[0].textContent).toBe("LATINA");
    const words = document.querySelectorAll('[data-hero-word="LATINA"]');
    expect(words.length).toBe(2);
    // second line right-aligned word DEV©
    const dev = document.querySelectorAll('[data-hero-word="DEV©"]');
    expect(dev.length).toBe(2);
    // inner word layer is hidden from AT
    const innerLayer = words[1].closest("[aria-hidden='true']");
    expect(innerLayer).not.toBeNull();
  });

  it("window starts with inset(33% 36% round 6px) clip", () => {
    render(<HeroScroll />);
    const win = document.querySelector('[data-testid="hero-window"]')!;
    expect(win.style.clipPath).toContain("inset(33%");
    expect(win.style.clipPath).toContain("36%");
    expect(win.style.clipPath).toContain("round 6px");
  });

  it("renders the four corner labels + Berlin live clock", () => {
    render(<HeroScroll />);
    expect(screen.getByText("(Index) Independent creative agency")).toBeInTheDocument();
    expect(screen.getByText("Berlin")).toBeInTheDocument();
    expect(screen.getByText("52.5200° N, 13.4050° E")).toBeInTheDocument();
    expect(screen.getByText("Scroll to open ↓")).toBeInTheDocument();
    expect(screen.getByTestId("live-clock")).toBeInTheDocument();
  });

  it("uses the hero window image", () => {
    render(<HeroScroll />);
    const img = document.querySelector('[data-testid="hero-window"] img')!;
    // next/image src is the loader URL containing the original path
    expect(decodeURIComponent(img.getAttribute("src")!)).toContain(
      "/images/hero-window.jpg",
    );
  });

  it("mouse parallax sets nonzero target; touch does not", () => {
    render(<HeroScroll />);
    const section = document.querySelector('[data-testid="hero-section"]')!;
    expect(section.getAttribute("data-parallax-x")).toBe("0");
    mouseMove(section, 100, 100);
    expect(parseFloat(section.getAttribute("data-parallax-x")!)).not.toBe(0);
    // touch must not move parallax
    const before = section.getAttribute("data-parallax-x");
    act(() => {
      const ev = new MouseEvent("pointermove", {
        bubbles: true,
        clientX: 50,
        clientY: 50,
      }) as PointerEvent;
      Object.defineProperty(ev, "pointerType", { value: "touch" });
      section.dispatchEvent(ev);
    });
    expect(section.getAttribute("data-parallax-x")).toBe(before);
  });

  it("reduced motion renders static variant (no clip window, no scroll rig)", () => {
    window.matchMedia = ((q: string) =>
      ({
        matches: q === "(prefers-reduced-motion: reduce)",
        media: q,
        onchange: null,
        addEventListener: () => () => {},
        removeEventListener: () => {},
        addListener: () => {},
        removeListener: () => {},
        dispatchEvent: () => false,
      }) as unknown as MediaQueryList) as typeof window.matchMedia;
    render(<HeroScroll />);
    expect(document.querySelector('[data-testid="hero-window"]')).toBeNull();
    // static hero still shows the image + words
    expect(document.querySelectorAll('[data-hero-word="LATINA"]').length).toBe(1);
    expect(
      document.querySelector('[data-testid="hero-static"] img'),
    ).not.toBeNull();
    // restore
    window.matchMedia = ((q: string) =>
      ({
        matches: false,
        media: q,
        onchange: null,
        addEventListener: () => () => {},
        removeEventListener: () => {},
        addListener: () => {},
        removeListener: () => {},
        dispatchEvent: () => false,
      }) as unknown as MediaQueryList) as typeof window.matchMedia;
  });
});
