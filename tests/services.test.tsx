import { render, screen, cleanup, fireEvent, act } from "@testing-library/react";
import ServicesPage from "@/app/services/page";
import { Accordion } from "@/components/accordion/Accordion";
import { StickyStack } from "@/components/sections/StickyStack";
import { afterEach, describe, expect, it } from "vitest";

afterEach(cleanup);

describe("Accordion", () => {
  const ROWS = [
    { title: "Brand Identity", body: "Positioning, naming, logo.", meta: "Strategy · Naming" },
    { title: "Websites", body: "Editorial marketing sites.", meta: "UX · Dev" },
  ];

  it("first row open by default; click toggles rows with animated body", () => {
    render(<Accordion rows={ROWS} defaultOpen={0} />);
    const rows = document.querySelectorAll('[data-testid="accordion-row"]');
    expect(rows[0].getAttribute("data-open")).toBe("true");
    expect(rows[1].getAttribute("data-open")).toBe("false");
    // open body expands via animated grid rows (1fr), closed collapses (0fr)
    const openBody = rows[0].querySelector('[data-testid="accordion-body"]')!;
    expect(openBody.className).toContain("grid-rows-[1fr]");
    const closedBody = rows[1].querySelector('[data-testid="accordion-body"]')!;
    expect(closedBody.className).toContain("grid-rows-[0fr]");
    act(() => {
      fireEvent.click(rows[1].querySelector("button")!);
    });
    expect(rows[1].getAttribute("data-open")).toBe("true");
    expect(rows[0].getAttribute("data-open")).toBe("false");
    expect(
      rows[1].querySelector('[data-testid="accordion-body"]')!.className,
    ).toContain("grid-rows-[1fr]");
  });

  it("plus icon rotates when open", () => {
    render(<Accordion rows={ROWS} defaultOpen={0} />);
    const icon = document.querySelector('[data-testid="accordion-icon"]')!;
    expect(icon.style.transform).toContain("45");
  });
});

describe("StickyStack", () => {
  const STEPS = [
    { step: "01", when: "Week 1", title: "Listen", body: "Workshops." },
    { step: "02", when: "Weeks 2–4", title: "Shape", body: "Concepts." },
    { step: "03", when: "Weeks 4–10", title: "Build", body: "Design." },
    { step: "04", when: "Week 10+", title: "Launch & Care", body: "Ship." },
  ];

  it("renders 4 sticky step cards with alternating backgrounds", () => {
    render(<StickyStack steps={STEPS} />);
    const cards = document.querySelectorAll('[data-testid="stack-card"]');
    expect(cards.length).toBe(4);
    const styles = [...cards].map((c) => (c as HTMLElement).className);
    expect(styles[0]).toContain("bg-surface");
    expect(styles[1]).toContain("bg-text");
    expect(styles[2]).toContain("bg-surface");
    // sticky tops staggered
    const tops = [...cards].map((c) => (c as HTMLElement).style.top);
    expect(new Set(tops).size).toBe(4);
  });
});

describe("/services", () => {
  it("renders intro + wheel + accordion detail + process + engagement + FAQ + CTA", () => {
    const { container } = render(<ServicesPage />);
    expect(screen.getByText("(Services) What we do")).toBeInTheDocument();
    expect(container.querySelector("h1")!.textContent).toBe(
      "Six disciplines. One stubborn studio.",
    );
    // services list (flat rows, hover-select)
    expect(document.querySelectorAll('[data-testid="wheel-list-row"]').length).toBe(6);
    // accordion detail: 6 rows in the FIRST accordion (FAQ adds 4 more)
    const detailAccordion = document.querySelector('[data-testid="accordion-row"]')!.parentElement!;
    const rows = detailAccordion.querySelectorAll('[data-testid="accordion-row"]');
    expect(rows.length).toBe(6);
    expect(rows[0].getAttribute("data-open")).toBe("true");
    // process
    expect(screen.getByText("(02) Process")).toBeInTheDocument();
    expect(screen.getByText("Four steps, no surprises")).toBeInTheDocument();
    // engagement
    expect(screen.getByText("From €12k")).toBeInTheDocument();
    expect(screen.getByText("From €45k")).toBeInTheDocument();
    expect(screen.getByText("Monthly retainer")).toBeInTheDocument();
    // FAQ
    expect(screen.getByText("(04) FAQ")).toBeInTheDocument();
    // CTA
    expect(screen.getAllByRole("link", { name: /Book an intro call/ }).length).toBeGreaterThan(0);
  });
});
