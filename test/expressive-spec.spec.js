import { test, expect } from "@playwright/test";
import {
  componentTokenCatalog,
  referenceSystemTokens,
} from "../src/component-tokens.js";

test.use({ reducedMotion: "reduce" });

async function fixture(page, markup) {
  await page.goto("/");
  await page.evaluate((markup) => {
    document.body.innerHTML =
      '<main id="audit" style="display:grid;gap:24px;padding:24px;max-width:800px">' +
      markup +
      "</main>";
  }, markup);
  await page.evaluate(() => document.fonts.ready);
}
const sizes = ["xs", "s", "m", "l", "xl"];
const heights = [32, 40, 56, 96, 136];

test("button and icon button configuration matrix matches reference geometry, color and disabled/selected states in both themes", async ({
  page,
}) => {
  await fixture(page, "");
  const result = await page.evaluate(async () => {
    const mismatches = [];
    let count = 0;
    for (const theme of ["light", "dark"]) {
      document.documentElement.dataset.m3Theme = theme;
      for (const type of ["button", "icon-button"]) {
        const variants =
          type === "button"
            ? ["filled", "tonal", "outlined", "elevated", "text"]
            : ["filled", "tonal", "outlined", "standard"];
        const widths =
          type === "button" ? ["default"] : ["narrow", "default", "wide"];
        for (const size of ["xs", "s", "m", "l", "xl"])
          for (const variant of variants)
            for (const width of widths)
              for (const shape of ["round", "square"])
                for (const state of [
                  "enabled",
                  "disabled",
                  "unselected",
                  "selected",
                  "disabled-selected",
                ]) {
                  const component = document.createElement("m3-" + type);
                  const reference = document.createElement("button");
                  Object.assign(component, {
                    size,
                    variant,
                    shape,
                    disabled: state.includes("disabled"),
                    toggle: state.includes("selected"),
                    selected:
                      state === "selected" || state === "disabled-selected",
                  });
                  if (type === "icon-button") {
                    component.width = width;
                    component.innerHTML = '<m3-icon name="favorite"></m3-icon>';
                    reference.innerHTML =
                      '<span class="m3e-icon">favorite</span>';
                    component.label = "Favorite";
                  } else {
                    component.innerHTML =
                      '<m3-icon slot="icon" name="favorite"></m3-icon>Favorite';
                    reference.innerHTML =
                      '<span class="m3e-icon">favorite</span>Favorite';
                  }
                  reference.className = [
                    "m3e-" + type,
                    "m3e-" + type + "--" + variant,
                    "m3e-" + type + "--size-" + size,
                    shape === "square" ? "m3e-" + type + "--square" : "",
                    width === "default"
                      ? ""
                      : "m3e-icon-button--width-" + width,
                  ].join(" ");
                  reference.disabled = component.disabled;
                  if (component.toggle)
                    reference.setAttribute(
                      "aria-pressed",
                      String(component.selected),
                    );
                  const row = document.createElement("div");
                  row.style.cssText =
                    "display:flex;align-items:center;gap:16px";
                  row.append(component, reference);
                  document.querySelector("#audit").append(row);
                  await component.updateComplete;
                  await component.querySelector("m3-icon").updateComplete;
                  const actual = component.shadowRoot.querySelector("button");
                  const a = getComputedStyle(actual),
                    b = getComputedStyle(reference);
                  for (const property of [
                    "backgroundColor",
                    "color",
                    "borderTopLeftRadius",
                    "fontSize",
                    "fontWeight",
                    "paddingInlineStart",
                    "paddingInlineEnd",
                    "boxShadow",
                    "opacity",
                  ]) {
                    if (a[property] !== b[property])
                      mismatches.push({
                        theme,
                        type,
                        size,
                        variant,
                        width,
                        shape,
                        state,
                        property,
                        actual: a[property],
                        expected: b[property],
                      });
                  }
                  if (
                    Math.abs(actual.offsetWidth - reference.offsetWidth) > 1 ||
                    Math.abs(actual.offsetHeight - reference.offsetHeight) > 1
                  )
                    mismatches.push({
                      theme,
                      type,
                      size,
                      variant,
                      width,
                      shape,
                      state,
                      actual: [actual.offsetWidth, actual.offsetHeight],
                      expected: [reference.offsetWidth, reference.offsetHeight],
                    });
                  count++;
                  row.remove();
                }
      }
    }
    return { count, mismatches };
  });
  expect(result.count).toBe(1700);
  expect(
    result.mismatches.slice(0, 20),
    JSON.stringify(result.mismatches.slice(0, 20)),
  ).toEqual([]);
});

