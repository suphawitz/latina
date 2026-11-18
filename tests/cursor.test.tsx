import { render, screen, cleanup, fireEvent, act } from "@testing-library/react";
import { CustomCursor } from "@/components/cursor/CustomCursor";
import { afterEach, describe, expect, it } from "vitest";

afterEach(cleanup);

// fine-pointer environment for cursor tests
function fineMock(q: string) {
  return {
    matches: q === "(hover: hover) and (pointer: fine)",
    media: q,
    onchange: null,
    addEventListener: () => () => {},
    removeEventListener: () => {},
    addListener: () => {},
    removeListener: () => {},
    dispatchEvent: () => false,
  } as unknown as MediaQueryList;
}
window.matchMedia = fineMock as typeof window.matchMedia;

function mouseMove(target: Element | typeof window, x = 100, y = 100) {
  act(() => {
    const ev = new MouseEvent("pointermove", {
      bubbles: true,
      clientX: x,
      clientY: y,
    }) as PointerEvent;
    Object.defineProperty(ev, "pointerType", { value: "mouse" });
    (target as EventTarget).dispatchEvent(ev);
  });
}

function touchMove(target: Element | typeof window, x = 100, y = 100) {
  act(() => {
    const ev = new MouseEvent("pointermove", {
      bubbles: true,
      clientX: x,
      clientY: y,
    }) as PointerEvent;
    Object.defineProperty(ev, "pointerType", { value: "touch" });
    (target as EventTarget).dispatchEvent(ev);
  });
}

function Harness({
  children,
  cursorProps,
}: {
  children?: React.ReactNode;
  cursorProps?: Record<string, unknown>;
}) {
  return (
    <div>
      <CustomCursor {...cursorProps} />
      {children}
    </div>
  );
}

const cursorRoot = () => document.querySelector('[data-testid="cursor-root"]') as HTMLElement;

describe("CustomCursor", () => {
  it("default mode: blend difference + ring + dot + injected cursor:none", () => {
    render(<Harness />);
    mouseMove(window);
    const root = cursorRoot();
    expect(root).toHaveAttribute("data-mode", "default");
    expect(root.style.mixBlendMode).toBe("difference");
    // injected global style
    const style = document.getElementById("latina-cursor-style");
    expect(style?.textContent).toContain("cursor: none");
    // text-entry surfaces keep the native cursor
    expect(style?.textContent).toContain(":not(input)");
  });

  it("label mode over [data-cursor]: accent circle + label text", () => {
    render(
      <Harness>
        <button data-cursor="View">card</button>
      </Harness>,
    );
    const btn = document.querySelector("button[data-cursor]")!;
    mouseMove(btn, 50, 50);
    const root = cursorRoot();
    expect(root).toHaveAttribute("data-mode", "label");
    expect(screen.getByTestId("cursor-label")).toHaveTextContent("View");
    expect(root.style.mixBlendMode).not.toBe("difference");
  });

  it("magnet mode over short button: targets element box +14", () => {
    render(
      <Harness>
        <button data-testid="short-btn">hi</button>
      </Harness>,
    );
    const btn = document.querySelector("[data-testid=short-btn]")!;
    mouseMove(btn, 30, 30);
    const root = cursorRoot();
    expect(root).toHaveAttribute("data-mode", "magnet");
  });

  it("label falls back to viewLabel on image links", () => {
    render(
      <Harness cursorProps={{ viewLabel: "Open" }}>
        <a href="/x">
          <img src="/images/a.jpg" alt="" />
        </a>
      </Harness>,
    );
    const a = document.querySelector("a")!;
    mouseMove(a, 10, 10);
    expect(cursorRoot()).toHaveAttribute("data-mode", "label");
    expect(screen.getByTestId("cursor-label")).toHaveTextContent("Open");
  });

  it("touch pointer never triggers modes", () => {
    render(
      <Harness>
        <button data-cursor="View">card</button>
      </Harness>,
    );
    const btn = document.querySelector("button[data-cursor]")!;
    touchMove(btn, 50, 50);
    expect(cursorRoot()).toHaveAttribute("data-mode", "default");
    expect(screen.queryByTestId("cursor-label")).toHaveTextContent("");
  });

  it("reduced motion renders nothing", () => {
    window.matchMedia = ((q: string) =>
      ({
        matches: q === "(prefers-reduced-motion: reduce)",
        media: q,
        onchange: null,
        addEventListener: () => () => {},
        removeEventListener: () => {},
        addListener: () => {},
        removeListener: () => {},
        dispatchEvent: () => false,
      }) as unknown as MediaQueryList) as typeof window.matchMedia;
    const { container } = render(<Harness />);
    expect(container.querySelector('[data-testid="cursor-root"]')).toBeNull();
    // restore fine-pointer mock
    window.matchMedia = fineMock as typeof window.matchMedia;
  });
});
