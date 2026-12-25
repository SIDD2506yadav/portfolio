import { describe, expect, it } from "vitest";
import { caseStudies } from "./case-studies/index.js";
import { pagePaths, projects } from "./projects/index.js";
import { services } from "./services.js";

describe("content", () => {
  it("gives every project a unique, URL-safe slug", () => {
    const slugs = projects.map(({ slug }) => slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) expect(slug).toMatch(/^[a-z0-9-]+$/);
  });

  it("backs every service with a real project", () => {
    for (const { projectSlugs } of services) {
      expect(projectSlugs.length).toBeGreaterThan(0);
      for (const slug of projectSlugs)
        expect(pagePaths).toContain(`/work/${slug}`);
    }
  });

  it("gives every project a case study with unique section links", () => {
    expect(Object.keys(caseStudies).sort()).toEqual(
      projects.map(({ slug }) => slug).sort(),
    );
    for (const sections of Object.values(caseStudies)) {
      const ids = sections.map(({ id }) => id);
      expect(ids.length).toBeGreaterThan(0);
      expect(new Set(ids).size).toBe(ids.length);
    }
  });
});