test("action interaction layers and keyboard focus use Material state tokens", async ({
  page,
  browserName,
}) => {
  await fixture(
    page,
    '<m3-button id="button" toggle>Toggle</m3-button><m3-icon-button id="icon" label="Favorite" toggle><m3-icon name="favorite"></m3-icon></m3-icon-button>',
  );
  for (const selector of ["#button", "#icon"]) {
    const button = page.locator(selector).locator("button");
    await button.hover();
    const opacity = () =>
      button.evaluate((el) =>
        parseFloat(
          getComputedStyle(el, "::before").getPropertyValue(
            "--_m3e-state-layer-opacity",
          ),
        ),
      );
    await expect
      .poll(opacity)
      .toBe(referenceSystemTokens.state.hoverStateLayerOpacity);
    await page.mouse.down();
    await expect(button).toHaveAttribute("data-pressed", "");
    await page.mouse.up();
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await page.mouse.move(0, 0);
    // Safari's default Tab order skips buttons unless Full Keyboard Access is on.
    if (browserName === "webkit") {
      await button.focus();
      await page.keyboard.press("ArrowRight");
    } else {
      await page.keyboard.press("Tab");
      await page.keyboard.press("Shift+Tab");
    }
    await expect(button).toBeFocused();
    await expect
      .poll(opacity)
      .toBe(referenceSystemTokens.state.focusStateLayerOpacity);
    expect(
      await button.evaluate((el) => getComputedStyle(el).outlineWidth),
    ).toBe("3px");
    await page.keyboard.press("Space");
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await page.locator(selector).evaluate((el) => (el.disabled = true));
    await expect(button).toBeDisabled();
  }
});

test("split button variants have source trailing icon, padding and height measurements", async ({
  page,
}) => {
  await fixture(page, "");
  const values = await page.evaluate(async () => {
    const data = [];
    for (const size of ["xs", "s", "m", "l", "xl"]) {
      for (const variant of ["filled", "tonal", "outlined", "elevated"]) {
        const el = document.createElement("m3-split-button");
        Object.assign(el, { size, variant });
        document.querySelector("#audit").append(el);
        await el.updateComplete;
        const [a, b] = el.shadowRoot.querySelectorAll(
          ".m3e-split-button > button",
        );
        data.push({
          size,
          variant,
          height: a.offsetHeight,
          trailing: b.offsetWidth,
          icon: parseFloat(getComputedStyle(b.firstElementChild).fontSize),
          gap: parseFloat(getComputedStyle(a.parentElement).gap),
        });
        el.remove();
      }
    }
    return data;
  });
  for (const value of values) {
    const i = sizes.indexOf(value.size);
    const token =
      componentTokenCatalog["split-button"][
        [
          "splitButtonXSmallTokens",
          "splitButtonSmallTokens",
          "splitButtonMediumTokens",
          "splitButtonLargeTokens",
          "splitButtonXLargeTokens",
        ][i]
      ];
    expect(value.height).toBe(heights[i]);
    expect(value.icon).toBe(token.trailingIconSize);
    expect(value.trailing).toBeCloseTo(
      token.trailingIconSize +
        token.trailingButtonLeadingSpace +
        token.trailingButtonTrailingSpace,
      0,
    );
    expect(value.gap).toBe(token.betweenSpace);
  }
});

