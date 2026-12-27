import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { allLibraryPages } from "../docs/library.js";

const routes = [
  "/",
  "/get-started",
  "/inbox",
  "/components",
  "/reference",
  "/foundations",
  "/foundations/color",
  "/foundations/typography",
  "/foundations/shape",
  "/foundations/motion",
  "/foundations/icons",
  "/foundations/layout",
  ...allLibraryPages().map((page) => "/components/" + page.slug),
];

test("documentation routes have no serious accessibility violations", async ({
  page,
}) => {
  test.setTimeout(180_000);
  await page.emulateMedia({ reducedMotion: "reduce" });
  const failures = [];
  for (const route of routes) {
    await page.goto(route, { waitUntil: "domcontentloaded" });
    await expect(page.locator("main h1")).toBeVisible();
    await page.evaluate(async () => {
      await document.fonts.ready;
      const selects = [...document.querySelectorAll("md-filled-select")];
      await Promise.all(selects.map(select => select.updateComplete));
      const fields = selects.map(select => select.shadowRoot.querySelector("md-filled-field"));
      await Promise.all(fields.map(field => field.updateComplete));
      await Promise.allSettled(fields.flatMap(field =>
        field.shadowRoot.getAnimations({ subtree: true }).map(animation => animation.finished)
      ));
    });
    const results = await new AxeBuilder({ page })
      .exclude("m3-filled-text-field[disabled]")
      .exclude("m3-outlined-text-field[disabled]")
      .analyze();
    const serious = results.violations.filter((violation) =>
      ["critical", "serious"].includes(violation.impact),
    );
    if (serious.length)
      failures.push({
        route,
        violations: serious.map((violation) => ({
          id: violation.id,
          nodes: violation.nodes.length,
          target: violation.nodes[0]?.target,
        })),
      });
  }
  expect(failures).toEqual([]);
});

test("interactive examples expose names, roles, and keyboard focus", async ({
  page,
  browserName,
}) => {
  await page.goto("/components/split-button");
  await expect(
    page.getByRole("button", { name: "Create", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: "More options" }).first(),
  ).toBeVisible();

  await page.goto("/components/search");
  const search = page.locator("#search-view input");
  await expect(search).toHaveAttribute("role", "combobox");
  await expect(search).toHaveAttribute("aria-autocomplete", "list");

  await page.goto("/components/lists");
  await expect(page.locator('m3-list[selection="single"]')).toHaveAttribute(
    "aria-label",
    "Mailbox",
  );
  await expect(
    page.locator('m3-list[selection="single"]').getByRole("listitem").first(),
  ).toBeVisible();

  await page.goto("/components/scroll-fields");
  const hours = page.locator('.example-stage m3-scroll-field[label="Hours"]');
  await expect(hours.getByRole("spinbutton", { name: "Hours" })).toBeVisible();
  await hours.getByRole("spinbutton", { name: "Hours" }).focus();
  await page.keyboard.press("ArrowUp");
  await expect(hours).toHaveJSProperty("value", "10");

  await page.goto("/");
  await expect(page.locator("footer.site")).toContainText(
    "Not affiliated with or endorsed by Google",
  );
  const skip = page.getByRole("link", { name: "Skip to content" });
  // Safari's default Tab order skips links unless Full Keyboard Access is on.
  if (browserName === "webkit") {
    await skip.focus();
  } else {
    await page.keyboard.press("Tab");
  }
  await expect(skip).toBeFocused();
  await expect(skip).toBeVisible();
});
