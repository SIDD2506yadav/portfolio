import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import type { Page } from "@playwright/test";

const openChat = (page: Page) =>
  page.getByRole("button", { name: "Ask my assistant" }).click();

test("the theme choice is remembered", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Switch to dark theme" }).click();
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
});

test("choosing a need shows matching work", async ({ page }) => {
  await page.goto("/");
  await page.getByText("A faster version of my app", { exact: true }).click();
  const picker = page.locator("section", {
    has: page.getByRole("group", { name: "What do you need?" }),
  });
  await expect(picker.locator('a[href="/work/react-migration"]')).toBeVisible();
  await expect(picker.locator('a[href="/work/soar-copilot"]')).toHaveCount(0);
  await expect(
    picker.getByRole("link", { name: "Email me about this" }),
  ).toHaveAttribute("href", /Frontend%20modernisation/);
});

test("the shop demo shows the owner what was added", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Add Desk lamp to bag" }).click();
  const bag = page.getByRole("listitem").filter({ hasText: "$64" });
  await expect(bag).toContainText("Desk lamp");
  await page.getByText("Offer banner").click();
  await expect(page.getByRole("switch")).not.toBeChecked();
});

test("the copilot demo waits for a decision", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Reject" }).click();
  await expect(page.getByText("I've left everything as it was")).toBeVisible();
  await page.getByRole("button", { name: "Ask again" }).click();
  await page.getByRole("button", { name: "Approve" }).click();
  await expect(page.getByText("It now checks before it blocks")).toBeVisible();
});

test("work can be filtered by need", async ({ page }) => {
  await page.goto("/work");
  const projectLinks = page.locator('main a[href^="/work/"]');
  const before = await projectLinks.count();
  await page.getByText("Shopify app", { exact: true }).click();
  await expect.poll(() => projectLinks.count()).toBeLessThan(before);
  await expect(
    page.locator('main a[href="/work/lumino"]').first(),
  ).toBeVisible();
});

/** A finished answer, in the form /api/chat sends it. */
const reply = (text: string, ...events: object[]) => ({
  contentType: "application/x-ndjson",
  body: [{ type: "text", text }, ...events, { type: "done" }]
    .map((event) => `${JSON.stringify(event)}\n`)
    .join(""),
});

test("chat knows the page, shows project cards and drafts an email", async ({
  page,
}) => {
  const pages: string[] = [];
  await page.route("**/api/chat", (route) => {
    pages.push(route.request().postDataJSON().page);
    return route.fulfill(
      pages.length === 1
        ? reply("Closest is [Lumino](/work/lumino). What do you sell?")
        : reply("Your draft is ready.", {
            type: "enquiry",
            enquiry: { subject: "Shop app", summary: "I sell plants & pots." },
          }),
    );
  });
  await page.goto("/work/koflip");
  await openChat(page);
  await page
    .getByRole("button", { name: "Could you build a property site for us?" })
    .click();

  const chat = page.getByRole("dialog");
  await expect(
    chat.getByRole("link", { name: /A Shopify app that shows/ }),
  ).toBeVisible();

  await page.getByLabel("Your question").fill("Plants");
  await page.keyboard.press("Enter");
  await expect(
    chat.getByRole("link", { name: "Open in my email" }),
  ).toHaveAttribute(
    "href",
    /^mailto:[^?]+\?subject=Shop%20app&body=I%20sell%20plants%20%26%20pots\.$/,
  );
  expect(pages).toEqual(["/work/koflip", "/work/koflip"]);

  const { violations } = await new AxeBuilder({ page }).analyze();
  expect(
    violations.map(({ id, nodes }) => `${id}: ${nodes[0].target}`),
  ).toEqual([]);
});

test("chat downloads only when opened, and keeps the conversation", async ({
  page,
}) => {
  const downloads: string[] = [];
  page.on("request", (request) => {
    if (request.url().includes("ChatPanel")) downloads.push(request.url());
  });
  await page.route("**/api/chat", (route) =>
    route.fulfill(reply("Yes, I could.")),
  );

  await page.goto("/", { waitUntil: "networkidle" });
  expect(downloads).toEqual([]);

  await openChat(page);
  await page
    .getByRole("button", { name: "Could you build a Shopify app?" })
    .click();
  await expect(page.getByText("Yes, I could.")).toBeVisible();

  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toBeHidden();
  await expect(
    page.getByRole("button", { name: "Ask my assistant" }),
  ).toBeFocused();
  await openChat(page);
  await expect(page.getByText("Yes, I could.")).toBeVisible();
});

test("chat explains the rate limit and can retry", async ({ page }) => {
  let isLimited = true;
  await page.route("**/api/chat", (route) =>
    isLimited
      ? route.fulfill({ status: 429, body: "Too Many Requests" })
      : route.fulfill(reply("Hello again.")),
  );
  await page.goto("/");
  await openChat(page);
  await page.getByLabel("Your question").fill("Hi");
  await page.getByRole("button", { name: "Send", exact: true }).click();
  await expect(page.getByText("a lot of questions")).toBeVisible();

  isLimited = false;
  await page.getByRole("button", { name: "Try again" }).click();
  await expect(page.getByText("Hello again.")).toBeVisible();
});
