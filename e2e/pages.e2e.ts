import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { pagePaths } from "../content/projects/index.js";

const unknownPath = "/no-such-page";

for (const path of [...pagePaths, unknownPath]) {
  for (const theme of ["light", "dark"]) {
    test(`${path} is accessible and error-free in ${theme}`, async ({
      page,
    }) => {
      const errors: string[] = [];
      page.on("pageerror", (error) => errors.push(error.message));
      await page.addInitScript(
        (value) => localStorage.setItem("theme", value),
        theme,
      );

      const response = await page.goto(path);
      expect(response?.status()).toBe(path === unknownPath ? 404 : 200);
      await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

      const { violations } = await new AxeBuilder({ page }).analyze();
      expect(
        violations.map(({ id, nodes }) => `${id}: ${nodes[0].target}`),
      ).toEqual([]);

      const overflow = () =>
        page.evaluate(
          () => document.documentElement.scrollWidth - window.innerWidth,
        );
      expect(await overflow()).toBeLessThanOrEqual(0);
      // The narrowest phones still in use.
      await page.setViewportSize({ width: 320, height: 640 });
      await expect.poll(overflow).toBeLessThanOrEqual(0);
      expect(errors).toEqual([]);
    });
  }
}

test("every page has its own title, description and address", async ({
  request,
}) => {
  const titles = new Set<string>();
  for (const path of pagePaths) {
    const html = await (await request.get(path)).text();
    titles.add(html.match(/<title>(.+?)<\/title>/)?.[1] ?? "");
    expect(html).toMatch(/name="description" content=".{20,}"/);
    expect(html).toMatch(
      new RegExp(`rel="canonical" href="https://[^/"]+${path}"`),
    );
  }
  expect(titles.size).toBe(pagePaths.length);
});

test("links inside the site all work", async ({ request }) => {
  const targets = new Set(["/sitemap.xml", "/llms.txt", "/og-preview.png"]);
  for (const path of pagePaths) {
    const html = await (await request.get(path)).text();
    for (const [, target] of html.matchAll(/(?:href|src)="(\/[^"#?]*)/g))
      targets.add(target);
  }
  for (const target of targets) {
    expect((await request.get(target)).status(), target).toBe(200);
  }
});

test("the old case study link still works", async ({ page }) => {
  await page.goto("/work/devo-ai-copilot");
  await expect(page).toHaveURL(/\/work\/soar-copilot$/);
});
