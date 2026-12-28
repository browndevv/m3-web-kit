import { test, expect } from "@playwright/test";

test("React exports cover the catalog and support properties, events, forms and refs", async ({ page }) => {
  await page.goto("/");
  const missing = await page.evaluate(async () => {
    const { mount } = await import("/test/react-fixture.tsx");
    const { componentCatalog } = await import("/src/catalog.js");
    const kit = await import("/src/index.js");
    const names = new Set(mount());
    for (const name of names) {
      const tag = name.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
      if (!kit[name] || customElements.get(tag) !== kit[name]) return [name];
    }
    const tags = componentCatalog.flatMap(entry => [...entry.elements, ...entry.reference.elements]);
    return tags.filter(tag => {
      const name = tag.split("-").map(word => word[0].toUpperCase() + word.slice(1)).join("");
      return !names.has(name) || !customElements.get(tag);
    });
  });
  expect(missing).toEqual([]);
  await page.getByRole("button", { name: "Favorite" }).click();
  await expect(page.locator("output")).toHaveText("true");
  await expect(page.locator("m3-scroll-field")).toHaveJSProperty("options", ["A", "B"]);
  await page.getByRole("button", { name: "Open Date picker" }).click();
  await page.locator('[data-date="2026-12-24"]').click();
  await page.getByRole("button", { name: "OK", exact: true }).click();
  await expect(page.locator("m3-snackbar")).toHaveJSProperty("labelText", "2026-12-24");
  expect(await page.locator("form").evaluate(form => Object.fromEntries(new FormData(form))))
    .toEqual({ email: "a@b.com", date: "2026-12-24" });
  await page.getByRole("button", { name: "Save" }).click();
  await expect(page.locator("m3-snackbar")).toHaveJSProperty("labelText", "Saved");
});
