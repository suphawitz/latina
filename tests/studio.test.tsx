import { render, screen, cleanup } from "@testing-library/react";
import StudioPage from "@/app/studio/page";
import { afterEach, describe, expect, it } from "vitest";

afterEach(cleanup);

describe("/studio", () => {
  it("renders intro with h1 + Est. 2014 + studio image", () => {
    const { container } = render(<StudioPage />);
    expect(screen.getByText("(Studio) About us")).toBeInTheDocument();
    expect(container.querySelector("h1")!.textContent).toBe(
      "Nine people, one studio dog, zero beige.",
    );
    expect(screen.getByText(/Est. 2014/)).toBeInTheDocument();
    const img = document.querySelector('[data-testid="studio-image"] img');
    expect(decodeURIComponent(img?.getAttribute("src") ?? "")).toContain(
      "/images/studio-workspace.jpg",
    );
  });

  it("renders 4 values numbered", () => {
    render(<StudioPage />);
    expect(screen.getAllByText("(01) Values").length).toBeGreaterThan(0);
    expect(screen.getByText("Ideas over decoration")).toBeInTheDocument();
    expect(screen.getByText("Leave it better")).toBeInTheDocument();
  });

  it("renders 4 lanyard badges with marquee strips", () => {
    render(<StudioPage />);
    const lanyards = document.querySelectorAll('[data-testid="lanyard"]');
    expect(lanyards.length).toBe(4);
    expect(screen.getByText("Mika Lindqvist")).toBeInTheDocument();
    expect(screen.getByText("Creative Director")).toBeInTheDocument();
    expect(screen.getByText("LD-0001")).toBeInTheDocument();
    expect(
      screen.getAllByText(/If found, please return to the internet/).length,
    ).toBe(4);
    // marquee strip content
    const strips = document.querySelectorAll('[data-testid="lanyard-strip"]');
    expect(strips.length).toBe(4);
    expect(strips[0].textContent).toContain("LATINA DEV ✳");
  });
});
