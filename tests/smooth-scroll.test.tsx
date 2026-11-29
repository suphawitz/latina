import { render, cleanup } from "@testing-library/react";
import { SmoothScroll } from "@/components/scroll/SmoothScroll";
import { getLenis } from "@/lib/lenis";
import { afterEach, describe, expect, it } from "vitest";

afterEach(cleanup);

describe("SmoothScroll", () => {
  it("mounts without crashing and registers the lenis singleton", () => {
    render(<SmoothScroll />);
    expect(getLenis()).not.toBeNull();
  });

  it("unmount destroys the singleton", () => {
    const { unmount } = render(<SmoothScroll />);
    expect(getLenis()).not.toBeNull();
    unmount();
    expect(getLenis()).toBeNull();
  });

  it("reduced motion never creates the instance", () => {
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
    render(<SmoothScroll />);
    expect(getLenis()).toBeNull();
    // restore default mock
    window.matchMedia = ((q: string) =>
      ({
        matches: false,
        media: q,
        onchange: null,
        addEventListener: () => () => {},
        removeEventListener: () => {},
        addListener: () => {},
        removeListener: () => {},
        dispatchEvent: () => false,
      }) as unknown as MediaQueryList) as typeof window.matchMedia;
  });
});
