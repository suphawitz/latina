import { render, screen, cleanup, fireEvent, act } from "@testing-library/react";
import { JournalCard, type JournalArticleMeta } from "@/components/journal/JournalCard";
import { CallToAction } from "@/components/sections/CallToAction";
import { afterEach, describe, expect, it } from "vitest";

afterEach(cleanup);

const ARTICLE: JournalArticleMeta = {
  slug: "slow-websites-are-a-design-decision",
  category: "Essay",
  date: "Sep 18, 2026",
  title: "Slow websites are a design decision",
  cover: "/images/journal-slow-websites.jpg",
};

describe("JournalCard", () => {
  it("renders cover, accent category, date, title, link", () => {
    render(<JournalCard article={ARTICLE} />);
    const link = screen.getByRole("link");
    expect(link).toHaveAttribute("href", "/journal/slow-websites-are-a-design-decision");
    const cat = document.querySelector('[data-testid="journal-category"]')!;
    expect(cat.className).toContain("text-accent");
    expect(cat.textContent).toBe("Essay");
    expect(screen.getByText("Sep 18, 2026")).toBeInTheDocument();
    expect(screen.getByText("Slow websites are a design decision")).toBeInTheDocument();
  });

  it("cover scales 1.06 on hover via group-hover transition", () => {
    render(<JournalCard article={ARTICLE} />);
    const cover = document.querySelector('[data-testid="journal-cover"]')!;
    expect(cover.className).toContain("group-hover:scale-[1.06]");
    expect(cover.className).toContain("duration-300");
  });
});

describe("CallToAction", () => {
  it("renders label, char-reveal heading, project button + scramble email", () => {
    render(<CallToAction />);
    expect(screen.getByText("(06) Next")).toBeInTheDocument();
    const h1 = document.querySelector("h1")!;
    expect(h1.textContent).toBe("Let’s make the internet weirder.");
    expect(
      screen.getByRole("link", { name: /Start a project/ }),
    ).toHaveAttribute("href", "/contact");
    expect(screen.getAllByLabelText("hello@latina-dev.studio").length).toBeGreaterThan(0);
  });
});