test("FAB and extended FAB sizes and Material Symbols agree with source tokens", async ({
  page,
}) => {
  await fixture(page, "");
  const dimensions = await page.evaluate(async () => {
    const rows = [];
    for (const type of ["fab", "extended-fab"])
      for (const size of ["s", "m", "l"])
        for (const variant of [
          "primary-container",
          "secondary-container",
          "tertiary-container",
          "primary",
          "secondary",
          "tertiary",
          "surface",
        ]) {
          const el = document.createElement("m3-" + type);
          Object.assign(el, { size, variant });
          el.innerHTML =
            '<m3-icon slot="icon" name="add"></m3-icon>' +
            (type === "extended-fab" ? "Create" : "");
          document.querySelector("#audit").append(el);
          await el.updateComplete;
          await el.querySelector("m3-icon").updateComplete;
          const button = el.shadowRoot.querySelector("button");
          rows.push({
            type,
            size,
            variant,
            height: button.offsetHeight,
            width: button.offsetWidth,
            icon: el.querySelector("m3-icon").offsetWidth,
          });
          el.remove();
        }
    return rows;
  });
  for (const row of dimensions) {
    const expected = { s: 56, m: 80, l: 96 }[row.size];
    expect(row.height, JSON.stringify(row)).toBe(expected);
    if (row.type === "fab") expect(row.width).toBe(expected);
    expect(row.icon).toBe({ s: 24, m: 28, l: 36 }[row.size]);
  }
});

test("button groups expand on press, conserve width, and support required single selection", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await fixture(
    page,
    '<m3-button-group selection="single" required><button>First</button><button>Second</button><button>Third</button></m3-button-group>',
  );
  const group = page.locator("m3-button-group");
  const second = group.getByRole("button", { name: "Second" });
  await expect(second).toBeVisible();
  await group.evaluate(async (element) => {
    await customElements.whenDefined(element.localName);
    await element.updateComplete;
    await document.fonts.ready;
  });
  const widths = () =>
    group
      .locator("button")
      .evaluateAll((items) =>
        items.map((item) => item.getBoundingClientRect().width),
      );
  const rest = await widths();
  await second.hover();
  await page.mouse.down();
  await expect
    .poll(async () => (await widths())[1])
    .toBeGreaterThan(rest[1] + 2);
  const pressed = await widths();
  expect(
    Math.abs(
      pressed.reduce((a, b) => a + b, 0) - rest.reduce((a, b) => a + b, 0),
    ),
  ).toBeLessThan(2);
  await page.mouse.up();
  await expect(second).toHaveAttribute("aria-pressed", "true");
  await expect
    .poll(async () => Math.abs((await widths())[1] - rest[1]))
    .toBeLessThan(1);
});

