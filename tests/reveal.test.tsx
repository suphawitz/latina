import { render, screen, cleanup } from "@testing-library/react";
import { splitWords, splitChars } from "@/lib/split";
import { WordReveal, CharReveal } from "@/components/text/reveals";

afterEach(cleanup);

function makeEl(text: string) {
  const el = document.createElement("p");
  el.textContent = text;
  return el;
}

describe("splitWords", () => {
  it("preserves text, nbsp joins words, wraps each word in nowrap spans", () => {
    const el = makeEl("Stay\u00A0weird always");
    const spans = splitWords(el);
    expect(spans.length).toBe(2);
    expect(el.textContent).toBe("Stay\u00A0weird always");
    expect(spans[0].textContent).toBe("Stay\u00A0weird");
    expect(spans[0].style.whiteSpace).toBe("nowrap");
    expect(spans[1].textContent).toBe("always");
  });

  it("splits inside nested elements but keeps their styles", () => {
    const el = document.createElement("p");
    el.innerHTML = 'Big <span class="muted">and muted</span>';
    const spans = splitWords(el);
    expect(el.textContent).toBe("Big and muted");
    const mutedWord = spans.find((s) => s.textContent === "muted");
    expect(mutedWord?.closest("span.muted")).not.toBeNull();
  });
});

describe("splitChars", () => {
  it("splits characters, keeps spaces as separators", () => {
    const el = makeEl("Weird.");
    const chars = splitChars(el);
    expect(el.textContent).toBe("Weird.");
    expect(chars.map((c) => c.textContent)).toEqual(["W", "e", "i", "r", "d", "."]);
  });
});

describe("WordReveal", () => {
  it("renders text intact with per-word initial hidden state", () => {
    render(
      <WordReveal as="h2" data-testid="wr">
        We&rsquo;re a small studio
      </WordReveal>,
    );
    expect(screen.getByTestId("wr").textContent).toBe("We’re a small studio");
    const words = screen.getByTestId("wr").querySelectorAll(".rv-word");
    expect(words.length).toBe(4);
    expect(words[0].style.opacity).toBe("0.001");
    expect(words[0].style.filter).toContain("blur(6px)");
  });

  it("reduced motion renders plain without split", () => {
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
    render(
      <WordReveal as="p" data-testid="wr2">
        Plain words here
      </WordReveal>,
    );
    expect(screen.getByTestId("wr2").querySelectorAll(".rv-word").length).toBe(0);
    expect(screen.getByTestId("wr2").textContent).toBe("Plain words here");
    // restore the setup default (matches:false)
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

describe("CharReveal", () => {
  it("renders chars with rotate/blur initial state", () => {
    render(
      <CharReveal as="h1" data-testid="cr">
        Weird.
      </CharReveal>,
    );
    expect(screen.getByTestId("cr").textContent).toBe("Weird.");
    const chars = screen.getByTestId("cr").querySelectorAll(".rv-char");
    expect(chars.length).toBe(6);
    expect(chars[0].style.opacity).toBe("0.001");
    expect(chars[0].style.filter).toContain("blur(10px)");
  });
});
