import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const css = readFileSync(new URL("./tokens.css", import.meta.url), "utf8");

function luminance(theme: string, token: string): number {
  const block = css.split(`[data-theme="${theme}"] {`)[1].split("}")[0];
  return luminanceOf(block, `--color-${token}`);
}

function luminanceOf(block: string, property: string): number {
  const channels = block.match(new RegExp(`${property}: (\\d+) (\\d+) (\\d+)`));
  if (!channels) throw new Error(`${property} is missing`);
  const [r, g, b] = channels.slice(1).map((channel) => {
    const value = Number(channel) / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

const pairs = [
  ["content", "canvas"],
  ["content", "surface"],
  ["muted", "canvas"],
  ["muted", "surface"],
  ["accent-text", "canvas"],
  ["accent-text", "surface"],
  ["on-accent", "accent"],
  ["on-slab", "slab"],
  ["slab-muted", "slab"],
  ["slab-accent", "slab"],
];

const tones = readFileSync(new URL("./tones.css", import.meta.url), "utf8");

describe("project colours", () => {
  const blocks = [...tones.matchAll(/\.(tone-\w+) \{([^}]+)\}/g)];
  it.each(blocks.map(([, name, block]) => [name, block]))(
    "%s has readable text",
    (_, block) => {
      const project = luminanceOf(block, "--project");
      for (const token of ["--on-project", "--on-project-muted"]) {
        const [dark, light] = [project, luminanceOf(block, token)].sort(
          (a, b) => a - b,
        );
        expect((light + 0.05) / (dark + 0.05)).toBeGreaterThanOrEqual(4.5);
      }
    },
  );
});

describe.each(["light", "dark"])("%s theme", (theme) => {
  it.each(pairs)("%s is readable on %s", (text, background) => {
    const [dark, light] = [
      luminance(theme, text),
      luminance(theme, background),
    ].sort((a, b) => a - b);
    expect((light + 0.05) / (dark + 0.05)).toBeGreaterThanOrEqual(4.5);
  });
});
