import "@testing-library/jest-dom/vitest";

// jsdom lacks matchMedia; every animated component gates on it.
Object.defineProperty(window, "matchMedia", {
  writable: true,
  value: (query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addEventListener: () => () => {},
    removeEventListener: () => {},
    addListener: () => {},
    removeListener: () => {},
    dispatchEvent: () => false,
  }),
});

// jsdom lacks document.fonts; next/font and text measurement code touches it.
Object.defineProperty(document, "fonts", {
  writable: true,
  value: {
    load: async () => [],
    check: () => true,
    ready: Promise.resolve(),
    addEventListener: () => () => {},
  },
});

// gsap's _getMatrix reparents any element whose offsetParent is null to
// <html> "to measure it" and reinserts it — jsdom always reports null, and
// the round-trip shuffles sibling text nodes. Make jsdom look laid-out so
// gsap never reparents (browsers never hit this branch).
Object.defineProperty(HTMLElement.prototype, "offsetParent", {
  get() {
    return document.body;
  },
  configurable: true,
});
