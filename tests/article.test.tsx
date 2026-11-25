import { render, screen, cleanup } from "@testing-library/react";
import ArticlePage, { generateStaticParams } from "@/app/journal/[slug]/page";
import { afterEach, describe, expect, it } from "vitest";

afterEach(cleanup);

const renderArticle = async (slug: string) =>
  render(await ArticlePage({ params: Promise.resolve({ slug }) }));

describe("/journal/[slug]", () => {
  it("generates params for 4 articles", () => {
    expect(generateStaticParams().map((p) => p.slug)).toHaveLength(4);
  });

  it("renders article hero: back link, meta row, title, excerpt", async () => {
    const { container } = await renderArticle("slow-websites-are-a-design-decision");
    expect(screen.getByText("← Journal")).toBeInTheDocument();
    expect(screen.getByText("Essay")).toBeInTheDocument();
    expect(screen.getByText("Sep 18, 2026")).toBeInTheDocument();
    expect(screen.getByText("6 min")).toBeInTheDocument();
    expect(container.querySelector("h1")!.textContent).toBe(
      "Slow websites are a design decision",
    );
    expect(screen.getByText(/Speed isn’t a dev ticket/)).toBeInTheDocument();
  });

  it("renders cover + body sections", async () => {
    await renderArticle("slow-websites-are-a-design-decision");
    expect(document.querySelector('[data-testid="article-cover"]')).not.toBeNull();
    expect(screen.getAllByText("Every millisecond is a mood").length).toBeGreaterThan(0);
    expect(screen.getByText(/Nobody remembers a site/)).toBeInTheDocument();
  });

  it("renders author + all-articles link + next article", async () => {
    await renderArticle("slow-websites-are-a-design-decision");
    expect(screen.getByText("Written by the LATINA DEV team")).toBeInTheDocument();
    expect(screen.getByText("All articles ↗")).toBeInTheDocument();
    const next = screen.getByText("Inside the studio: a week of side quests").closest("a")!;
    expect(next.getAttribute("href")).toBe("/journal/inside-the-studio-a-week-of-side-quests");
  });

  it("throws notFound for unknown slug", async () => {
    await expect(
      ArticlePage({ params: Promise.resolve({ slug: "nope" }) }),
    ).rejects.toThrow();
  });
});
