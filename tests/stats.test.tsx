import { render, screen, cleanup } from "@testing-library/react";
import { StatsGrid } from "@/components/stats/StatsGrid";
import { afterEach, describe, expect, it } from "vitest";

afterEach(cleanup);

const STATS = [
  { value: "12", label: "Years online" },
  { value: "140+", label: "Projects shipped" },
  { value: "31", label: "Awards & mentions" },
  { value: "9", label: "People, one studio dog" },
];

describe("StatsGrid", () => {
  it("renders 4 stat cards with values + labels + (0n) index", () => {
    render(<StatsGrid stats={STATS} />);
    const cards = document.querySelectorAll('[data-testid="stat-card"]');
    expect(cards.length).toBe(4);
    expect(screen.getByText("140+")).toBeInTheDocument();
    expect(screen.getByText("Projects shipped")).toBeInTheDocument();
    expect(screen.getByText("(01)")).toBeInTheDocument();
    expect(screen.getByText("(04)")).toBeInTheDocument();
  });

  it("cards start hidden (opacity 0, y30) for the stagger reveal", () => {
    render(<StatsGrid stats={STATS} />);
    const cards = document.querySelectorAll('[data-testid="stat-card"]');
    const style = (cards[0] as HTMLElement).style;
    expect(style.opacity).toBe("0");
    expect(style.transform).toContain("30px");
  });

  it("4-col grid on desktop, 2-col on tablet/phone", () => {
    render(<StatsGrid stats={STATS} />);
    const grid = document.querySelector('[data-testid="stats-grid"]')!;
    expect(grid.className).toContain("desktop:grid-cols-4");
    expect(grid.className).toContain("tablet:grid-cols-2");
    expect(grid.className).toContain("grid-cols-2");
  });
});
