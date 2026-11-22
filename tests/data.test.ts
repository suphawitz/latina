import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { projects, caseStory, nextProject } from "@/data/projects";
import { articles, nextArticle } from "@/data/articles";
import { services, values, processSteps, engagement, faqs, team } from "@/data/site";

/** p is a site-absolute path like /images/foo.jpg — join from public/. */
const exists = (p: string) => fs.existsSync(path.join(process.cwd(), "public", p));

describe("projects data", () => {
  it("has 6 projects with template slugs", () => {
    expect(projects.map((p) => p.slug)).toEqual([
      "soft-machines",
      "no-7-objects",
      "pink-geometry",
      "shellhouse",
      "lumen",
      "copper-lab",
    ]);
  });

  it("every project has full case meta + images on disk", () => {
    for (const p of projects) {
      expect(p.client).toBeTruthy();
      expect(p.role.length).toBeGreaterThan(0);
      expect(p.services.length).toBeGreaterThan(0);
      expect(p.results.length).toBe(2);
      expect(p.blurb).toBeTruthy();
      expect(exists(p.cover)).toBe(true);
      expect(p.gallery.every(exists)).toBe(true);
    }
  });

  it("case story has 4 sections; nextProject cycles", () => {
    expect(caseStory.length).toBe(4);
    expect(nextProject("copper-lab").slug).toBe("soft-machines");
  });
});

describe("articles data", () => {
  it("has 4 articles with covers on disk; nextArticle cycles", () => {
    expect(articles.length).toBe(4);
    for (const a of articles) {
      expect(a.sections.length).toBeGreaterThan(0);
      expect(a.readTime).toBeTruthy();
      expect(exists(a.cover)).toBe(true);
    }
    expect(nextArticle(articles[3].slug).slug).toBe(articles[0].slug);
  });
});

describe("site data", () => {
  it("services/values/process/engagement/faq/team complete", () => {
    expect(services.length).toBe(6);
    expect(values.length).toBe(4);
    expect(processSteps.length).toBe(4);
    expect(engagement.length).toBe(3);
    expect(faqs.length).toBe(4);
    expect(team.length).toBe(4);
    for (const s of services) expect(exists(s.image)).toBe(true);
  });
});

describe("image hygiene", () => {
  it("no framerusercontent URLs anywhere in src/", () => {
    const walk = (dir: string): string[] =>
      fs
        .readdirSync(dir)
        .flatMap((f) => {
          const p = path.join(dir, f);
          return fs.statSync(p).isDirectory()
            ? walk(p)
            : /\.(ts|tsx|css)$/.test(p)
              ? [p]
              : [];
        });
    for (const file of walk(path.join(process.cwd(), "src"))) {
      expect(fs.readFileSync(file, "utf8")).not.toContain("framerusercontent");
    }
  });
});
