import { render, screen, cleanup, fireEvent, act } from "@testing-library/react";
import { radiusFor, opacityFor, blurFor } from "@/lib/wheelMath";
import { KineticWheel, type WheelItem } from "@/components/wheel/KineticWheel";
import { afterEach, describe, expect, it } from "vitest";

afterEach(cleanup);

describe("wheelMath", () => {
  it("radiusFor: itemH/2 / tan(step/2)", () => {
    const expected = 88.2 / 2 / Math.tan((22 / 2) * (Math.PI / 180));
    expect(radiusFor(88.2, 22)).toBeCloseTo(expected, 6);
    expect(radiusFor(88.2, 22)).toBeCloseTo(226.87, 1);
  });

  it("opacityFor: cos(distance)^1.6 clamped at 90°", () => {
    expect(opacityFor(0, 0, 22)).toBeCloseTo(1, 6);
    const cos22 = Math.cos((22 * Math.PI) / 180);
    expect(opacityFor(22, 0, 22)).toBeCloseTo(Math.pow(cos22, 1.6), 6);
    expect(opacityFor(90, 0, 22)).toBeCloseTo(0, 6);
    // beyond 90° stays 0
    expect(opacityFor(180, 0, 22)).toBe(0);
  });

  it("blurFor: min(|y|/3000, 0.8)", () => {
    expect(blurFor(0)).toBe(0);
    expect(blurFor(3000)).toBeCloseTo(0.8);
    expect(blurFor(9000)).toBeCloseTo(0.8);
    expect(blurFor(1500)).toBeCloseTo(0.5);
  });
});

const SERVICES: WheelItem[] = [
  { title: "Brand Identity", text: "Names, marks and living systems.", tags: ["Strategy", "Naming", "Visual System"], image: "/images/work-soft-machines-cover.jpg" },
  { title: "Websites", text: "Fast, editorial, unmistakably yours.", tags: ["UX", "Development"], image: "/images/work-shellhouse-cover.jpg" },
  { title: "Motion", text: "Logos that breathe.", tags: ["2D", "3D"], image: "/images/work-lumen-cover.jpg" },
  { title: "Campaigns", text: "Ideas with legs.", tags: ["Concept"], image: "/images/work-pink-geometry-cover.jpg" },
  { title: "Products", text: "From sketch to shipped.", tags: ["Product"], image: "/images/work-copper-lab-cover.jpg" },
  { title: "Strategy", text: "Positioning and story work.", tags: ["Research"], image: "/images/work-no-7-objects-cover.jpg" },
];

function activeIndex() {
  const options = document.querySelectorAll('[role="option"]');
  for (let i = 0; i < options.length; i++) {
    if (options[i].getAttribute("aria-selected") === "true") return i;
  }
  return -1;
}

describe("KineticWheel", () => {
  it("renders 6 options with counter, first selected, preview visible", () => {
    render(<KineticWheel items={SERVICES} />);
    const options = document.querySelectorAll('[role="option"]');
    expect(options.length).toBe(6);
    expect(options[0].getAttribute("aria-selected")).toBe("true");
    expect(screen.getAllByText("(01/06)").length).toBeGreaterThan(0);
    expect(screen.getByText(/Names, marks and living systems/)).toBeInTheDocument();
  });

  it("ArrowDown activates next item; ArrowUp goes back", () => {
    render(<KineticWheel items={SERVICES} />);
    const viewport = document.querySelector('[data-testid="wheel-viewport"]')!;
    act(() => {
      fireEvent.keyDown(viewport, { key: "ArrowDown" });
    });
    expect(activeIndex()).toBe(1);
    act(() => {
      fireEvent.keyDown(viewport, { key: "ArrowDown" });
    });
    expect(activeIndex()).toBe(2);
    act(() => {
      fireEvent.keyDown(viewport, { key: "ArrowUp" });
    });
    expect(activeIndex()).toBe(1);
  });

  it("drag: pointer down + move dy 100 → rotation offset −35", () => {
    render(<KineticWheel items={SERVICES} />);
    const viewport = document.querySelector('[data-testid="wheel-viewport"]')!;
    act(() => {
      fireEvent.pointerDown(viewport, { pointerId: 1, clientY: 100 });
      fireEvent.pointerMove(viewport, { pointerId: 1, clientY: 200 });
    });
    const rot = parseFloat(viewport.getAttribute("data-rotation")!);
    expect(rot).toBeCloseTo(-35, 0);
    act(() => {
      fireEvent.pointerUp(viewport, { pointerId: 1, clientY: 200 });
    });
  });

  it("click item selects it and preview swaps", () => {
    render(<KineticWheel items={SERVICES} />);
    const options = document.querySelectorAll('[role="option"]');
    act(() => {
      fireEvent.click(options[3]);
    });
    expect(activeIndex()).toBe(3);
    expect(screen.getByText("Campaigns")).toBeInTheDocument();
    expect(screen.getAllByText("(04/06)").length).toBeGreaterThan(0);
  });

  it("reduced motion renders flat list without 3D viewport", () => {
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
    render(<KineticWheel items={SERVICES} />);
    expect(document.querySelector('[data-testid="wheel-viewport"]')).toBeNull();
    const rows = document.querySelectorAll('[data-testid="wheel-list-row"]');
    expect(rows.length).toBe(6);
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
