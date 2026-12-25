import { expect, it } from "vitest";
import { projects } from "@content/projects/index.js";
import { mailto } from "@/lib/mailto";
import { hideUnfinishedLink, linkedProjects } from "./linkedProjects";
import { suggestionsFor } from "./suggestions";

const slugs = (reply: string, path = "/") =>
  linkedProjects(reply, path).map(({ slug }) => slug);

it("finds linked projects in order, at most two, skipping the current page", () => {
  const reply =
    "[Lumino](/work/lumino), [Koflip](/work/koflip) and [more](/work/soar-copilot). [All](/work)";
  expect(slugs(reply)).toEqual(["lumino", "koflip"]);
  expect(slugs(reply, "/work/lumino")).toEqual(["koflip", "soar-copilot"]);
  expect(slugs("[Made up](/work/koflip-two) and /work/koflip")).toEqual([]);
  expect(slugs("Siddhartha built **Koflip**, a live site.")).toEqual([
    "koflip",
  ]);
});

it.each([
  ["See [Lum", "See Lum"],
  ["See [Lumino](/wo", "See Lumino"],
  ["See [Lumino](/work/lumino)", "See [Lumino](/work/lumino)"],
])("tidies %s while it is being written", (text, shown) =>
  expect(hideUnfinishedLink(text)).toBe(shown),
);

it("has its own suggestions on every project page", () => {
  for (const { slug } of projects)
    expect(suggestionsFor(`/work/${slug}`)).not.toEqual(suggestionsFor("/"));
});

it("keeps symbols and line breaks in a drafted email", () => {
  expect(mailto("A & B", "50% off?\nYes")).toMatch(
    /\?subject=A%20%26%20B&body=50%25%20off%3F%0D%0AYes$/,
  );
  expect(mailto()).not.toContain("?");
});
