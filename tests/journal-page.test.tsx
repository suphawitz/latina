import { render, screen, cleanup } from "@testing-library/react";
import JournalPage from "@/app/journal/page";
import { afterEach, describe, expect, it } from "vitest";

afterEach(cleanup);

describe("/journal", () => {
  it("renders intro", () => {
    const { container } = render(<JournalPage />);
    expect(screen.getByText("(Journal) Notes from the studio")).toBeInTheDocument();
    expect(container.querySelector("h1")!.textContent).toBe(
      "Things we think about between projects.",
    );
  });

  it("renders featured card with Read article ↗", () => {
    render(<JournalPage />);
    const featured = document.querySelector('[data-testid="featured-card"]');
    expect(featured).not.toBeNull();
    expect(screen.getByText("Read article ↗")).toBeInTheDocument();
    expect(featured!.getAttribute("href")).toBe(
      "/journal/slow-websites-are-a-design-decision",
    );
  });

  it("renders 3 archive rows for remaining articles", () => {
    render(<JournalPage />);
    const rows = document.querySelectorAll('[data-testid="archive-row"]');
    expect(rows.length).toBe(3);
    expect(screen.getByText("Motion is a brand asset")).toBeInTheDocument();
    expect(screen.getByText("Apr 27, 2026")).toBeInTheDocument();
    const first = rows[0].closest("a")!;
    expect(first.getAttribute("href")).toBe("/journal/inside-the-studio-a-week-of-side-quests");
  });
});