test("native radio, checkbox, switch, segmented controls expose distinct selection, disabled and error states", async ({
  page,
}) => {
  await fixture(
    page,
    `
    <m3e-checkbox id="check" indeterminate>Checkbox</m3e-checkbox>
    <m3e-checkbox id="error" invalid checked disabled>Invalid</m3e-checkbox>
    <fieldset class="m3e-radio-group">
      <label class="m3e-radio-button"><input class="m3e-radio-button__input" type="radio" name="r" checked><span class="m3e-radio-button__icon"></span><span class="m3e-radio-button__state"></span>One</label>
      <label class="m3e-radio-button"><input class="m3e-radio-button__input" type="radio" name="r"><span class="m3e-radio-button__icon"></span><span class="m3e-radio-button__state"></span>Two</label>
    </fieldset>
    <label class="m3e-switch"><input class="m3e-switch__input" type="checkbox" role="switch" aria-label="Wi-Fi"><span class="m3e-switch__track"><span class="m3e-switch__handle"></span></span></label>
    <m3e-button-group variant="connected" selection-mode="multiple" label="Segments"><m3e-button-group-item value="a">Alpha</m3e-button-group-item><m3e-button-group-item value="b">Beta</m3e-button-group-item></m3e-button-group>
  `,
  );
  const check = page.locator("#check input");
  await expect(check).toHaveJSProperty("indeterminate", true);
  await check.press("Space");
  await expect(check).toBeChecked();
  await expect(check).toHaveJSProperty("indeterminate", false);
  await expect(page.locator("#error input")).toBeDisabled();
  await page.getByRole("radio", { name: "Two" }).check();
  await expect(page.getByRole("radio", { name: "One" })).not.toBeChecked();
  await page.getByRole("switch").press("Space");
  await expect(page.getByRole("switch")).toBeChecked();
  await page.getByRole("button", { name: "Alpha" }).click();
  await page.getByRole("button", { name: "Beta" }).click();
  await expect(page.getByRole("button", { name: "Alpha" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await expect(page.getByRole("button", { name: "Beta" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  const track = page.locator(".m3e-switch__track");
  expect(
    await track.evaluate((el) => [el.offsetWidth, el.offsetHeight]),
  ).toEqual([52, 32]);
});

test("all carousel keyline variations preserve focal position at each resize, including RTL and vertical", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await fixture(page, "");
  const failures = await page.evaluate(async () => {
    const errors = [];
    for (const layout of [
      "multi-browse",
      "uncontained",
      "hero",
      "centered-hero",
      "full-screen",
    ]) {
      for (const vertical of [false, true]) {
        const el = document.createElement("m3-carousel");
        el.variant = layout;
        el.vertical = vertical;
        el.dir = "rtl";
        el.style.cssText = "width:600px;--m3-carousel-height:350px";
        el.innerHTML = Array.from(
          { length: 12 },
          (_, i) =>
            `<div style="height:140px;background:rebeccapurple">Item ${i}</div>`,
        ).join("");
        document.querySelector("#audit").append(el);
        await el.updateComplete;
        el.measure();
        el.goTo(4, false);
        const before = el.currentItem;
        el.style.width = "420px";
        el.style.setProperty("--m3-carousel-height", "280px");
        el.measure(true);
        if (
          before !== el.currentItem ||
          Math.abs(el.position() - el.rests[before]) > 1.5
        )
          errors.push({
            layout,
            vertical,
            before,
            after: el.currentItem,
            position: el.position(),
            rest: el.rests[before],
          });
        el.remove();
      }
    }
    return errors;
  });
  expect(failures).toEqual([]);
});

test("connected icon groups keep the intrinsic button size and two-pixel spacing", async ({
  page,
}) => {
  await fixture(
    page,
    '<m3-button-group connected size="xs"><m3-icon-button label="A"><m3-icon name="format_bold"></m3-icon></m3-icon-button><m3-icon-button label="B"><m3-icon name="format_italic"></m3-icon></m3-icon-button><m3-icon-button label="C"><m3-icon name="format_underlined"></m3-icon></m3-icon-button></m3-button-group>',
  );
  const dimensions = await page
    .locator("#audit m3-icon-button")
    .evaluateAll((items) =>
      items.map((host) => {
        const rect = host.shadowRoot
          .querySelector("button")
          .getBoundingClientRect();
        return { width: rect.width, left: rect.left, right: rect.right };
      }),
    );
  expect(dimensions.map((item) => item.width)).toEqual([32, 32, 32]);
  expect(
    dimensions
      .slice(1)
      .map((item, index) => item.left - dimensions[index].right),
  ).toEqual([2, 2]);
});

test("time dialogs preserve Expressive typography and fit narrow viewports", async ({ page }) => {
  await page.setViewportSize({ width: 1031, height: 828 });
  await page.goto("/components/time-pickers");
  const picker = page.locator('m3-time-picker[label="Horizontal"]');
  await picker.getByRole("button", { name: "Open Horizontal picker" }).click();
  const dialog = picker.locator("dialog");
  const dial = dialog.locator("m3e-time-picker");
  await expect(dial).toHaveAttribute("layout", "horizontal");
  await page.setViewportSize({ width: 320, height: 828 });
  await expect(dial).toHaveAttribute("layout", "vertical");
  await expect(dialog.locator(".m3e-time-picker__selector").first()).toHaveCSS("font-size", "57px");
  await expect.poll(() => dialog.evaluate(el => el.scrollWidth - el.clientWidth)).toBe(0);
  await dialog.getByRole("button", { name: "Toggle input picker" }).click();
  await expect(dialog.locator(".m3e-time-input__input").first()).toHaveCSS("font-size", "57px");
  await expect.poll(() => dialog.evaluate(el => el.scrollWidth - el.clientWidth)).toBe(0);
});

test("reference time picker labels are positioned inside the clock dial", async ({
  page,
}) => {
  await fixture(
    page,
    '<m3e-time-picker vibrant hour="9" minute="30" hour-cycle="12" layout="vertical"></m3e-time-picker>',
  );
  const dial = page.locator(".m3e-time-picker__dial");
  await expect(dial).toBeVisible();
  const metrics = await dial.evaluate((el) => {
    const bounds = el.getBoundingClientRect();
    return [
      ...el.querySelectorAll(
        ".m3e-time-picker__face[data-active][role=radiogroup] .m3e-time-picker__label",
      ),
    ].map((label) => {
      const b = label.getBoundingClientRect();
      return {
        position: getComputedStyle(label).position,
        centerInside:
          b.left + b.width / 2 >= bounds.left &&
          b.right - b.width / 2 <= bounds.right &&
          b.top + b.height / 2 >= bounds.top &&
          b.bottom - b.height / 2 <= bounds.bottom,
      };
    });
  });
  expect(metrics).toHaveLength(12);
  expect(
    metrics.every((item) => item.position === "absolute" && item.centerInside),
  ).toBe(true);
});

test("sheet, snackbar and FAB menu transitions honor reduced motion", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await fixture(
    page,
    "<m3-side-sheet modal><p>Details</p></m3-side-sheet><m3-bottom-sheet><p>Details</p></m3-bottom-sheet><m3-snackbar></m3-snackbar><m3-fab-menu><button>Share</button></m3-fab-menu>",
  );
  const selectors = [
    "m3-side-sheet dialog",
    "m3-bottom-sheet dialog",
    "m3-snackbar .bar",
    "m3-fab-menu .actions",
  ];
  for (const selector of selectors)
    expect(
      await page.locator(selector).evaluate((el) =>
        getComputedStyle(el)
          .transitionDuration.split(",")
          .some((s) => parseFloat(s) > 0),
      ),
    ).toBe(true);
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const selector of selectors)
    expect(
      await page.locator(selector).evaluate((el) =>
        getComputedStyle(el)
          .transitionDuration.split(",")
          .every((s) => parseFloat(s) === 0),
      ),
    ).toBe(true);
});

test("extended FAB scroll collapse retains its icon geometry and toggle icons return to their initial fill", async ({
  page,
}) => {
  await fixture(
    page,
    '<div id="scroll-fab" style="height:100px;overflow:auto"><div style="height:400px">Content</div></div><m3-extended-fab scroll-collapse scroll-target="scroll-fab"><m3-icon slot="icon" name="edit"></m3-icon>Compose</m3-extended-fab><m3-icon-button toggle label="Save"><m3-icon name="favorite"></m3-icon></m3-icon-button>',
  );
  const fab = page.locator("#audit m3-extended-fab");
  const button = fab.locator("button");
  const initialWidth = await button.evaluate((el) => el.offsetWidth);
  await page.locator("#scroll-fab").evaluate((el) => (el.scrollTop = 50));
  await expect(fab).toHaveAttribute("collapsed", "");
  await expect.poll(() => button.evaluate((el) => el.offsetWidth)).toBe(56);
  await page
    .locator("#scroll-fab")
    .evaluate((el) => (el.scrollTop = el.scrollHeight));
  await expect(fab).not.toHaveAttribute("collapsed", "");
  await expect
    .poll(() => button.evaluate((el) => el.offsetWidth))
    .toBe(initialWidth);
  const toggle = page.locator("#audit m3-icon-button");
  await toggle.locator("button").click();
  await expect(toggle.locator("m3-icon")).toHaveAttribute("filled", "");
  await toggle.locator("button").click();
  await expect(toggle.locator("m3-icon")).not.toHaveAttribute("filled", "");
});

test("multi-aspect carousel, show-all, and reduced-motion equal sizing", async ({
  page,
}) => {
  await fixture(
    page,
    '<m3-carousel variant="uncontained-multi-aspect" item-width="120" show-all style="width:360px"><div aspect-ratio="1/1" style="height:100px">A</div><div aspect-ratio="2/1">B</div><div aspect-ratio="3/4">C</div></m3-carousel><m3-carousel id="reduced" item-width="120" style="width:360px"><div style="height:100px">One</div><div>Two</div><div>Three</div></m3-carousel>',
  );
  const carousel = page.locator("#audit m3-carousel").first();
  const sizes = await carousel.evaluate((el) =>
    el.wrappers.map((item) => item.offsetWidth),
  );
  expect(sizes).toEqual([120, 240, 90]);
  await carousel.getByRole("button", { name: "Show all" }).click();
  await expect(carousel).toHaveAttribute("all-visible", "");
  await carousel.getByRole("button", { name: "Show carousel" }).click();
  await expect(carousel).not.toHaveAttribute("all-visible", "");
  const reduced = page.locator("#reduced");
  await expect(reduced).not.toHaveAttribute("data-keylines", "");
  expect(
    await reduced.evaluate((el) => el.wrappers.map((item) => item.offsetWidth)),
  ).toEqual([120, 120, 120]);
});

test("side sheet detached layout, back event and action bar", async ({
  page,
}) => {
  await fixture(
    page,
    '<m3-side-sheet modal detached divider back-button label="Filters"><p>Details</p><m3-button slot="actions">Apply</m3-button></m3-side-sheet>',
  );
  const sheet = page.locator("#audit m3-side-sheet");
  await sheet.evaluate((el) => {
    el.addEventListener("back", () => (el.dataset.back = "true"));
    el.show();
  });
  await expect(sheet.locator("dialog")).toBeVisible();
  const rect = await sheet.locator("dialog").evaluate((el) => ({
    right: innerWidth - el.getBoundingClientRect().right,
    top: el.getBoundingClientRect().top,
  }));
  expect(rect.right).toBeCloseTo(16, 0);
  expect(rect.top).toBeCloseTo(16, 0);
  await sheet.getByRole("button", { name: "Back" }).click();
  await expect(sheet).toHaveAttribute("data-back", "true");
  await expect(sheet.locator(".actions")).toBeVisible();
});

test("expandable list content and overflow toolbar expose controls", async ({
  page,
}) => {
  await fixture(
    page,
    '<m3-list><m3-list-item type="button" expandable swipeable>Document<span slot="expanded-content">Details</span><m3-button slot="reveal-actions">Archive</m3-button></m3-list-item></m3-list><m3-toolbar docked overflow style="width:200px"><m3-icon-button label="Edit"><m3-icon name="edit"></m3-icon></m3-icon-button><m3-icon-button label="Share"><m3-icon name="share"></m3-icon></m3-icon-button><m3-icon-button label="Delete"><m3-icon name="delete"></m3-icon></m3-icon-button></m3-toolbar>',
  );
  const list = page.locator("#audit m3-list-item");
  await list.getByRole("button", { name: "Expand", exact: true }).click();
  await expect(list).toHaveAttribute("expanded", "");
  await expect(list.locator(".expand-panel")).not.toHaveAttribute("inert", "");
  await list.getByRole("button", { name: "More actions", exact: true }).click();
  await expect(list).toHaveAttribute("revealed", "");
  const bar = page.locator("#audit m3-toolbar");
  await expect
    .poll(() => bar.evaluate((el) => el.overflowItems.length))
    .toBeGreaterThan(0);
  await bar.getByRole("button", { name: "More actions", exact: true }).click();
  await expect(bar.locator("md-menu")).toHaveJSProperty("open", true);
});

test("compatibility button group presents hidden actions in its overflow menu", async ({
  page,
}) => {
  await fixture(
    page,
    '<m3-button-group overflow selection="single" style="width:190px"><m3-button toggle value="first">First</m3-button><m3-button toggle value="second">Second</m3-button><m3-button toggle value="third">Third</m3-button></m3-button-group>',
  );
  const group = page.locator("#audit m3-button-group");
  await expect
    .poll(() => group.evaluate((el) => el.overflowItems.length))
    .toBeGreaterThan(0);
  await group
    .getByRole("button", { name: "More options", exact: true })
    .click();
  await expect(group.locator("md-menu")).toHaveJSProperty("open", true);
  const item = group.getByRole("menuitem", { name: "Third", exact: true });
  await item.click();
  await expect(group.locator('m3-button[value="third"]')).toHaveAttribute(
    "selected",
    "",
  );
});

test("FAB container transform preserves measured endpoints and returns focus", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await fixture(page, '<div style="position:relative;width:360px;height:300px"><m3-fab id="origin" label="Compose" transform-target="destination" style="position:absolute;right:16px;bottom:16px"><m3-icon name="edit"></m3-icon></m3-fab><section hidden id="destination" style="position:absolute;inset:0;border-radius:24px;background:var(--md-sys-color-surface-container)"><button onclick="document.getElementById(\'origin\').restore()">Back</button></section></div>');
  const fab = page.locator("#origin");
  await fab.click();
  const overlay = page.locator("[data-m3-fab-transform]");
  await expect(overlay).toBeAttached();
  const middle = await overlay.evaluate((element) => {
    const animation = element.getAnimations()[0];
    animation.pause();
    animation.currentTime = animation.effect.getTiming().duration * 0.2;
    const rect = element.getBoundingClientRect();
    animation.play();
    return rect.width;
  });
  expect(middle).toBeGreaterThan(56);
  expect(middle).toBeLessThan(360);
  await expect(overlay).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Back" })).toBeFocused();
  await page.getByRole("button", { name: "Back" }).click();
  await expect(page.locator("#destination")).toBeHidden();
  await expect(fab.getByRole("button")).toBeFocused();
  await page.emulateMedia({ reducedMotion: "reduce" });
  await fab.click();
  await expect(page.locator("#destination")).toBeVisible();
  await expect(overlay).toHaveCount(0);
});

test("FAB menu converges from medium and large triggers to the 56dp close control", async ({ page }) => {
  await fixture(page, '<m3-fab-menu size="large"><button>Share</button><button>Copy</button></m3-fab-menu>');
  const menu = page.locator("m3-fab-menu");
  const toggle = menu.locator(".close");
  expect((await toggle.boundingBox()).width).toBe(96);
  await toggle.click();
  expect((await toggle.boundingBox()).width).toBe(56);
  await expect(menu.getByRole("menuitem", { name: "Copy" })).toBeVisible();
  await page.keyboard.press("Escape");
  expect((await toggle.boundingBox()).width).toBe(96);
});

test("connected field corners follow the writing direction and a lone field keeps its normal shape", async ({ page }) => {
  await fixture(page, '<m3-text-field-group horizontal dir="rtl"><m3-filled-text-field label="First"></m3-filled-text-field><m3-filled-text-field label="Last"></m3-filled-text-field></m3-text-field-group><m3-text-field-group horizontal><m3-filled-text-field label="Only"></m3-filled-text-field></m3-text-field-group>');
  const shapes = await page.locator("m3-filled-text-field").evaluateAll(fields => fields.map(field => {
    const style = getComputedStyle(field.shadowRoot.querySelector("m3-filled-field-core").shadowRoot.querySelector(".container-overflow"));
    return [style.borderTopLeftRadius, style.borderTopRightRadius, style.borderBottomRightRadius, style.borderBottomLeftRadius].join(" ");
  }));
  expect(shapes).toEqual(["4px 12px 12px 4px", "12px 4px 4px 12px", "12px 12px 12px 12px"]);
});

test("finite scroll field resists overscroll and springs back without changing the boundary value", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await fixture(page, '<m3-scroll-field min="0" max="5" value="0"></m3-scroll-field>');
  const field = page.locator("m3-scroll-field");
  const wheel = field.locator(".wheel");
  const rect = await wheel.boundingBox();
  const geometry = await field.evaluate(el => {
    const center = el.shadowRoot.querySelector(".current").getBoundingClientRect();
    const after = el.shadowRoot.querySelector(".current").nextElementSibling.getBoundingClientRect();
    return [center.height, after.top - center.top];
  });
  expect(geometry).toEqual([52, 52]);
  await page.mouse.move(rect.x + rect.width / 2, rect.y + rect.height / 2);
  await page.mouse.down();
  await page.mouse.move(rect.x + rect.width / 2, rect.y + rect.height / 2 + 120, { steps: 5 });
  const offset = await field.evaluate(el => el.wheelOffset);
  expect(offset).toBeGreaterThan(0);
  expect(offset).toBeLessThan(52);
  expect(await field.evaluate(el => el.value)).toBe("0");
  await page.mouse.up();
  await expect.poll(() => field.evaluate(el => el.wheelOffset)).toBe(0);
  expect(await field.evaluate(el => el.value)).toBe("0");
});

test("FAB token geometry is independent of device pixel ratio, compact and expanded viewports", async ({ browser }) => {
  for (const [viewport, deviceScaleFactor] of [
    [{ width: 390, height: 844 }, 3],
    [{ width: 768, height: 1024 }, 2],
    [{ width: 1280, height: 800 }, 1],
  ]) {
    const context = await browser.newContext({ viewport, deviceScaleFactor, reducedMotion: "reduce" });
    try {
      const page = await context.newPage();
      await page.goto("http://127.0.0.1:4173/");
      await page.evaluate(() => {
        document.body.innerHTML = '<div dir="rtl"><m3-fab size="s" label="Regular"><m3-icon name="add"></m3-icon></m3-fab><m3-fab size="m" label="Medium"><m3-icon name="add"></m3-icon></m3-fab><m3-fab size="l" label="Large"><m3-icon name="add"></m3-icon></m3-fab></div>';
      });
      const dimensions = await page.locator("m3-fab").evaluateAll(async elements => {
        await Promise.all(elements.map(el => el.updateComplete));
        return elements.map(el => {
          const rect = el.shadowRoot.querySelector("button").getBoundingClientRect();
          return [rect.width, rect.height];
        });
      });
      expect(dimensions).toEqual([[56,56],[80,80],[96,96]]);
    } finally {
      await context.close();
    }
  }
});

test("all twelve motion presets track the Compose spring throughout browser animation frames", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await fixture(page, '<div id="motion-probe" style="height:1px;width:1px"></div>');
  const { motionSchemes } = await import("../src/design.js");
  const { springValue } = await import("@kyralabs/m3e-motion");
  for (const [scheme, speeds] of Object.entries(motionSchemes)) {
    await page.evaluate(scheme => document.documentElement.setAttribute("data-m3-motion", scheme), scheme);
    for (const [speed, kinds] of Object.entries(speeds)) {
      for (const [kind, [stiffness, dampingRatio]] of Object.entries(kinds)) {
        const frames = await page.locator("#motion-probe").evaluate((probe, {speed, kind}) => {
          const style = getComputedStyle(probe);
          const prefix = "--m3e-sys-motion-spring-" + speed + "-" + kind;
          const duration = parseFloat(style.getPropertyValue(prefix + "-duration"));
          const easing = style.getPropertyValue(prefix + "-easing").trim();
          const animation = probe.animate([{ transform:"translateX(0px)" }, { transform:"translateX(100px)" }], { duration, easing, fill:"both" });
          animation.pause();
          const samples = Array.from({ length: 21 }, (_, index) => {
            const time = Math.round(duration * index / 20);
            animation.currentTime = time;
            return [time, new DOMMatrix(getComputedStyle(probe).transform).m41 / 100];
          });
          animation.cancel();
          return samples;
        }, { speed, kind });
        for (const [time, actual] of frames) {
          const expected = springValue({ stiffness, dampingRatio }, time, 0, 1);
          expect(Math.abs(actual - expected), scheme + " " + speed + " " + kind + " " + time).toBeLessThan(0.004);
        }
      }
    }
  }
});
