import { render, screen, cleanup, fireEvent, act, waitFor } from "@testing-library/react";
import { WorkImageRow, type WorkRowProject } from "@/components/work/WorkImageRow";
import { afterEach, describe, expect, it, vi } from "vitest";

afterEach(cleanup);

const FIXTURE: WorkRowProject[] = [
  { slug: "soft-machines", title: "Soft Machines", category: "Identity", year: "2026", cover: "/images/work-soft-machines-cover.jpg" },
  { slug: "no-7-objects", title: "Nº 7 Objects", category: "E-Commerce", year: "2026", cover: "/images/work-no-7-objects-cover.jpg" },
  { slug: "pink-geometry", title: "Pink Geometry", category: "Campaign", year: "2025", cover: "/images/work-pink-geometry-cover.jpg" },
  { slug: "shellhouse", title: "Shellhouse", category: "Website", year: "2025", cover: "/images/work-shellhouse-cover.jpg" },
  { slug: "lumen", title: "Lumen", category: "Motion", year: "2024", cover: "/images/work-lumen-cover.jpg" },
  { slug: "copper-lab", title: "Copper Lab", category: "Product", year: "2024", cover: "/images/work-copper-lab-cover.jpg" },
];

function hoverCard(index: number) {
  const cards = document.querySelectorAll('[data-testid="work-card"]');
  act(() => {
    // React derives onMouseEnter from mouseover/pointerenter pairs
    fireEvent.mouseOver(cards[index] as HTMLElement);
  });
}

describe("WorkImageRow (desktop accordion)", () => {
  it("renders 6 cards with titles, categories, years, links", () => {
    render(<WorkImageRow projects={FIXTURE} />);
    const cards = document.querySelectorAll('[data-testid="work-card"]');
    expect(cards.length).toBe(6);
    expect(screen.getByText("Soft Machines")).toBeInTheDocument();
    const first = cards[0] as HTMLAnchorElement;
    expect(first.getAttribute("href")).toBe("/work/soft-machines");
    expect(first).toHaveAttribute("data-cursor", "View");
    expect(screen.getByText("(01) Identity")).toBeInTheDocument();
    expect(screen.getAllByText("2026").length).toBeGreaterThan(0);
  });

  it("hover expands hovered card and compresses others", async () => {
    render(<WorkImageRow projects={FIXTURE} />);
    const cards = document.querySelectorAll('[data-testid="work-card"]');
    hoverCard(0);
    expect(cards[0].getAttribute("data-expanded")).toBe("true");
    expect(cards[1].getAttribute("data-expanded")).toBe("false");
    // springs must actually be driven: flexGrow animates toward 6 / 1
    await waitFor(
      () => {
        const grow0 = parseFloat((cards[0] as HTMLElement).style.flexGrow);
        expect(grow0).toBeGreaterThan(5.5);
        const grow1 = parseFloat((cards[1] as HTMLElement).style.flexGrow);
        expect(grow1).toBeLessThan(1.5);
      },
      { timeout: 2500 },
    );
    hoverCard(3);
    expect(cards[3].getAttribute("data-expanded")).toBe("true");
    expect(cards[0].getAttribute("data-expanded")).toBe("false");
  });

  it("vertical label hidden on hovered card, visible on others", () => {
    render(<WorkImageRow projects={FIXTURE} />);
    const labels = document.querySelectorAll('[data-testid="work-vertical-label"]');
    expect(labels.length).toBe(6);
    hoverCard(0);
    expect(labels[0].getAttribute("data-hidden")).toBe("true");
    expect(labels[1].getAttribute("data-hidden")).toBe("false");
  });

  it("meta panel visible only on hovered card", () => {
    render(<WorkImageRow projects={FIXTURE} />);
    hoverCard(2);
    const metas = document.querySelectorAll('[data-testid="work-meta"]');
    expect(metas[2].getAttribute("data-visible")).toBe("true");
    expect(metas[0].getAttribute("data-visible")).toBe("false");
  });

  it("keyboard arrows move focus between cards", () => {
    render(<WorkImageRow projects={FIXTURE} />);
    const cards = [...document.querySelectorAll('[data-testid="work-card"]')] as HTMLElement[];
    cards[0].focus();
    expect(document.activeElement).toBe(cards[0]);
    fireEvent.keyDown(cards[0], { key: "ArrowRight" });
    expect(document.activeElement).toBe(cards[1]);
    fireEvent.keyDown(cards[1], { key: "ArrowLeft" });
    expect(document.activeElement).toBe(cards[0]);
  });
});

describe("WorkImageRow (mobile carousel)", () => {
  it("narrow prop renders snap carousel with 78% cards + meta below", () => {
    render(<WorkImageRow projects={FIXTURE} narrow />);
    const row = document.querySelector('[data-testid="work-row-mobile"]')!;
    expect(row.className).toContain("snap-x");
    const cards = document.querySelectorAll('[data-testid="work-card"]');
    expect(cards.length).toBe(6);
    expect((cards[0] as HTMLElement).className).toContain("w-[78%]");
    expect(screen.getByText("Identity")).toBeInTheDocument();
  });
});
