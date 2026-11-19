import { render, screen, cleanup } from "@testing-library/react";
import { SectionHead } from "@/components/sections/SectionHead";
import { Manifesto } from "@/components/sections/Manifesto";
import { Button } from "@/components/ui/Button";
import { afterEach, describe, expect, it } from "vitest";

afterEach(cleanup);

describe("Button", () => {
  it("renders 56px bordered link with hover-invert classes", () => {
    render(<Button href="/studio" label="About the studio" />);
    const a = screen.getByRole("link", { name: "About the studio" });
    expect(a).toHaveAttribute("href", "/studio");
    expect(a.className).toContain("h-14"); // 56px
    expect(a.className).toContain("border");
    expect(a.className).toContain("hover:bg-text");
  });
});

describe("SectionHead", () => {
  it("renders label + optional right note with bottom border", () => {
    render(<SectionHead label="(00) Manifesto" right="Est. 2014 — Berlin" />);
    expect(screen.getByText("(00) Manifesto")).toBeInTheDocument();
    expect(screen.getByText("Est. 2014 — Berlin")).toBeInTheDocument();
    const head = document.querySelector('[data-testid="section-head"]')!;
    expect(head.className).toContain("border-b");
  });

  it("renders without right note", () => {
    render(<SectionHead label="(03) In numbers" />);
    expect(screen.getByText("(03) In numbers")).toBeInTheDocument();
    expect(document.querySelector('[data-testid="section-head"]')).not.toBeNull();
  });
});

describe("Manifesto", () => {
  it("renders full copy with muted continuation + two buttons", () => {
    const { container } = render(<Manifesto />);
    const h2 = container.querySelector("h2")!;
    expect(h2.textContent).toContain(
      "We’re a small, stubborn studio for brands that would rather be remembered than liked.",
    );
    const muted = document.querySelector('[data-testid="manifesto-muted"]');
    expect(muted?.textContent).toContain(
      "Identities, websites and motion for the weird, wonderful internet.",
    );
    expect(
      screen.getByRole("link", { name: "About the studio" }),
    ).toHaveAttribute("href", "/studio");
    expect(
      screen.getByRole("link", { name: "Our services" }),
    ).toHaveAttribute("href", "/services");
  });
});
