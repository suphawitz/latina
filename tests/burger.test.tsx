import { render, screen, fireEvent, waitFor, cleanup } from "@testing-library/react";
import { useState } from "react";
import { BurgerOverlay } from "@/components/header/BurgerOverlay";

afterEach(cleanup);

function Harness({ initialOpen = true }: { initialOpen?: boolean }) {
  const [open, setOpen] = useState(initialOpen);
  return (
    <div>
      <button onClick={() => setOpen(true)}>open</button>
      <BurgerOverlay open={open} onClose={() => setOpen(false)} />
    </div>
  );
}

describe("BurgerOverlay", () => {
  it("renders portal with 5 links + (0n) indices when open", () => {
    render(<Harness />);
    for (const label of ["Work", "Studio", "Services", "Journal", "Contact"]) {
      expect(screen.getAllByText(label).length).toBeGreaterThan(0);
    }
    expect(screen.getAllByText("(01)").length).toBeGreaterThan(0);
    expect(
      screen.getAllByText("Work")[0].closest("a"),
    ).toHaveAttribute("href", "/work");
  });

  it("close animates then unmounts", async () => {
    render(<Harness />);
    const closeBtn = screen.getByRole("button", { name: "Close menu" });
    fireEvent.click(closeBtn);
    await waitFor(
      () => {
        expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
      },
      { timeout: 1500 },
    );
  });

  it("Escape closes and unmounts", async () => {
    render(<Harness />);
    fireEvent.keyDown(window, { key: "Escape" });
    await waitFor(
      () => {
        expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
      },
      { timeout: 1500 },
    );
  });

  it("link click closes and unmounts", async () => {
    render(<Harness />);
    const link = screen.getAllByText("Studio")[0].closest("a")!;
    fireEvent.click(link);
    await waitFor(
      () => {
        expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
      },
      { timeout: 1500 },
    );
  });

  it("locks body scroll while open, restores on close", async () => {
    render(<Harness />);
    expect(document.body.style.overflow).toBe("hidden");
    fireEvent.click(screen.getByRole("button", { name: "Close menu" }));
    await waitFor(() => {
      expect(document.body.style.overflow).toBe("");
    });
  });
});
