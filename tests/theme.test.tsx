import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { useTheme, THEME_EVENT, applyTheme, readStoredTheme } from "@/lib/theme";
import { useMediaQuery, useReducedMotion } from "@/lib/hooks/useMediaQuery";
import fs from "node:fs";
import path from "node:path";

afterEach(cleanup);

const html = () => document.documentElement;

beforeEach(() => {
  localStorage.clear();
  html().removeAttribute("data-idept-theme");
});

// configurable matchMedia for system-pref tests
function mockMatchMedia(matches: Record<string, boolean>) {
  window.matchMedia = (query: string) =>
    ({
      matches: matches[query] ?? false,
      media: query,
      onchange: null,
      addEventListener: () => () => {},
      removeEventListener: () => {},
      addListener: () => {},
      removeListener: () => {},
      dispatchEvent: () => false,
    }) as MediaQueryList;
}

function HookProbe({ q }: { q: string }) {
  const v = useMediaQuery(q);
  const r = useReducedMotion();
  return (
    <div>
      <span data-testid="media">{String(v)}</span>
      <span data-testid="reduced">{String(r)}</span>
    </div>
  );
}

describe("ThemeToggle", () => {
  it("toggles data-idept-theme, persists and dispatches event", () => {
    mockMatchMedia({});
    render(<ThemeToggle />);
    const btn = screen.getByRole("button");
    expect(html().getAttribute("data-idept-theme")).toBe("light");
    fireEvent.click(btn);
    expect(html().getAttribute("data-idept-theme")).toBe("dark");
    expect(localStorage.getItem("latina-dev:theme")).toBe("dark");
    fireEvent.click(btn);
    expect(html().getAttribute("data-idept-theme")).toBe("light");
    expect(localStorage.getItem("latina-dev:theme")).toBe("light");
  });

  it("dispatches THEME_EVENT custom event on toggle", () => {
    mockMatchMedia({});
    const seen: string[] = [];
    window.addEventListener(THEME_EVENT, (e) => {
      seen.push((e as CustomEvent<string>).detail);
    });
    render(<ThemeToggle />);
    fireEvent.click(screen.getByRole("button"));
    expect(seen).toEqual(["dark"]);
  });

  it("follows system preference when nothing stored", () => {
    mockMatchMedia({ "(prefers-color-scheme: dark)": true });
    render(<ThemeToggle />);
    expect(html().getAttribute("data-idept-theme")).toBe("dark");
  });
});

describe("theme lib", () => {
  it("applyTheme sets attribute + colorScheme", () => {
    applyTheme("dark");
    expect(html().getAttribute("data-idept-theme")).toBe("dark");
    expect(html().style.colorScheme).toBe("dark");
    applyTheme("light");
    expect(html().getAttribute("data-idept-theme")).toBe("light");
  });

  it("readStoredTheme returns stored value only", () => {
    expect(readStoredTheme()).toBeNull();
    localStorage.setItem("latina-dev:theme", "dark");
    expect(readStoredTheme()).toBe("dark");
  });

  it("useTheme hook toggles with button", () => {
    mockMatchMedia({});
    function Probe() {
      const { theme, toggle } = useTheme();
      return (
        <button onClick={toggle}>
          {theme}
        </button>
      );
    }
    render(<Probe />);
    const btn = screen.getByRole("button");
    expect(btn).toHaveTextContent("light");
    fireEvent.click(btn);
    expect(btn).toHaveTextContent("dark");
  });
});

describe("hooks", () => {
  it("useMediaQuery/useReducedMotion react to matchMedia", () => {
    mockMatchMedia({
      "(prefers-reduced-motion: reduce)": true,
      "(hover: hover) and (pointer: fine)": true,
    });
    render(<HookProbe q="(hover: hover) and (pointer: fine)" />);
    expect(screen.getByTestId("reduced")).toHaveTextContent("true");
    expect(screen.getByTestId("media")).toHaveTextContent("true");
  });
});

describe("layout bootstrap", () => {
  it("layout.tsx inlines a data-idept-theme bootstrap before hydration", () => {
    const src = fs.readFileSync(
      path.join(process.cwd(), "src/app/layout.tsx"),
      "utf8",
    );
    expect(src).toContain("data-idept-theme");
    expect(src).toContain("localStorage");
    expect(src).toContain("prefers-color-scheme");
  });
});
