import { test, expect } from "@playwright/test";
import { allLibraryPages } from "../docs/library.js";

test("the component index renders every family with a live visual and accessible link", async ({
  page,
}) => {
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/components");
  const cards = page.locator(".component-card");
  await expect(cards).toHaveCount(43);
  const empty = await cards.evaluateAll((items) =>
    items
      .filter(
        (card) => !card.querySelector(".component-thumbnail")?.children.length,
      )
      .map((card) => card.dataset.component),
  );
  expect(empty).toEqual([]);
  await page.getByRole("link", { name: "Buttons", exact: true }).last().click();
  await expect(page).toHaveURL(/\/components\/buttons$/);
  await expect(page.locator("h1")).toHaveText("Buttons");
  const colorExample = page.locator("#variant-0");
  await expect(colorExample.locator("pre")).toBeHidden();
  await colorExample
    .getByRole("button", { name: "Toggle code for Color configurations" })
    .click();
  await expect(colorExample.locator("pre")).toBeVisible();
  await colorExample
    .getByRole("button", { name: "Toggle code for Color configurations" })
    .click();
  await expect(colorExample.locator("pre")).toBeHidden();
  expect(errors).toEqual([]);
});

test("each documentation route renders its preview and stays within a mobile viewport", async ({
  page,
}) => {
  test.setTimeout(90_000);
  const errors = [];
  const overflow = [];
  const failures = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.setViewportSize({ width: 390, height: 844 });
  for (const entry of allLibraryPages()) {
    const slug = entry.slug;
    if (!slug) continue;
    await page.goto("/components/" + slug);
    const report = page.getByRole("link", { name: "Report an issue" });
    const issue = new URL(await report.getAttribute("href"));
    expect(issue.origin + issue.pathname).toBe("https://github.com/browndevv/m3-web-kit/issues/new");
    expect(issue.searchParams.get("body")).toContain("https://m3-web-kit.pages.dev/components/" + slug);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://m3-web-kit.pages.dev/components/" + slug);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", entry.summary);
    if ((await page.locator(".example-stage").count()) === 0)
      failures.push(slug);
    const wide = await page.evaluate(
      () => document.documentElement.scrollWidth > innerWidth + 1,
    );
    if (wide) overflow.push(slug);
  }
  expect(failures).toEqual([]);
  expect(errors).toEqual([]);
  expect(overflow).toEqual([]);
});

test("mobile thumbnails retain the screen and controls across the 600px breakpoint", async ({ page }) => {
  await page.goto("/components");
  await page.evaluate(() => document.fonts.ready);
  for (const width of [320, 390, 600, 601, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    const clipped = await page.locator(".component-card").evaluateAll(cards =>
      cards.flatMap(card => {
        const tile = card.querySelector(".component-thumbnail");
        const screen = tile.querySelector(".thumb-screen, .thumb-date, .thumb-time, m3-keyboard");
        if (!screen) return [];
        const frame = tile.getBoundingClientRect();
        const bounds = screen.getBoundingClientRect();
        return bounds.width < 100 || bounds.top < frame.top - 1 || bounds.bottom > frame.bottom + 1
          || bounds.left < frame.left - 1 || bounds.right > frame.right + 1
          ? [card.dataset.component] : [];
      }),
    );
    expect(clipped, `Clipped thumbnails at ${width}px`).toEqual([]);
  }
});

test("the installation page has a working demo without a local install", async ({ page }) => {
  await page.goto("/get-started");
  await page.getByRole("button", { name: "Favorite", exact: true }).click();
  await expect(page.locator("m3-button[toggle]")).toHaveAttribute("selected", "");
  await page.getByRole("button", { name: "Save", exact: true }).click();
  await expect(page.getByText("Changes saved")).toBeVisible();
});

test("mobile navigation filters pages and theme toggles using library components", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Open documentation" }).click();
  await expect(page.locator("#nav")).toHaveClass(/open/);
  await page.locator("#nav-search input").fill("Carousel");
  await expect(page.locator("#nav-links a")).toHaveCount(1);
  await page
    .locator("#nav-links")
    .getByRole("link", { name: "Carousel" })
    .click();
  await expect(page).toHaveURL(/\/components\/carousel$/);
  await page.locator("#theme").click();
  await expect(page.locator("html")).toHaveAttribute("data-m3-theme", "dark");
  await expect(page.locator("#nav")).not.toHaveClass(/open/);
});
