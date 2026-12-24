import { test, expect } from "@playwright/test";
import { allLibraryPages } from "../docs/library.js";

async function settle(page) {
  await page.addStyleTag({
    content: `*, *::before, *::after {
      animation: none !important;
      transition: none !important;
      caret-color: transparent !important;
    }`,
  });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(150);
}

test("overview and library index screenshots stay stable", async ({ page }) => {
  await page.goto("/");
  await settle(page);
  await expect(page.locator("main")).toHaveScreenshot("overview.png");
  await page.goto("/components");
  await settle(page);
  await expect(page.locator("main")).toHaveScreenshot("components.png");
});

for (const entry of allLibraryPages()) {
  test(`${entry.slug} documentation screenshot stays stable`, async ({
    page,
  }) => {
    await page.goto("/components/" + entry.slug);
    await settle(page);
    await expect(page.locator("article.page")).toHaveScreenshot(
      `${entry.slug}.png`,
    );
  });
}
