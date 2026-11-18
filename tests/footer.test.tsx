import { render, screen, cleanup, fireEvent, act } from "@testing-library/react";
import { SiteFooter } from "@/components/footer/SiteFooter";
import { ScrambleText, scrambleAt } from "@/components/scramble/ScrambleText";
import { afterEach, describe, expect, it } from "vitest";

afterEach(cleanup);

const GLYPHS = "#%&*+=/<>?ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

describe("scrambleAt", () => {
  const text = "hello@latina-dev.studio";

  it("at progress 0 everything (except spaces) is scrambled", () => {
    const out = scrambleAt(text, 0, GLYPHS);
    expect(out.length).toBe(text.length);
    const resolved = [...out].filter((c, i) => c === text[i]).length;
    expect(resolved).toBeLessThanOrEqual(1);
  });

  it("at progress 1 the full text is resolved", () => {
    expect(scrambleAt(text, 1, GLYPHS)).toBe(text);
  });

  it("resolves left-to-right progressively", () => {
    const out = scrambleAt(text, 0.5, GLYPHS);
    const half = Math.floor(0.5 * text.length);
    expect(out.slice(0, half)).toBe(text.slice(0, half));
    const tailScrambled = [...out.slice(half)].some((c, i) => c !== text.slice(half)[i]);
    expect(tailScrambled).toBe(true);
  });

  it("keeps spaces as spaces", () => {
    const out = scrambleAt("a b c", 0, GLYPHS);
    expect([...out].filter((c) => c === " ").length).toBe(2);
  });
});

describe("ScrambleText", () => {
  const TEXT = "hello@latina-dev.studio";

  it("renders with aria-label and a scrambled span (length preserved)", () => {
    render(<ScrambleText text={TEXT} data-testid="sc" />);
    const el = screen.getByTestId("sc");
    expect(el).toHaveAttribute("aria-label", TEXT);
    const span = el.querySelector('[data-testid="scramble-span"]')!;
    expect(span.textContent!.length).toBe(TEXT.length);
    expect(span.textContent).not.toBe(TEXT);
  });

  it("hover restarts the decode (span changes)", () => {
    render(<ScrambleText text={TEXT} data-testid="sc" />);
    const el = screen.getByTestId("sc");
    const before = el.querySelector('[data-testid="scramble-span"]')!.textContent;
    fireEvent.mouseEnter(el);
    const after = el.querySelector('[data-testid="scramble-span"]')!.textContent;
    expect(after!.length).toBe(TEXT.length);
    expect(after).not.toBe(before);
  });

  it("reduced motion renders the full text immediately", () => {
    render(<ScrambleText text={TEXT} data-testid="sc" reduced />);
    expect(screen.getByTestId("sc").textContent).toBe(TEXT);
  });

  it("renders a mailto link when link prop given", () => {
    render(<ScrambleText text={TEXT} link={`mailto:${TEXT}`} data-testid="sc" />);
    expect(screen.getByTestId("sc").tagName).toBe("A");
    expect(screen.getByTestId("sc")).toHaveAttribute("href", `mailto:${TEXT}`);
  });
});

describe("SiteFooter", () => {
  it("is an inverted panel (bg-text token classes)", () => {
    const { container } = render(<SiteFooter />);
    const footer = container.querySelector("footer")!;
    expect(footer.className).toContain("bg-text");
    expect(footer.className).toContain("text-bg");
  });

  it("has 5 sitemap links, 4 social links, mailto email", () => {
    render(<SiteFooter />);
    for (const href of ["/work", "/studio", "/services", "/journal", "/contact"]) {
      expect(document.querySelector(`a[href="${href}"]`)).not.toBeNull();
    }
    for (const label of ["Instagram", "LinkedIn", "Are.na", "Read.cv"]) {
      expect(screen.getByText(label)).toBeInTheDocument();
    }
    expect(
      document.querySelector('a[href^="mailto:hello@latina-dev.studio"]'),
    ).not.toBeNull();
  });

  it("renders giant wordmark as stretched SVG text", () => {
    render(<SiteFooter />);
    const svg = document.querySelector("footer svg")!;
    expect(svg).toHaveAttribute("viewBox");
    expect(svg.querySelector("text")?.textContent).toBe("LATINA DEV");
  });

  it("bottom bar: © + credit + location", () => {
    render(<SiteFooter />);
    expect(screen.getByText(/© 2026 LATINA DEV/i)).toBeInTheDocument();
    expect(screen.getByText(/Based on the Internet Dept template/i)).toBeInTheDocument();
    expect(screen.getByText("Berlin — Worldwide")).toBeInTheDocument();
  });

  it("newsletter has blurb + Subscribe button (UI only)", () => {
    render(<SiteFooter />);
    expect(screen.getByText(/One email a month/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /subscribe/i })).toBeInTheDocument();
  });
});
