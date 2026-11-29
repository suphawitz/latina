import { render, screen, cleanup } from "@testing-library/react";
import { PageTransition } from "@/components/transition/PageTransition";
import fs from "node:fs";
import path from "node:path";
import { afterEach, describe, expect, it } from "vitest";

afterEach(cleanup);

describe("PageTransition", () => {
  it("renders children inside a transition wrapper", () => {
    render(
      <PageTransition>
        <div>page content</div>
      </PageTransition>,
    );
    expect(screen.getByText("page content")).toBeInTheDocument();
    const wrapper = document.querySelector('[data-testid="page-transition"]')!;
    expect(wrapper).not.toBeNull();
  });

  it("starts hidden (opacity 0, y 24) for the enter animation", () => {
    render(
      <PageTransition>
        <div>page content</div>
      </PageTransition>,
    );
    const wrapper = document.querySelector('[data-testid="page-transition"]') as HTMLElement;
    expect(wrapper.style.opacity).toBe("0");
    expect(wrapper.style.transform).toContain("24px");
  });

  it("template.tsx wraps children with the transition", () => {
    const src = fs.readFileSync(path.join(process.cwd(), "src/app/template.tsx"), "utf8");
    expect(src).toContain("PageTransition");
    expect(src).toContain("children");
  });
});
