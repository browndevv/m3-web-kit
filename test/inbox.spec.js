import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/inbox", { waitUntil: "domcontentloaded" });
  await expect(page.locator("m3-list-item")).toHaveCount(6);
});

test("keyboard reorders and range selection preserve the active row", async ({ page }) => {
  const rows = page.locator("m3-list-item");
  await rows.nth(1).click();
  await rows.nth(3).click({ modifiers: ["Shift"] });
  await expect(page.locator("m3-list-item[selected]")).toHaveCount(3);
  await page.keyboard.press("Alt+ArrowUp");
  await expect(rows.nth(2)).toHaveAttribute("value", "3");
  await expect(rows.nth(2)).toBeFocused();
  await expect(page.locator(".announcement")).toContainText("position 3 of 6");
  await page.keyboard.press("Control+a");
  await expect(page.locator("m3-list-item[selected]")).toHaveCount(6);
  await rows.nth(2).dragTo(rows.nth(4));
  await expect(rows.nth(4)).toHaveAttribute("value", "3");
});

test("context actions open at a row and return keyboard focus on Escape", async ({ page }) => {
  const row = page.locator("m3-list-item").nth(2);
  const menu = page.locator("m3-menu");
  await row.click({ button: "right" });
  await expect(menu).toHaveAttribute("open", "");
  await expect(menu.locator("m3-menu-item").first()).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(row).toBeFocused();
  await page.keyboard.press("Shift+F10");
  await expect(menu).toHaveAttribute("open", "");
  await expect(menu.locator("m3-menu-item").first()).toBeFocused();
  await menu.locator('[data-action="up"]').click({ timeout: 3000 });
  await expect(page.locator("m3-list-item").nth(1)).toHaveAttribute("value", "2");
  await expect(menu).not.toHaveAttribute("open", "");
});

test("panels follow keyboard selection and reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const tabs = page.locator("md-primary-tab");
  await tabs.first().focus();
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("Enter");
  await expect(page.getByRole("tabpanel")).toHaveAccessibleName("Controls");
  await expect(tabs.last()).toHaveAttribute("aria-controls", await page.getByRole("tabpanel").getAttribute("id"));
  await page.getByText("Short move").click();
  await expect.poll(() => page.locator(".motion-track m3-icon").evaluate(icon =>
    icon.getAnimations()[0]?.effect.getTiming().duration)).toBe(0);
});

test.describe("touch", () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true });
  test("long press opens actions without activating the row", async ({ page, browserName }) => {
    test.skip(browserName !== "chromium", "Uses Chromium touch input events");
    const row = page.locator("m3-list-item").nth(1);
    await page.evaluate(() => document.fonts.ready);
    await row.scrollIntoViewIfNeeded();
    const box = await row.boundingBox();
    const session = await page.context().newCDPSession(page);
    await session.send("Input.dispatchTouchEvent", {
      type: "touchStart", touchPoints: [{ x: box.x + 50, y: box.y + 30 }],
    });
    await expect(page.locator("m3-menu")).toHaveAttribute("open", "");
    await session.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
    await expect(page.locator(".mail-detail")).toBeHidden();
    await expect(page.locator("m3-menu")).toHaveAttribute("open", "");
  });

  test("single pane, back, touch controls and resize retain selection", async ({ page }) => {
    const row = page.locator("m3-list-item").nth(1);
    const detail = page.locator(".mail-detail");
    await expect(detail).toBeHidden();
    const pane = page.locator("m3-adaptive-layout main");
    await page.evaluate(() => document.fonts.ready);
    await pane.evaluate(main => main.scrollTop = 24);
    await expect.poll(() => pane.evaluate(main => main.scrollTop)).toBe(24);
    await row.tap();
    await expect(detail).toContainText("Print proofs");
    await expect(row).toBeHidden();
    await page.locator("#back").tap();
    await expect(row).toBeFocused();
    await expect.poll(() => pane.evaluate(main => main.scrollTop)).toBe(24);
    await page.locator("#down").tap();
    await expect(page.locator("m3-list-item").nth(2)).toHaveAttribute("value", "1");
    await page.locator("#more").tap();
    await page.locator('[data-action="star"]').tap({ timeout: 3000 });
    await expect(page.locator("m3-list-item").nth(2)).toContainText("★");
    await page.setViewportSize({ width: 1440, height: 900 });
    await expect(detail).toBeVisible();
    await expect(detail).toContainText("Print proofs");
    await expect(page.locator("m3-list-item").nth(2)).toBeVisible();
    await page.setViewportSize({ width: 390, height: 844 });
    await expect(detail).toBeHidden();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  });
});
