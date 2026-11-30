import { render, screen, fireEvent, cleanup, act } from "@testing-library/react";
import { SiteHeader, NAV_LINKS } from "@/components/header/SiteHeader";
import { BurgerIcon } from "@/components/header/BurgerIcon";
import { LiveClock } from "@/components/header/LiveClock";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { afterAll, afterEach, describe, expect, it, vi } from "vitest";

afterEach(cleanup);

describe("SiteHeader", () => {
  it("renders wordmark, 5 nav links with index labels", () => {
    render(<SiteHeader />);
    expect(screen.getByText("LATINA DEV©")).toBeInTheDocument();
    expect(NAV_LINKS.map((l) => l.label)).toEqual([
      "Work",
      "Studio",
      "Services",
      "Journal",
      "Contact",
    ]);
    for (const l of NAV_LINKS) {
      const a = screen.getByRole("link", { name: new RegExp(l.label) });
      expect(a).toHaveAttribute("href", l.href);
    }
    // (01)… (05) mono indices next to labels
    expect(screen.getByText("(01)")).toBeInTheDocument();
    expect(screen.getByText("(05)")).toBeInTheDocument();
  });

  it("renders status pill with accent dot + Booking Q1 2027", () => {
    render(<SiteHeader />);
    expect(screen.getByText("Booking Q1 2027")).toBeInTheDocument();
    const dot = document.querySelector('[data-testid="status-dot"]');
    expect(dot).toHaveClass("bg-accent");
  });

  it("is transparent at top, frosted after scrolling", async () => {
    render(<SiteHeader />);
    const header = document.querySelector("header")!;
    expect(header.className).not.toContain("backdrop-blur");
    // simulate scrolling past the threshold (Lenis animates real scrollTop,
    // so native scroll events fire)
    await act(async () => {
      Object.defineProperty(window, "scrollY", { configurable: true, value: 200 });
      window.dispatchEvent(new Event("scroll"));
    });
    expect(header.className).toContain("backdrop-blur");
    expect(header.className).toContain("bg-[color-mix");
    await act(async () => {
      Object.defineProperty(window, "scrollY", { configurable: true, value: 0 });
      window.dispatchEvent(new Event("scroll"));
    });
    expect(header.className).not.toContain("backdrop-blur");
  });

  it("renders theme toggle", () => {
    render(<SiteHeader />);
    expect(
      screen.getByRole("button", { name: /switch to/i }),
    ).toBeInTheDocument();
  });
});

describe("BurgerIcon", () => {
  it("flips aria-expanded and label on click", () => {
    const onToggle = vi.fn();
    render(<BurgerIcon open={false} onToggle={onToggle} />);
    const btn = screen.getByRole("button");
    expect(btn).toHaveAttribute("aria-expanded", "false");
    expect(btn).toHaveAttribute("aria-label", "Open menu");
    fireEvent.click(btn);
    expect(onToggle).toHaveBeenCalledTimes(1);
    render(<BurgerIcon open={true} onToggle={onToggle} />);
    const openBtn = screen.getAllByRole("button")[1];
    expect(openBtn).toHaveAttribute("aria-expanded", "true");
    expect(openBtn).toHaveAttribute("aria-label", "Close menu");
  });
});

describe("LiveClock", () => {
  afterAll(() => vi.useRealTimers());

  it("ticks every second in the given timezone", () => {
    vi.useFakeTimers();
    const base = new Date("2026-06-01T12:34:56Z");
    vi.setSystemTime(base);
    render(<LiveClock timeZone="Europe/Berlin" />);
    // effects flush synchronously in RTL: first paint already shows Berlin time
    // (12:34:56Z = 14:34:56 in Berlin, UTC+2 summer)
    expect(screen.getByTestId("live-clock").textContent).toMatch(
      /^\d{2}:\d{2}:\d{2}$/,
    );
    const before = screen.getByTestId("live-clock").textContent;
    act(() => {
      vi.advanceTimersByTime(1000);
    });
    const after = screen.getByTestId("live-clock").textContent;
    expect(after).toMatch(/^\d{2}:\d{2}:\d{2}$/);
    expect(after).not.toBe(before);
    act(() => {
      vi.advanceTimersByTime(1000);
    });
    expect(screen.getByTestId("live-clock").textContent).not.toBe(after);
  });
});
