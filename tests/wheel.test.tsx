import { render, screen, cleanup, fireEvent, act } from "@testing-library/react";
import { KineticWheel, type WheelItem } from "@/components/wheel/KineticWheel";
import { afterEach, describe, expect, it } from "vitest";

afterEach(cleanup);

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

describe("KineticWheel (flat list)", () => {
  it("renders 6 selectable rows in normal flow, first active, preview visible", () => {
    render(<KineticWheel items={SERVICES} />);
    const rows = document.querySelectorAll('[data-testid="wheel-list-row"]');
    expect(rows.length).toBe(6);
    expect(activeIndex()).toBe(0);
    expect(screen.getAllByText("(01/06)").length).toBeGreaterThan(0);
    expect(screen.getByText(/Names, marks and living systems/)).toBeInTheDocument();
    // rows scroll with the document — no sticky viewport rig
    expect(document.querySelector('[data-testid="wheel-viewport"]')).toBeNull();
  });

  it("hover selects a row and swaps the preview", () => {
    render(<KineticWheel items={SERVICES} />);
    const rows = document.querySelectorAll('[data-testid="wheel-list-row"] button');
    act(() => {
      fireEvent.mouseEnter(rows[1]);
    });
    expect(activeIndex()).toBe(1);
    expect(screen.getByText(/Fast, editorial/)).toBeInTheDocument();
    expect(screen.getAllByText("(02/06)").length).toBeGreaterThan(0);
  });

  it("click selects a row", () => {
    render(<KineticWheel items={SERVICES} />);
    const rows = document.querySelectorAll('[data-testid="wheel-list-row"] button');
    act(() => {
      fireEvent.click(rows[3]);
    });
    expect(activeIndex()).toBe(3);
    expect(screen.getByText("Campaigns")).toBeInTheDocument();
  });

  it("keyboard focus selects a row", () => {
    render(<KineticWheel items={SERVICES} />);
    const rows = document.querySelectorAll('[data-testid="wheel-list-row"] button');
    act(() => {
      fireEvent.focus(rows[2]);
    });
    expect(activeIndex()).toBe(2);
  });

  it("preview can be hidden", () => {
    render(<KineticWheel items={SERVICES} showPreview={false} />);
    expect(screen.queryByText("(01/06)")).toBeNull();
  });
});
