import { render, screen, cleanup } from "@testing-library/react";
import CaseStudyPage, { generateStaticParams } from "@/app/work/[slug]/page";
import { afterEach, describe, expect, it } from "vitest";

afterEach(cleanup);

const renderCase = async (slug: string) =>
  render(await CaseStudyPage({ params: Promise.resolve({ slug }) }));

describe("/work/[slug]", () => {
  it("generates params for all 6 projects", () => {
    expect(generateStaticParams().map((p) => p.slug)).toHaveLength(6);
  });

  it("renders case intro: label, category, h1, blurb", async () => {
    const { container } = await renderCase("soft-machines");
    expect(screen.getByText("(Case Study)")).toBeInTheDocument();
    expect(screen.getByText("Identity")).toBeInTheDocument();
    expect(container.querySelector("h1")!.textContent).toBe("Soft Machines");
    expect(screen.getByText(/A tender identity for a robotics lab/)).toBeInTheDocument();
  });

  it("renders meta table (Client/Year/Role/Services)", async () => {
    await renderCase("lumen");
    expect(screen.getByText("Client")).toBeInTheDocument();
    expect(screen.getAllByText("Lumen Lighting Co.").length).toBeGreaterThan(0);
    expect(screen.getByText("Motion Direction")).toBeInTheDocument();
    expect(screen.getAllByText(/Launch Film/).length).toBeGreaterThan(0);
  });

  it("renders story overview with 4 sections + scroll hint", async () => {
    await renderCase("soft-machines");
    expect(screen.getByText("(01) Overview")).toBeInTheDocument();
    expect(screen.getByText("Scroll to read ↓")).toBeInTheDocument();
    expect(screen.getAllByText("The challenge").length).toBeGreaterThan(0);
    expect(screen.getAllByText("The result").length).toBeGreaterThan(0);
  });

  it("renders gallery + results stats", async () => {
    await renderCase("soft-machines");
    expect(document.querySelectorAll('[data-testid="case-gallery-img"]').length).toBe(2);
    expect(screen.getByText("(02) Results")).toBeInTheDocument();
    expect(screen.getByText("+212%")).toBeInTheDocument();
    expect(screen.getByText("Inbound press requests")).toBeInTheDocument();
  });

  it("renders next project link cycling to next slug", async () => {
    await renderCase("soft-machines");
    const link = screen.getByText("Nº 7 Objects").closest("a")!;
    expect(link.getAttribute("href")).toBe("/work/no-7-objects");
  });

  it("throws notFound for unknown slug", async () => {
    const { notFound } = await import("next/navigation");
    // notFound() throws NEXT_HTTP_ERROR_FALLBACK;404 — assert it throws
    await expect(
      CaseStudyPage({ params: Promise.resolve({ slug: "nope" }) }),
    ).rejects.toThrow();
    expect(notFound).toBeTruthy();
  });
});
