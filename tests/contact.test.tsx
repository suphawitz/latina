import { render, screen, cleanup, fireEvent, act } from "@testing-library/react";
import ContactPage from "@/app/contact/page";
import { afterEach, describe, expect, it, vi } from "vitest";

afterEach(cleanup);

describe("/contact", () => {
  it("renders intro + large scramble email", () => {
    render(<ContactPage />);
    expect(screen.getByText("(Contact) Say hello")).toBeInTheDocument();
    const emails = screen.getAllByLabelText("hello@latina-dev.studio");
    expect(emails.length).toBeGreaterThan(0);
  });

  it("renders form fields with budget select (4 options)", () => {
    render(<ContactPage />);
    expect(screen.getByLabelText(/Name/)).toBeInTheDocument();
    expect(screen.getByLabelText(/Email/)).toBeInTheDocument();
    expect(screen.getByLabelText(/Company/)).toBeInTheDocument();
    expect(screen.getByLabelText(/Project/)).toBeInTheDocument();
    const select = screen.getByLabelText(/Budget/) as HTMLSelectElement;
    expect(select.options.length).toBe(5); // placeholder + 4 ranges
    expect([...select.options].map((o) => o.text)).toContain("€10k – €25k");
    expect([...select.options].map((o) => o.text)).toContain("€100k +");
  });

  it("submit shows demo note, no network request", () => {
    render(<ContactPage />);
    const spy = vi.spyOn(window, "fetch");
    fireEvent.click(screen.getByRole("button", { name: /Send message/ }));
    expect(screen.getByTestId("form-note").textContent).toContain("Demo form");
    expect(spy).not.toHaveBeenCalled();
    spy.mockRestore();
  });

  it("renders info column: new business, studio, press & careers", () => {
    render(<ContactPage />);
    expect(screen.getByText("(New business)")).toBeInTheDocument();
    expect(screen.getByText(/Torstraße 109/)).toBeInTheDocument();
    expect(screen.getByText("press@latina-dev.studio")).toBeInTheDocument();
    expect(screen.getByText("jobs@latina-dev.studio")).toBeInTheDocument();
  });
});
