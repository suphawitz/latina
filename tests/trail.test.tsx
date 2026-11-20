import { render, cleanup, fireEvent, act } from "@testing-library/react";
import { ImageTrail, TRAIL_DISTANCE } from "@/components/trail/ImageTrail";
import { afterEach, describe, expect, it, vi } from "vitest";

afterEach(cleanup);

// fine-pointer environment for spawn tests
window.matchMedia = ((q: string) =>
  ({
    matches: q === "(hover: hover) and (pointer: fine)",
    media: q,
    onchange: null,
    addEventListener: () => () => {},
    removeEventListener: () => {},
    addListener: () => {},
    removeListener: () => {},
    dispatchEvent: () => false,
  }) as unknown as MediaQueryList) as typeof window.matchMedia;

const IMAGES = Array.from({ length: 6 }, (_, i) => `/images/trail-0${i + 1}.jpg`);

function move(section: HTMLElement, x: number, y: number, type = "mouse") {
  act(() => {
    const ev = new MouseEvent("pointermove", {
      bubbles: true,
      clientX: x,
      clientY: y,
    }) as PointerEvent;
    Object.defineProperty(ev, "pointerType", { value: type });
    section.dispatchEvent(ev);
  });
}

const p = (el: HTMLElement) => el as HTMLElement;

describe("ImageTrail", () => {
  it("exposes spawn distance constant 90px (spec)", () => {
    expect(TRAIL_DISTANCE).toBe(90);
  });

  it("first move spawns; sub-move <90px does not add", () => {
    const { getByTestId } = render(
      <ImageTrail images={IMAGES} eyebrow="(04) Playground" title="Move your cursor." />,
    );
    const section = getByTestId("trail-section");
    move(p(section), 100, 100);
    expect(section.querySelectorAll('[data-testid="trail-img"]').length).toBe(1);
    move(p(section), 120, 110); // 22px — below spawn distance
    expect(section.querySelectorAll('[data-testid="trail-img"]').length).toBe(1);
  });

  it("a ≥90px move spawns another image with rotation style", () => {
    const { getByTestId } = render(
      <ImageTrail images={IMAGES} eyebrow="(04) Playground" title="Move your cursor." />,
    );
    const section = getByTestId("trail-section");
    move(p(section), 100, 100);
    move(p(section), 200, 100); // 100px — spawns
    const imgs = section.querySelectorAll('[data-testid="trail-img"]');
    expect(imgs.length).toBe(2);
    expect((imgs[1] as HTMLElement).style.rotate).not.toBe("");
  });

  it("caps concurrent images at 11", () => {
    const { getByTestId } = render(
      <ImageTrail images={IMAGES} eyebrow="(04) Playground" title="Move your cursor." />,
    );
    const section = getByTestId("trail-section");
    let x = 100;
    for (let i = 0; i < 13; i++) {
      move(p(section), (x += 100), 100);
    }
    expect(section.querySelectorAll('[data-testid="trail-img"]').length).toBe(11);
  });

  it("touch pointer spawns nothing (grid fallback stays)", () => {
    const { getByTestId } = render(
      <ImageTrail images={IMAGES} eyebrow="(04) Playground" title="Move your cursor." />,
    );
    const section = getByTestId("trail-section");
    move(p(section), 100, 100, "touch");
    move(p(section), 400, 100, "touch");
    expect(section.querySelectorAll('[data-testid="trail-img"]').length).toBe(0);
  });

  it("reduced motion renders static 3-col grid of first 6 images", () => {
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
    const { getByTestId } = render(
      <ImageTrail images={IMAGES} eyebrow="(04) Playground" title="Move your cursor." />,
    );
    const grid = getByTestId("trail-grid");
    expect(grid.querySelectorAll("img").length).toBe(6);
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
