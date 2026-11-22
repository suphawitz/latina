import { render, screen, cleanup } from "@testing-library/react";
import WorkPage from "@/app/work/page";
import { afterEach, describe, expect, it } from "vitest";

afterEach(cleanup);

describe("/work", () => {
  it("renders intro: label, h1, filter line, description", () => {
    const { container } = render(<WorkPage />);
    expect(screen.getByText("(Index) Work — 2019 → 2026")).toBeInTheDocument();
    expect(container.querySelector("h1")!.textContent).toBe(
      "Selected work for brave clients.",
    );
    expect(
      screen.getByText("Identity · Websites · Motion · Campaigns · Products"),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Every project starts with a question/),
    ).toBeInTheDocument();
  });

  it("renders all 6 project cards with title + blurb + category + year", () => {
    render(<WorkPage />);
    expect(screen.getByText("Soft Machines")).toBeInTheDocument();
    expect(screen.getByText("Nº 7 Objects")).toBeInTheDocument();
    expect(screen.getByText("Copper Lab")).toBeInTheDocument();
    expect(
      screen.getByText(/A tender identity for a robotics lab/),
    ).toBeInTheDocument();
    const links = screen.getAllByRole("link", { name: /Soft Machines/ });
    expect(links[0].getAttribute("href")).toBe("/work/soft-machines");
    expect(screen.getAllByText("2026").length).toBeGreaterThan(0);
    expect(screen.getAllByTestId("project-card").length).toBe(6);
  });

  it("renders CTA block", () => {
    render(<WorkPage />);
    expect(screen.getByText("Your project? Your idea could be the seventh.")).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /Start a project/ }),
    ).toHaveAttribute("href", "/contact");
  });
});
