import { render, screen, cleanup } from "@testing-library/react";
import { wrapX, speedMultiplier, skewFor } from "@/lib/marqueeMath";
import { VelocityMarquee } from "@/components/marquee/VelocityMarquee";
import { afterEach, describe, expect, it } from "vitest";

afterEach(cleanup);

describe("marqueeMath", () => {
  const CLIENTS = [
    "Nothing Studio",
    "Arc Mobility",
    "Kinfolk",
    "Oatside",
    "Hypha Labs",
    "Museo Nuevo",
  ];

  it("wrapX keeps x within [-w, 0)", () => {
    expect(wrapX(-100, 1000)).toBe(-100);
    expect(wrapX(0, 1000)).toBe(-1000); // 0 wraps to -w
    expect(wrapX(-1500, 1000)).toBe(-500);
    expect(wrapX(50, 1000)).toBe(-950);
    for (const x of [0, -1, -999, -1500, 3000]) {
      const w = wrapX(x, 1000);
      expect(w).toBeLessThanOrEqual(0);
      expect(w).toBeGreaterThanOrEqual(-1000);
    }
  });

  it("speedMultiplier: velocity 1500 → ×6 (spring output ±5 max)", () => {
    expect(speedMultiplier(0)).toBe(1);
    expect(speedMultiplier(1500)).toBeCloseTo(6);
    expect(speedMultiplier(-1500)).toBeCloseTo(6);
    // unclamped: extreme velocity grows beyond 6
    expect(speedMultiplier(3000)).toBeGreaterThan(6);
  });

  it("skewFor: +12 at −2500, −12 at +2500, 0 at rest", () => {
    expect(skewFor(-2500)).toBeCloseTo(12);
    expect(skewFor(2500)).toBeCloseTo(-12);
    expect(skewFor(0)).toBe(0);
    expect(skewFor(-1250)).toBeCloseTo(6);
  });
});

describe("VelocityMarquee", () => {
  const CLIENTS = [
    "Nothing Studio",
    "Arc Mobility",
    "Kinfolk",
    "Oatside",
    "Hypha Labs",
    "Museo Nuevo",
  ];

  it("renders live copy + 2 aria-hidden copies with separators", () => {
    render(<VelocityMarquee items={CLIENTS} />);
    const root = screen.getByRole("marquee");
    expect(root).toHaveAttribute(
      "aria-label",
      CLIENTS.join(", "),
    );
    const copies = root.querySelectorAll('[data-copy]');
    expect(copies.length).toBe(3);
    expect(copies[0].getAttribute("aria-hidden")).toBeNull();
    expect(copies[1].getAttribute("aria-hidden")).toBe("true");
    expect(copies[2].getAttribute("aria-hidden")).toBe("true");
    const sep = root.querySelector('[data-separator]')!;
    expect(sep.textContent).toBe("✳");
  });

  it("outline variant applies text stroke", () => {
    render(<VelocityMarquee items={CLIENTS} outline />);
    const first = screen.getByRole("marquee").querySelector(".outline-marquee-text")!;
    // jsdom CSSOM drops -webkit-text-stroke; assert via inline style string
    expect(first.getAttribute("style")).toContain("-webkit-text-stroke");
    expect(first.style.color).toBe("transparent");
  });

  it("reduced motion renders static wrapped fallback", () => {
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
    render(<VelocityMarquee items={CLIENTS} />);
    expect(screen.queryByRole("marquee")).toBeNull();
    expect(screen.getByText("Nothing Studio")).toBeInTheDocument();
    // restore default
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
