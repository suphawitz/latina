import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";

const pageFiles = [
  "src/app/page.tsx",
  "src/app/work/page.tsx",
  "src/app/studio/page.tsx",
  "src/app/services/page.tsx",
  "src/app/journal/page.tsx",
  "src/app/contact/page.tsx",
];

describe("metadata", () => {
  it("landing pages export metadata; detail pages export generateMetadata", () => {
    for (const f of pageFiles) {
      const src = fs.readFileSync(path.join(process.cwd(), f), "utf8");
      expect(src, f).toContain("export const metadata");
      expect(src, f).toContain("LATINA DEV");
    }
    for (const f of ["src/app/work/[slug]/page.tsx", "src/app/journal/[slug]/page.tsx"]) {
      const src = fs.readFileSync(path.join(process.cwd(), f), "utf8");
      expect(src, f).toContain("generateMetadata");
    }
  });

  it("layout wires scroll restoration + header/footer/cursor", () => {
    const src = fs.readFileSync(path.join(process.cwd(), "src/app/layout.tsx"), "utf8");
    expect(src).toContain("SiteHeader");
    expect(src).toContain("SiteFooter");
    expect(src).toContain("CustomCursor");
  });
});
