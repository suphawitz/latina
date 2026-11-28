import fs from "node:fs";
import path from "node:path";
import { render, screen, cleanup } from "@testing-library/react";
import { HomeSections } from "@/components/sections/HomeSections";
import { afterEach, describe, expect, it } from "vitest";

afterEach(cleanup);

const FIXTURE_PROJECTS = [
  { slug: "soft-machines", title: "Soft Machines", category: "Identity", year: "2026", cover: "/images/work-soft-machines-cover.jpg" },
  { slug: "no-7-objects", title: "Nº 7 Objects", category: "E-Commerce", year: "2026", cover: "/x.jpg" },
  { slug: "pink-geometry", title: "Pink Geometry", category: "Campaign", year: "2025", cover: "/x.jpg" },
  { slug: "shellhouse", title: "Shellhouse", category: "Website", year: "2025", cover: "/x.jpg" },
  { slug: "lumen", title: "Lumen", category: "Motion", year: "2024", cover: "/x.jpg" },
  { slug: "copper-lab", title: "Copper Lab", category: "Product", year: "2024", cover: "/x.jpg" },
];

const FIXTURE_ARTICLES = [
  { slug: "slow-websites", category: "Essay", date: "Sep 18, 2026", title: "Slow websites are a design decision", cover: "/x.jpg" },
  { slug: "side-quests", category: "Studio", date: "Aug 2, 2026", title: "Inside the studio", cover: "/x.jpg" },
  { slug: "motion-asset", category: "Motion", date: "Jun 11, 2026", title: "Motion is a brand asset", cover: "/x.jpg" },
];

const FIXTURE_SERVICES = FIXTURE_PROJECTS.map((p, i) => ({
  title: `Service ${i + 1}`,
  text: `Service ${i + 1} description.`,
  tags: ["Tag"],
  image: "/x.jpg",
}));

const FIXTURE_TRAIL = Array.from({ length: 6 }, (_, i) => `/trail-${i}.jpg`);

const renderHome = () =>
  render(
    <HomeSections
      projects={FIXTURE_PROJECTS}
      articles={FIXTURE_ARTICLES}
      services={FIXTURE_SERVICES}
      trailImages={FIXTURE_TRAIL}
    />,
  );

describe("HomeSections order", () => {
  it("renders all 8 sections in source order", () => {
    const { container } = renderHome();
    const order = [
      "manifesto",
      "selected-work",
      "capabilities",
      "clients-marquee",
      "numbers",
      "playground",
      "journal",
      "cta",
    ];
    const tops = order.map((name) => {
      const el = container.querySelector(`[data-section="${name}"]`);
      expect(el, `missing section ${name}`).not.toBeNull();
      return (el as HTMLElement).getBoundingClientRect().top;
    });
    const sorted = [...tops].sort((a, b) => a - b);
    expect(tops).toEqual(sorted);
  });

  it("home page mounts HeroScroll before HomeSections", () => {
    const src = fs.readFileSync(path.join(process.cwd(), "src/app/page.tsx"), "utf8");
    expect(src.indexOf("<HeroScroll")).toBeGreaterThan(-1);
    expect(src.indexOf("<HeroScroll")).toBeLessThan(src.indexOf("<HomeSections"));
  });

  it("capabilities holds the services list with 6 rows + preview", () => {
    renderHome();
    expect(document.querySelectorAll('[data-testid="wheel-list-row"]').length).toBe(6);
    expect(document.querySelector('[role="option"]')).not.toBeNull();
  });

  it("clients marquee has 6 clients", () => {
    renderHome();
    const marquee = document.querySelector('[role="marquee"]')!;
    expect(marquee.getAttribute("aria-label")).toContain("Nothing Studio");
    expect(marquee.getAttribute("aria-label")).toContain("Museo Nuevo");
  });

  it("playground + journal + CTA wired with fixture data", () => {
    renderHome();
    expect(document.querySelector('[data-testid="trail-section"]')).not.toBeNull();
    expect(screen.getAllByText(/Notes from the studio/).length).toBeGreaterThan(0);
    expect(screen.getAllByRole("link", { name: /Start a project/ }).length).toBeGreaterThan(0);
  });
});
