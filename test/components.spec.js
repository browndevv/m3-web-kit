import { test, expect } from "@playwright/test";

test("catalog registers components and supports light and dark themes", async ({
  page,
}) => {
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  await expect(page.locator("h1")).toHaveText("Material 3 Web Kit");
  expect(
    await page.evaluate(() =>
      [
        "md-filled-button",
        "md-filled-card",
        "m3-filled-card",
        "m3-divider",
        "m3-badge",
        "md-navigation-bar",
        "m3-search",
        "m3-snackbar",
        "m3-split-button",
      ].every((tag) => customElements.get(tag)),
    ),
  ).toBe(true);
  await page.getByRole("switch", { name: "Dark theme", exact: true }).click();
  await expect(page.locator("html")).toHaveAttribute("data-m3-theme", "dark");
  expect(errors).toEqual([]);
});

test("snackbar and dialog interactions", async ({ page }) => {
  await page.goto("/components/snackbar");
  await page.getByText("Show snackbar", { exact: true }).click();
  await expect(page.locator("#snack")).toHaveAttribute("open", "");
  await page.locator("#snack").getByRole("button", { name: "Undo" }).click();
  await expect(page.locator("#snack")).not.toHaveAttribute("open", "");
  await page.goto("/components/bottom-sheets");
  await page.getByText("Open sheet", { exact: true }).click();
  await expect(page.locator("#sheet dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.locator("#sheet dialog")).not.toBeVisible();
  await expect(page.locator("#sheet")).not.toHaveAttribute("open", "");
});

test("new input participates in native form submission, validation and reset", async ({
  page,
}) => {
  await page.goto("/");
  await page.evaluate(() => {
    const form = document.createElement("form");
    form.id = "test-form";
    form.innerHTML =
      '<m3-date-picker name="date" label="Date" required value="2026-12-23"></m3-date-picker>';
    document.body.append(form);
  });
  const input = page.locator("#test-form input");
  await expect(input).toHaveAttribute("type", "text");
  await expect(input).toHaveAttribute("placeholder", "MM/DD/YYYY");
  await expect(input).toHaveValue("12/23/2026");
  await input.fill("01/12/2027");
  expect(
    await page
      .locator("#test-form")
      .evaluate((form) => new FormData(form).get("date")),
  ).toBe("2027-01-12");
  await input.fill("");
  expect(
    await page.locator("#test-form").evaluate((form) => form.checkValidity()),
  ).toBe(false);
  await page.locator("#test-form").evaluate((form) => form.reset());
  await expect(input).toHaveValue("12/23/2026");
});

test("split button opens keyboard-accessible menu", async ({ page }) => {
  await page.goto("/components/split-button");
  await page
    .locator("#split")
    .getByRole("button", { name: "More options" })
    .click();
  await expect(page.locator("#split md-menu")).toHaveJSProperty("open", true);
  await expect(page.getByRole("menuitem", { name: "New note" })).toBeVisible();
  await expect(page.getByRole("menuitem", { name: "New note" })).toBeFocused();
  await page.keyboard.press("ArrowDown");
  await expect(
    page.getByRole("menuitem", { name: "New folder" }),
  ).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(page.locator("#split md-menu")).toHaveJSProperty("open", false);
});

test("expressive button group is selectable and required, FAB menu opens and closes", async ({
  page,
}) => {
  await page.goto("/components/button-groups");
  const grid = page.getByRole("button", { name: "Grid", exact: true });
  const list = page.getByRole("button", { name: "List", exact: true });
  await expect(grid).toHaveAttribute("aria-pressed", "true");
  await list.click();
  await expect(list).toHaveAttribute("aria-pressed", "true");
  await expect(grid).toHaveAttribute("aria-pressed", "false");
  await list.click();
  await expect(list).toHaveAttribute("aria-pressed", "true");
  await page.goto("/components/fab-menu");
  await page.getByRole("button", { name: "More actions" }).click();
  await expect(
    page.getByRole("menuitem", { name: "Share", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("menuitem", { name: "New item", exact: true }),
  ).toBeFocused();
  await page.getByRole("menuitem", { name: "Share", exact: true }).click();
  await expect(page.locator("m3-fab-menu")).not.toHaveAttribute("open", "");
});

test("all 37 catalog families are registered and all 35 shapes render", async ({
  page,
}) => {
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/reference");
  await expect(page.locator("#coverage tr")).toHaveCount(37);
  await page.goto("/foundations/shape");
  await expect(page.locator("#shape-library m3-shape")).toHaveCount(35);
  await page.goto("/");
  const result = await page.evaluate(async () => {
    const {
      componentCatalog,
      shapeNames,
      shapePath,
      morphShapePath,
      createTheme,
      spring,
    } = await import("/src/index.js");
    return {
      missing: componentCatalog
        .flatMap(({ elements, reference }) => [
          ...elements,
          ...reference.elements,
        ])
        .filter((tag) => !customElements.get(tag)),
      shapes: shapeNames.every((name) => shapePath(name).length > 20),
      morph: morphShapePath("Circle", "Flower", 0.5).length > 20,
      colors: Object.values(createTheme("#006b5f", { dark: true })).every(
        (color) => /^#[0-9a-f]{6}$/i.test(color),
      ),
      motion: spring().easing.startsWith("linear("),
    };
  });
  expect(result).toEqual({
    missing: [],
    shapes: true,
    morph: true,
    colors: true,
    motion: true,
  });
  expect(errors).toEqual([]);
});

test("Expressive buttons toggle, scroll field steps and search view submits", async ({
  page,
}) => {
  await page.goto("/components/icon-buttons");
  const button = page.getByRole("button", { name: "Favorite", exact: true });
  await expect(button).toHaveAttribute("aria-pressed", "false");
  await button.click();
  await expect(button).toHaveAttribute("aria-pressed", "true");
  await page.goto("/components/scroll-fields");
  const wheel = page.locator(".example-stage m3-scroll-field").first();
  await expect(wheel.getByRole("spinbutton")).toHaveAttribute(
    "aria-valuetext",
    "9",
  );
  await wheel.locator(".wheel-content > div").nth(4).click();
  await expect(wheel.getByRole("spinbutton")).toHaveAttribute(
    "aria-valuetext",
    "10",
  );
  await page.goto("/components/search");
  const search = page.locator("m3-search-view input");
  await search.click();
  await search.fill("Tooltips");
  await page
    .locator("m3-search-view")
    .getByRole("option", { name: "Tooltips", exact: true })
    .click();
  await expect(page.locator("m3-search-view")).toHaveJSProperty(
    "value",
    "Tooltips",
  );
  await expect(page.locator("m3-search-view")).not.toHaveAttribute("open", "");
});

test("time field supports keyboard entry, validation and the trailing clock", async ({ page }) => {
  await page.goto("/components/time-pickers");
  const picker = page.locator('m3-time-picker[label="Time"]');
  const field = picker.locator("md-outlined-text-field");
  const clock = field.locator('md-icon-button[slot="trailing-icon"]');
  const input = field.locator("input");
  await input.fill("25:30");
  await expect.poll(() => picker.evaluate(el => el.checkValidity())).toBe(false);
  await input.fill("14:15");
  await expect(picker).toHaveJSProperty("value", "14:15");
  await expect.poll(() => picker.evaluate(el => el.checkValidity())).toBe(true);
  await input.press("Alt+ArrowDown");
  await expect(picker.locator("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(input).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(clock).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(picker.locator("dialog")).toBeVisible();
  await picker.getByRole("button", { name: "Cancel" }).click();
  await expect(clock).toBeFocused();
  await expect(input).toHaveValue("14:15");
  await picker.evaluate(el => { el.disabled = true; });
  await expect(clock).toHaveJSProperty("disabled", true);
});

test.describe("touch time fields", () => {
  test.use({ hasTouch: true, viewport: { width: 390, height: 844 } });
  test("the clock opens each picker from inside its field", async ({ page }) => {
    await page.goto("/components/time-pickers");
    for (const picker of await page.locator("m3-time-picker").all()) {
      const field = picker.locator("md-outlined-text-field");
      const clock = field.locator('md-icon-button[slot="trailing-icon"]');
      await clock.tap();
      await expect(picker.locator("dialog")).toBeVisible();
      await picker.getByRole("button", { name: "OK", exact: true }).tap();
      await expect(picker.locator("dialog")).toBeHidden();
      await expect(field.locator("input")).toHaveValue(await picker.evaluate(el => el.value));
    }
  });
});

test("date input and calendar modes preserve localized selections and reject invalid dates", async ({ page }) => {
  await page.goto("/components/date-pickers");
  const picker = page.locator('m3-date-picker[variant="full-screen"]');
  await picker.getByRole("button", { name: "Open Trip picker" }).click();
  const dialog = picker.locator("dialog");
  await dialog.getByRole("button", { name: "Text input mode" }).click();
  const start = dialog.getByLabel("Start date");
  const end = dialog.getByLabel("End date");
  await expect(start).toHaveValue("12/23/2026");
  await end.fill("02/30/2027");
  await dialog.getByRole("button", { name: "OK" }).click();
  await expect(dialog.getByRole("alert")).toBeVisible();
  await start.fill("12/30/2026");
  await end.fill("01/02/2027");
  await dialog.getByRole("button", { name: "Calendar mode" }).click();
  await expect(dialog.locator('[data-date="2026-12-30"]')).toHaveAttribute("aria-pressed", "true");
  await dialog.getByRole("button", { name: "Next month" }).click();
  await expect(dialog.locator('[data-date="2027-01-02"]')).toHaveAttribute("aria-pressed", "true");
  await dialog.getByRole("button", { name: "OK" }).click();
  await expect(picker).toHaveJSProperty("value", "2026-12-30");
  await expect(picker).toHaveJSProperty("endValue", "2027-01-02");
});

test("docked pickers and range fields fit small screens", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto("/components/date-pickers");
  for (const picker of await page.locator('m3-date-picker[variant="docked"]').all()) {
    await picker.locator(".launch-icon").click();
    await expect(picker.locator("dialog")).toBeVisible();
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
    await page.keyboard.press("Escape");
    await expect(picker.locator("dialog")).toBeHidden();
  }
  const range = page.locator("m3e-date-range-picker");
  await range.locator(".m3e-date-picker__mode-toggle").click();
  await expect(range.locator("input")).toHaveCount(2);
  await expect(range.locator("input").last()).toHaveValue("12/28/2026");
  await page.locator("m3e-docked-date-picker").getByRole("button", { name: "Select date" }).click();
  await expect(page.locator(".m3e-date-picker--docked")).toBeVisible();
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
});

test("date range calendar, time dial, side sheet and modal rail are interactive", async ({
  page,
}) => {
  await page.goto("/components/date-pickers");
  const date = page.locator('m3-date-picker[range][variant="docked"]');
  await date.getByRole("button", { name: "Open Travel dates picker" }).click();
  await date.locator('dialog [data-date="2026-12-24"]').click();
  await date.locator('dialog [data-date="2026-12-26"]').click();
  await date.getByRole("button", { name: "OK", exact: true }).click();
  await expect(date).toHaveJSProperty("value", "2026-12-24");
  await expect(date).toHaveJSProperty("endValue", "2026-12-26");
  await page.goto("/components/time-pickers");
  const time = page.locator("m3-time-picker[label=Time]");
  await time.getByRole("button", { name: "Open Time picker" }).click();
  await time
    .locator("dialog")
    .getByRole("radio", { name: "10 o'clock" })
    .click();
  await time
    .locator("dialog")
    .getByRole("radio", { name: "15 minutes" })
    .click();
  await time
    .locator("dialog")
    .getByRole("radio", { name: "PM", exact: true })
    .click();
  await time
    .locator("dialog")
    .getByRole("button", { name: "OK", exact: true })
    .click();
  await expect(time).toHaveJSProperty("value", "22:15");
  await page.goto("/components/side-sheets");
  await page.getByRole("button", { name: "Open side sheet" }).click();
  await expect(page.locator("#side dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.locator("#side dialog")).not.toBeVisible();
  await page.goto("/components/navigation-rail");
  await page.getByRole("button", { name: "Open rail" }).click();
  await expect(page.locator("#modal-rail dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.locator("#modal-rail dialog")).not.toBeVisible();
});

test("Expressive list and menu preserve upstream keyboard interaction", async ({
  page,
}) => {
  await page.goto("/components/lists");
  await page.locator("m3-list[segmented] m3-list-item").nth(1).click();
  await expect(
    page.locator("m3-list[segmented] m3-list-item").nth(1),
  ).toHaveAttribute("selected", "");
  await expect(
    page.locator("m3-list[segmented] m3-list-item").first(),
  ).not.toHaveAttribute("selected", "");
  await page.goto("/components/menus");
  await page.getByRole("button", { name: "Options", exact: true }).click();
  await expect(
    page.getByRole("menuitem", { name: "New document" }),
  ).toBeFocused();
  await page.keyboard.press("ArrowDown");
  await expect(page.getByRole("menuitem", { name: "Rename" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(page.locator("#expressive-menu")).toHaveJSProperty(
    "open",
    false,
  );
});

test("centered vertical sliders, full-screen dialogs and custom button groups", async ({
  page,
}) => {
  await page.goto("/");
  await page.evaluate(() => {
    const area = document.createElement("section");
    area.id = "more-controls";
    area.innerHTML = `<m3-slider id="vertical-test" centered orientation="vertical" size="m" min="0" max="100" value="50" aria-label="Balance vertical"></m3-slider><m3-button-group selection="single" required><m3-button toggle selected value="first">First</m3-button><m3-icon-button toggle label="Second" value="second">★</m3-icon-button></m3-button-group>`;
    document.body.append(area);
  });
  const slider = page.locator("#vertical-test");
  const handle = slider.getByRole("slider");
  await expect(handle).toHaveAttribute("aria-orientation", "vertical");
  await handle.focus();
  await page.keyboard.press("ArrowUp");
  await expect(slider).toHaveJSProperty("value", 51);
  const first = page.getByRole("button", { name: "First", exact: true });
  const second = page.getByRole("button", { name: "Second", exact: true });
  await second.click();
  await expect(first).toHaveAttribute("aria-pressed", "false");
  await expect(second).toHaveAttribute("aria-pressed", "true");
  await second.click();
  await expect(second).toHaveAttribute("aria-pressed", "true");
  await page.goto("/components/dialogs");
  await page.getByRole("button", { name: "Full-screen dialog" }).click();
  const dialog = page.locator("#full-dialog dialog");
  await expect(dialog).toBeVisible();
  const bounds = await dialog.boundingBox();
  expect(bounds.width).toBeLessThanOrEqual(560);
  expect(bounds.width).toBeGreaterThan(280);
  await expect(page.locator("#full-dialog .m3-dialog-close")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).not.toBeVisible();
});

test("catalog fits a compact screen", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/reference");
  await expect(page.locator("#coverage tr")).toHaveCount(37);
  const layout = await page.evaluate(() => ({
    page: document.documentElement.scrollWidth,
    viewport: window.innerWidth,
  }));
  expect(layout.page).toBeLessThanOrEqual(layout.viewport + 1);
});

test("carousel uses Compose keylines, masks and exact snap offsets across resizing", async ({
  page,
}) => {
  await page.goto("/");
  await page.evaluate(() => {
    const carousel = document.createElement("m3-carousel");
    carousel.id = "keyline-test";
    carousel.style.width = "400px";
    carousel.itemWidth = 186;
    carousel.itemSpacing = 8;
    carousel.pagination = true;
    for (let i = 0; i < 8; i++) {
      const item = document.createElement("div");
      item.textContent = `Card ${i + 1}`;
      item.style.height = "96px";
      carousel.append(item);
    }
    document.body.append(carousel);
  });
  const carousel = page.locator("#keyline-test");
  await expect(carousel).toHaveAttribute("data-keylines", "");
  const geometry = await carousel.evaluate(async (el) => {
    const { carouselItemLayout, calculateMaxScrollOffset } = await import(
      "/src/reference.js"
    );
    const expected = el.wrappers.map(
      (_, i) =>
        carouselItemLayout(
          el.keylineStrategy,
          i,
          0,
          calculateMaxScrollOffset(el.keylineStrategy, 8),
        ).size,
    );
    const actual = el.wrappers.map((item) =>
      parseFloat(item.dataset.visibleSize),
    );
    return {
      expected,
      actual,
      count: el.keylineStrategy.defaultKeylines.keylines.length,
    };
  });
  expect(geometry.count).toBeGreaterThan(4);
  expect(geometry.actual[0]).toBeGreaterThan(geometry.actual[1]);
  expect(geometry.actual[1]).toBeGreaterThan(geometry.actual[2]);
  for (let i = 0; i < geometry.actual.length; i++)
    expect(geometry.actual[i]).toBeCloseTo(geometry.expected[i], 2);
  await carousel.evaluate((el) => el.goTo(3, false));
  await expect.poll(() => carousel.evaluate((el) => el.currentItem)).toBe(3);
  await expect
    .poll(() =>
      carousel.evaluate((el) =>
        Math.abs(
          parseFloat(el.wrappers[3].dataset.visibleSize) -
            el.keylineStrategy.itemMainAxisSize,
        ),
      ),
    )
    .toBeLessThan(1);
  await carousel.evaluate((el) => {
    el.style.width = "620px";
  });
  await expect
    .poll(() => carousel.evaluate((el) => el.keylineStrategy.availableSpace))
    .toBe(620);
  await expect.poll(() => carousel.evaluate((el) => el.currentItem)).toBe(3);
});

test("Material Symbols font is actually loaded and selected Expressive metrics match tokens", async ({
  page,
}) => {
  await page.goto("/");
  const result = await page.evaluate(async () => {
    const icon = document.createElement("m3-icon");
    icon.name = "favorite";
    document.body.append(icon);
    await icon.updateComplete;
    await document.fonts.load('24px "Material Symbols Rounded"', "favorite");
    const button = document.createElement("m3-button");
    button.size = "m";
    button.textContent = "Sample";
    document.body.append(button);
    await button.updateComplete;
    const control = button.shadowRoot.querySelector("button");
    const iconButton = document.createElement("m3-icon-button");
    iconButton.size = "m";
    iconButton.width = "wide";
    iconButton.label = "Edit";
    iconButton.append(icon.cloneNode(true));
    document.body.append(iconButton);
    await iconButton.updateComplete;
    return {
      font: document.fonts.check('24px "Material Symbols Rounded"', "favorite"),
      fontFamily: getComputedStyle(icon.shadowRoot.querySelector(".symbol"))
        .fontFamily,
      height: control.getBoundingClientRect().height,
      iconWidth: iconButton.shadowRoot
        .querySelector("button")
        .getBoundingClientRect().width,
      iconHeight: iconButton.shadowRoot
        .querySelector("button")
        .getBoundingClientRect().height,
    };
  });
  expect(result.font).toBe(true);
  expect(result.fontFamily).toContain("Material Symbols Rounded");
  expect(result.height).toBeCloseTo(56, 0);
  expect(result.iconWidth).toBeCloseTo(72, 0);
  expect(result.iconHeight).toBeCloseTo(56, 0);
});

test("all reference families expose source token groups and loaded CSS selectors", async ({
  page,
}) => {
  await page.goto("/");
  const audit = await page.evaluate(async () => {
    const { referenceCatalog, componentTokenCatalog } = await import(
      "/src/reference.js"
    );
    const styleText = Array.from(document.styleSheets)
      .flatMap((sheet) => {
        try {
          return Array.from(sheet.cssRules, (rule) => rule.cssText);
        } catch {
          return [];
        }
      })
      .join("\n");
    return {
      families: Object.keys(referenceCatalog).length,
      missingTags: Object.entries(referenceCatalog).flatMap(
        ([family, component]) =>
          component.elements
            .filter((tag) => !customElements.get(tag))
            .map((tag) => `${family}/${tag}`),
      ),
      missingStyles: Object.entries(referenceCatalog).flatMap(
        ([family, component]) =>
          component.classes
            .filter((name) => !styleText.includes(`.${name}`))
            .map((name) => `${family}/${name}`),
      ),
      missingTokens: Object.entries(componentTokenCatalog).flatMap(
        ([family, tokens]) =>
          Object.entries(tokens)
            .filter(([, token]) => !token || !Object.keys(token).length)
            .map(([key]) => `${family}/${key}`),
      ),
    };
  });
  expect(audit).toEqual({
    families: 37,
    missingTags: [],
    missingStyles: [],
    missingTokens: [],
  });
});

test("all five button sizes and fifteen icon button widths match published source tokens", async ({
  page,
}) => {
  await page.goto("/");
  const mismatches = await page.evaluate(async () => {
    const { componentTokenCatalog } = await import("/src/reference.js");
    const sizes = ["xs", "s", "m", "l", "xl"];
    const buttonTokens = [
      "buttonXSmallTokens",
      "buttonSmallTokens",
      "buttonMediumTokens",
      "buttonLargeTokens",
      "buttonXLargeTokens",
    ];
    const iconTokens = [
      "xSmallIconButtonTokens",
      "smallIconButtonTokens",
      "mediumIconButtonTokens",
      "largeIconButtonTokens",
      "xLargeIconButtonTokens",
    ];
    const errors = [];
    for (let index = 0; index < sizes.length; index++) {
      const size = sizes[index],
        button = document.createElement("m3-button");
      button.size = size;
      button.textContent = "Test";
      document.body.append(button);
      await button.updateComplete;
      const expected =
        componentTokenCatalog.buttons[buttonTokens[index]].containerHeight;
      const actual = button.shadowRoot
        .querySelector("button")
        .getBoundingClientRect().height;
      if (Math.abs(actual - expected) > 1)
        errors.push({ size, expected, actual });
      button.remove();
      const tokens = componentTokenCatalog["icon-buttons"][iconTokens[index]];
      for (const width of ["narrow", "default", "wide"]) {
        const icon = document.createElement("m3-icon-button");
        icon.size = size;
        icon.width = width;
        icon.label = "Test icon";
        icon.innerHTML = '<m3-icon name="edit"></m3-icon>';
        document.body.append(icon);
        await icon.updateComplete;
        const button = icon.shadowRoot.querySelector("button"),
          rect = button.getBoundingClientRect();
        const spacing =
          tokens[`${width}LeadingSpace`] ?? tokens.uniformLeadingSpace;
        const expectedWidth = tokens.iconSize + 2 * spacing;
        if (
          Math.abs(rect.width - expectedWidth) > 1 ||
          Math.abs(rect.height - tokens.containerHeight) > 1
        )
          errors.push({
            size,
            width,
            expectedWidth,
            actualWidth: rect.width,
            expectedHeight: tokens.containerHeight,
            actualHeight: rect.height,
          });
        icon.remove();
      }
    }
    return errors;
  });
  expect(mismatches).toEqual([]);
});

test("kit fields use 4dp shapes, 8dp selected chips and 120dp scroll fields", async ({
  page,
}) => {
  await page.goto("/");
  await page.goto("/components/text-fields");
  const field = page.locator(".example-stage m3-filled-text-field").first();
  await expect(
    field.locator("m3-filled-field-core .active-indicator"),
  ).toBeHidden();
  await page.evaluate(() => {
    const field = document.createElement("m3-outlined-text-field");
    field.label = "Reference outline";
    field.id = "outline-check";
    document.body.append(field);
  });
  const outline = page.locator("#outline-check");
  await expect(
    outline.locator("m3-outlined-field-core .label.floating"),
  ).toBeAttached();
  expect(
    await outline
      .locator("m3-outlined-field-core .container-overflow")
      .evaluate((el) => getComputedStyle(el).borderTopLeftRadius),
  ).toBe("4px");
  await page.goto("/components/chips");
  const chip = page.locator(".example-stage m3-filter-chip").first();
  expect(
    await chip.evaluate((el) =>
      getComputedStyle(el)
        .getPropertyValue("--md-filter-chip-container-shape")
        .trim(),
    ),
  ).toBe("8px");
  await page.goto("/components/scroll-fields");
  const wheel = page.locator(".example-stage m3-scroll-field").first();
  await expect(wheel.locator(".wheel")).toBeVisible();
  expect(
    await wheel
      .locator(".wheel")
      .evaluate((el) => el.getBoundingClientRect().height),
  ).toBe(120);
  await wheel.getByRole("spinbutton").click();
  const input = wheel.locator("input");
  await expect(input).toBeVisible();
  await input.fill("11");
  await input.press("Enter");
  await expect(wheel).toHaveJSProperty("value", "11");
});

test("kit variants register and match the published measurements", async ({
  page,
}) => {
  await page.goto("/");
  const result = await page.evaluate(async () => {
    const area = document.createElement("div");
    area.innerHTML = `
      <m3-checkbox id="error-box" error checked></m3-checkbox>
      <m3-filter-chip id="elevated-chip" label="Elevated" elevated></m3-filter-chip>
      <m3-chip-group id="chip-scroll" layout="scroll"><m3-filter-chip label="All"></m3-filter-chip></m3-chip-group>
      <m3-divider id="subhead-divider" subhead="Recent"></m3-divider>
      <m3-list-item id="kit-item" type="button"><span slot="headline">Inbox</span></m3-list-item>
      <m3-dialog id="list-dialog" type="list"></m3-dialog>
      <m3-segmented-button-set id="segments"><md-outlined-segmented-button label="Day" selected></md-outlined-segmented-button></m3-segmented-button-set>
      <m3-avatar id="avatar" variant="monogram" monogram="A" label="Alex"></m3-avatar>
      <m3-keyboard id="keyboard" type="keypad"></m3-keyboard>
      <m3-search id="search-avatar" show-avatar><m3-avatar slot="avatar" monogram="A"></m3-avatar></m3-search>
      <m3-shape id="hex" shape="Hexagon"></m3-shape>
    `;
    document.body.append(area);
    await Promise.all(
      [...area.querySelectorAll("*")]
        .filter((el) => el.updateComplete)
        .map((el) => el.updateComplete),
    );
    const item = area.querySelector("#kit-item");
    const segments = area.querySelector("#segments md-outlined-segmented-button") || area.querySelector("#segments");
    return {
      tags: [
        "m3-chip-group",
        "m3-menu-group",
        "m3-segmented-button-set",
        "m3-avatar",
        "m3-keyboard",
      ].every((tag) => Boolean(customElements.get(tag))),
      error: area.querySelector("#error-box").hasAttribute("error"),
      elevated: area.querySelector("#elevated-chip").elevated,
      chipGroup: area.querySelector("#chip-scroll").getBoundingClientRect().height,
      subhead:
        area.querySelector("#subhead-divider").hasAttribute("has-subhead") &&
        area
          .querySelector("#subhead-divider")
          .shadowRoot.textContent.includes("Recent") &&
        !area.querySelector("m3-divider:not(#subhead-divider)")?.hasAttribute("has-subhead"),
      itemHeight: item.getBoundingClientRect().height,
      itemRadius: getComputedStyle(item).borderRadius,
      dialogType: area.querySelector("#list-dialog").type,
      segmentHeight: segments.getBoundingClientRect().height,
      avatar: area.querySelector("#avatar").getBoundingClientRect().width,
      keyboard: Boolean(area.querySelector("#keyboard").shadowRoot.querySelector("button")),
      avatarSlot: Boolean(area.querySelector("#search-avatar").shadowRoot.querySelector(".avatar")),
      hex: (await import("/src/index.js")).shapePath("Hexagon").length > 20,
    };
  });
  expect(result.tags).toBe(true);
  expect(result.error).toBe(true);
  expect(result.elevated).toBe(true);
  expect(result.chipGroup).toBe(48);
  expect(result.subhead).toBe(true);
  expect(result.itemHeight).toBeGreaterThanOrEqual(80);
  expect(result.itemRadius).toBe("4px");
  expect(result.dialogType).toBe("list");
  expect(result.segmentHeight).toBeGreaterThanOrEqual(36);
  expect(result.avatar).toBe(40);
  expect(result.keyboard).toBe(true);
  expect(result.avatarSlot).toBe(true);
  expect(result.hex).toBe(true);
});

test("kit app bars, cards and FABs match published measurements", async ({
  page,
}) => {
  await page.goto("/");
  const result = await page.evaluate(async () => {
    const area = document.createElement("div");
    area.style.width = "412px";
    area.innerHTML = `
      <m3-top-app-bar id="search-bar" variant="search">
        <m3-search slot="title" label="Search" placeholder="Search"></m3-search>
      </m3-top-app-bar>
      <m3-top-app-bar id="medium-bar" variant="medium">
        <m3-icon-button slot="navigationIcon" label="Back"><m3-icon name="arrow_back"></m3-icon></m3-icon-button>
        <span slot="title">Explore</span>
        <m3-icon-button slot="actionItems" label="Search"><m3-icon name="search"></m3-icon></m3-icon-button>
      </m3-top-app-bar>
      <m3-top-app-bar id="large-bar" variant="large">
        <m3-icon-button slot="navigationIcon" label="Back"><m3-icon name="arrow_back"></m3-icon></m3-icon-button>
        <span slot="title">Collections</span>
        <m3-icon-button slot="actionItems" label="Search"><m3-icon name="search"></m3-icon></m3-icon-button>
      </m3-top-app-bar>
      <m3-filled-card id="media-card" style="width:260px">
        <div class="sample-photo" id="media" style="height:80px;background:#ccc"></div>
        <strong>Title</strong>
      </m3-filled-card>
      <m3-fab id="fab-xs" size="xs"><m3-icon name="add"></m3-icon></m3-fab>
    `;
    document.body.append(area);
    await Promise.all(
      [...area.querySelectorAll("*")]
        .filter((el) => el.updateComplete)
        .map((el) => el.updateComplete),
    );
    const card = area.querySelector("#media-card");
    const media = area.querySelector("#media");
    const cardBox = card.getBoundingClientRect();
    const mediaBox = media.getBoundingClientRect();
    const fab = area
      .querySelector("#fab-xs")
      .shadowRoot.querySelector("button")
      .getBoundingClientRect();
    return {
      search: Math.round(area.querySelector("#search-bar").getBoundingClientRect().height),
      medium: Math.round(area.querySelector("#medium-bar").getBoundingClientRect().height),
      large: Math.round(area.querySelector("#large-bar").getBoundingClientRect().height),
      cardPad: getComputedStyle(card).padding,
      mediaInset: {
        left: Math.round(mediaBox.left - cardBox.left),
        top: Math.round(mediaBox.top - cardBox.top),
        right: Math.round(cardBox.right - mediaBox.right),
      },
      fab: [Math.round(fab.width), Math.round(fab.height)],
    };
  });
  expect(result.search).toBe(64);
  expect(result.medium).toBe(112);
  expect(result.large).toBe(120);
  expect(result.cardPad).toBe("16px");
  expect(result.mediaInset).toEqual({ left: 0, top: 0, right: 0 });
  expect(result.fab).toEqual([56, 56]);
});

test("kit accordion, swipe rows and subhead dividers match published heights", async ({
  page,
}) => {
  await page.goto("/");
  const result = await page.evaluate(async () => {
    const area = document.createElement("div");
    area.innerHTML = `
      <m3-list-item id="accordion" type="button" expandable>
        <span slot="headline">Travel plans</span>
        <div slot="expanded-content">Details</div>
      </m3-list-item>
      <m3-list-item id="swipe" type="button" swipeable>
        <span slot="headline">New message</span>
      </m3-list-item>
      <m3-divider id="subhead" subhead="Recent"></m3-divider>
    `;
    document.body.append(area);
    await Promise.all(
      [...area.querySelectorAll("*")]
        .filter((el) => el.updateComplete)
        .map((el) => el.updateComplete),
    );
    return {
      accordion: Math.round(area.querySelector("#accordion").getBoundingClientRect().height),
      swipe: Math.round(area.querySelector("#swipe").getBoundingClientRect().height),
      divider: Math.round(area.querySelector("#subhead").getBoundingClientRect().height),
    };
  });
  expect(result.accordion).toBe(52);
  expect(result.swipe).toBe(52);
  expect(result.divider).toBe(25);
});

test("kit interaction states cover search, slider, swipe, drag, rail, menu, and split trailing", async ({
  page,
}) => {
  await page.goto("/");
  await page.evaluate(async () => {
    const area = document.createElement("div");
    area.id = "state-audit";
    area.style.cssText = "display:grid;gap:16px;padding:24px;width:360px";
    area.innerHTML = `
      <m3-search id="search" label="Search" placeholder="Search"></m3-search>
      <m3-slider id="slider" value="50" aria-label="Value"></m3-slider>
      <m3-list-item id="swipe" type="button" swipeable>
        <span slot="headline">New message</span>
        <m3-button slot="reveal-actions" variant="tonal">Archive</m3-button>
      </m3-list-item>
      <m3-list-item id="drag-item" type="button" dragged>
        <span slot="headline">Inbox</span>
      </m3-list-item>
      <m3-assist-chip id="drag-chip" label="Dragged" dragged></m3-assist-chip>
      <m3-navigation-item id="rail-item">
        <span slot="icon">H</span>
        Home
      </m3-navigation-item>
      <m3-menu-item id="menu-active" active>Active item</m3-menu-item>
      <m3-split-button id="split" label="Create">
        <md-menu-item slot="menu">New note</md-menu-item>
      </m3-split-button>
    `;
    document.body.append(area);
    await Promise.all(
      [...area.querySelectorAll("*")]
        .filter((el) => el.updateComplete)
        .map((el) => el.updateComplete),
    );
  });

  const search = page.locator("#search");
  await search.hover();
  await expect
    .poll(() =>
      search.evaluate((el) =>
        getComputedStyle(el.shadowRoot.querySelector(".field"), "::after").opacity,
      ),
    )
    .toBe("0.08");
  await page.mouse.down();
  await expect
    .poll(() =>
      search.evaluate((el) =>
        getComputedStyle(el.shadowRoot.querySelector(".field"), "::after").opacity,
      ),
    )
    .toBe("0.1");
  await page.mouse.up();

  const slider = page.locator("#slider");
  await slider.locator(".m3e-slider__thumb").hover();
  expect(
    await slider.evaluate((el) =>
      getComputedStyle(el.querySelector(".m3e-slider__handle"), "::after").content,
    ),
  ).toBe('""');

  const swipe = page.locator("#swipe");
  const box = await swipe.boundingBox();
  await page.mouse.move(box.x + 80, box.y + 26);
  await page.mouse.down();
  await page.mouse.move(box.x + 50, box.y + 26, { steps: 6 });
  await expect(swipe).toHaveAttribute("swipe-state", /initiate|action/);
  await page.mouse.move(box.x + 20, box.y + 26, { steps: 8 });
  await expect(swipe).toHaveAttribute("swipe-state", "action");
  await page.mouse.up();
  await expect(swipe).toHaveAttribute("revealed", "");
  await expect(swipe).toHaveAttribute("swipe-state", "revealed");

  expect(
    await page.locator("#drag-item").evaluate((el) => ({
      height: Math.round(el.getBoundingClientRect().height),
      layer: getComputedStyle(el, "::after").opacity,
    })),
  ).toEqual({ height: 76, layer: "0.16" });
  expect(
    await page.locator("#drag-chip").evaluate(
      (el) => getComputedStyle(el, "::after").opacity,
    ),
  ).toBe("0.16");

  const rail = page.locator("#rail-item");
  await rail.locator("button").hover();
  await expect
    .poll(() =>
      rail.evaluate((el) =>
        getComputedStyle(el.shadowRoot.querySelector(".icon"), "::after").opacity,
      ),
    )
    .toBe("0.08");
  expect(
    await rail.evaluate((el) => {
      const icon = el.shadowRoot.querySelector(".icon").getBoundingClientRect();
      const button = el.shadowRoot.querySelector("button").getBoundingClientRect();
      return {
        iconWidth: Math.round(icon.width),
        iconHeight: Math.round(icon.height),
        coversLabel: icon.height >= button.height - 1,
      };
    }),
  ).toEqual({ iconWidth: 56, iconHeight: 32, coversLabel: false });
  expect(
    await rail.evaluate((el) =>
      [...el.shadowRoot.adoptedStyleSheets]
        .flatMap((sheet) => [...sheet.cssRules].map((rule) => rule.cssText))
        .join("\n"),
    ),
  ).toContain("focus-visible");

  expect(
    await page.locator("#menu-active").evaluate(
      (el) => getComputedStyle(el, "::after").opacity,
    ),
  ).toBe("0.08");

  await page.locator("#split").getByRole("button", { name: "More options" }).click();
  await expect(
    page.locator("#split").getByRole("button", { name: "More options" }),
  ).toHaveAttribute("aria-expanded", "true");
  expect(
    await page.locator("#split").evaluate((el) => {
      const trailing = el.shadowRoot.querySelector(".m3e-split-button__trailing");
      return getComputedStyle(trailing).backgroundImage;
    }),
  ).toContain("linear-gradient");
});
