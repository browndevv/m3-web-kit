import { test, expect } from "@playwright/test";
import { springValue } from "@kyralabs/m3e-motion";

test.use({ deviceScaleFactor: 2.625, reducedMotion: "reduce" });

async function fixture(page, html) {
  await page.goto("/");
  await page.evaluate(markup => {
    document.documentElement.removeAttribute("data-m3-theme");
    document.body.innerHTML = '<main id="native-fixture">' + markup + '</main>';
    document.body.style.cssText = "margin:0;padding:0;background:var(--md-sys-color-surface)";
  }, html);
  await page.evaluate(() => document.fonts.ready);
}

test("native AndroidX card colors composite disabled content independently of the container", async ({ page }) => {
  await fixture(page, `
    <m3-filled-card interactive disabled>Filled</m3-filled-card>
    <m3-elevated-card interactive disabled>Elevated</m3-elevated-card>
    <m3-outlined-card interactive disabled>Outlined</m3-outlined-card>`);
  for (const theme of ["light", "dark"]) {
    await page.evaluate(value => document.documentElement.setAttribute("data-m3-theme", value), theme);
    const measurements = await page.locator("m3-filled-card,m3-elevated-card,m3-outlined-card").evaluateAll(cards => cards.map(card => ({
      opacity: getComputedStyle(card).opacity,
      color: getComputedStyle(card).color,
      background: getComputedStyle(card.shadowRoot.querySelector(".background")).backgroundColor,
      outline: card.shadowRoot.querySelector(".outline")
        ? getComputedStyle(card.shadowRoot.querySelector(".outline")).borderColor
        : null,
    })));
    expect(measurements.map(m => m.opacity)).toEqual(["1", "1", "1"]);
    expect(measurements[0].color).toContain("0.38");
    expect(measurements[1].background).toBe(theme === "light" ? "rgb(254, 247, 255)" : "rgb(20, 18, 24)");
    expect(measurements[2].outline).toContain("0.12");
  }
});

test("native AndroidX card hover and drag elevation preserve content colors", async ({ page }) => {
  await fixture(page, '<m3-filled-card interactive style="width:180px;height:100px">Filled</m3-filled-card>');
  const card = page.locator("m3-filled-card");
  await card.hover();
  const state = () => card.evaluate(el => ({
    elevation: getComputedStyle(el).getPropertyValue("--_container-elevation").trim(),
    opacity: getComputedStyle(el.shadowRoot.querySelector(".background"), "::after").opacity,
    color: getComputedStyle(el).color,
  }));
  expect(await state()).toEqual({ elevation: "1", opacity: "0.08", color: "rgb(29, 27, 32)" });
  await card.evaluate(el => el.setAttribute("dragged", ""));
  expect(await state()).toEqual({ elevation: "3", opacity: "0.16", color: "rgb(29, 27, 32)" });
});

test("AndroidX radio radius and switch thumb match the native fast spatial frame curve", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await fixture(page, '<m3-radio aria-label="Radio"></m3-radio><m3-switch aria-label="Switch"></m3-switch>');
  const frames = await page.evaluate(async () => {
    const radio = document.querySelector("m3-radio");
    const toggle = document.querySelector("m3-switch");
    await Promise.all([radio.updateComplete, toggle.updateComplete]);
    const dot = radio.shadowRoot.querySelector(".inner");
    const thumb = toggle.shadowRoot.querySelector(".handle");
    // Establish the initial style before changing the state.
    getComputedStyle(dot).r;
    getComputedStyle(thumb).width;
    radio.checked = true;
    toggle.selected = true;
    await Promise.all([radio.updateComplete, toggle.updateComplete]);
    getComputedStyle(dot).r;
    getComputedStyle(thumb).width;
    const radioAnimation = dot.getAnimations().find(a => a.transitionProperty === "--m3-radio-dot-radius");
    const thumbAnimation = thumb.getAnimations().find(a => a.transitionProperty === "width");
    radioAnimation.pause();
    thumbAnimation.pause();
    return [16, 48, 80, 112, 160, 240].map(time => {
      radioAnimation.currentTime = time;
      thumbAnimation.currentTime = time;
      return [time, parseFloat(getComputedStyle(dot).r), parseFloat(getComputedStyle(thumb).width)];
    });
  });
  for (const [time, dot, thumb] of frames) {
    const progress = springValue({ stiffness:800, dampingRatio:0.6 }, time, 0, 1);
    expect(Math.abs(dot - Math.max(0, 6 * progress - 1))).toBeLessThan(0.06);
    expect(Math.abs(thumb - (16 + 8 * progress))).toBeLessThan(0.08);
  }
});

test("native checkbox selection keeps the box geometry and draws the source checkmark path", async ({ page }) => {
  await fixture(page, '<form><m3-checkbox aria-label="Checkbox" name="agreement" value="yes"></m3-checkbox></form>');
  const box = page.locator("m3-checkbox");
  await box.click();
  const result = await box.evaluate(el => {
    const mark = el.shadowRoot.querySelector(".native-mark path");
    const background = el.shadowRoot.querySelector(".background");
    return {
      selected: el.checked,
      d: getComputedStyle(mark).d,
      dash: getComputedStyle(mark).strokeDashoffset,
      width: background.getBoundingClientRect().width,
      value: new FormData(el.closest("form")).get("agreement"),
    };
  });
  expect(result.selected).toBe(true);
  expect(result.d).toContain("M 4.5 9 L 7.2 11.7 L 13.5 5.4");
  expect(result.dash).toBe("0px");
  expect(result.width).toBe(18);
  expect(result.value).toBe("yes");
});

test("AndroidX extended FAB collapses through measured spring width frames", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await fixture(page, '<m3-extended-fab label="Compose"><m3-icon name="edit" slot="icon"></m3-icon>Compose</m3-extended-fab>');
  const result = await page.locator("m3-extended-fab").evaluate(async el => {
    await el.updateComplete;
    const button = el.shadowRoot.querySelector("button");
    const expanded = button.getBoundingClientRect().width;
    el.collapsed = true;
    await el.updateComplete;
    const animation = el.widthAnimation;
    animation.pause();
    const frames = [16, 48, 80, 112, 160, 240].map(time => {
      animation.currentTime = time;
      return [time, button.getBoundingClientRect().width];
    });
    animation.finish();
    return { expanded, frames, collapsed: button.getBoundingClientRect().width };
  });
  expect(result.expanded).toBeGreaterThan(56);
  expect(result.collapsed).toBe(56);
  for (const [time, width] of result.frames) {
    const progress = springValue({ stiffness: 800, dampingRatio: 0.6 }, time, 0, 1);
    const expected = Math.max(56, result.expanded + (56 - result.expanded) * progress);
    expect(Math.abs(width - expected)).toBeLessThan(0.15);
  }
});

test("scroll field native disabled colors and two-digit presentation preserve the numeric value", async ({ page }) => {
  await fixture(page, '<m3-scroll-field size="small" min="0" max="99" value="0" loop disabled></m3-scroll-field>');
  const field = page.locator("m3-scroll-field");
  const output = await field.evaluate(el => {
    const wheel = el.shadowRoot.querySelector(".wheel");
    const selected = wheel.querySelector(".current");
    const previous = selected.previousElementSibling;
    return {
      selected: selected.textContent.trim(),
      previous: previous.textContent.trim(),
      value: el.value,
      background: getComputedStyle(wheel).backgroundColor,
      selectedColor: getComputedStyle(selected).color,
      adjacentColor: getComputedStyle(previous).color,
    };
  });
  expect(output.selected).toBe("00");
  expect(output.previous).toBe("99");
  expect(output.value).toBe("0");
  expect(output.background).toContain("0.38");
  expect(output.selectedColor).toEqual(output.adjacentColor);
  expect(output.selectedColor).toContain("0.38");
});

test("native badge offsets follow content dimensions and writing direction", async ({ page }) => {
  await fixture(page, '<m3-badge id="badge"><m3-icon name="favorite"></m3-icon></m3-badge>');
  const badge = page.locator("#badge");
  const measure = () => badge.evaluate(el => {
    const anchor = el.getBoundingClientRect();
    const indicator = el.shadowRoot.querySelector(".badge").getBoundingClientRect();
    return [indicator.left - anchor.left, indicator.top - anchor.top, indicator.width, indicator.height];
  });
  expect(await measure()).toEqual([18, 0, 6, 6]);
  await badge.evaluate(el => el.value = "8");
  expect(await measure()).toEqual([12, -2, 16, 16]);
  await badge.evaluate(el => el.dir = "rtl");
  expect(await measure()).toEqual([-4, -2, 16, 16]);
});

test("filter chip supports a decorative trailing Material Symbol without creating a second action", async ({ page }) => {
  await fixture(page, '<m3-filter-chip label="Filter"><m3-icon slot="trailing-icon" name="settings"></m3-icon></m3-filter-chip>');
  const chip = page.locator("m3-filter-chip");
  await expect(chip).toHaveAttribute("data-trailing-icon", "");
  await expect(chip.locator(".decorative-trailing")).toBeVisible();
  await expect(chip.getByRole("button")).toHaveCount(1);
  await chip.getByRole("button").click();
  await expect(chip).toHaveJSProperty("selected", true);
});

test("a standalone slider respects its 200dp host width and paints both native track segments", async ({ page }) => {
  await fixture(page, '<m3-slider value="50" style="width:200px"></m3-slider>');
  const result = await page.locator("m3-slider").evaluate(el => {
    const root = el.sliderElement;
    const track = root.querySelector(".m3e-slider__track");
    const active = track.querySelector(".m3e-slider__active");
    const inactive = track.querySelector(".m3e-slider__inactive-end");
    return [el.getBoundingClientRect().width, track.getBoundingClientRect().width, active.getBoundingClientRect().width, inactive.getBoundingClientRect().width];
  });
  expect(result[0]).toBe(200);
  expect(result[1]).toBeLessThanOrEqual(200);
  expect(result[2]).toBeGreaterThan(80);
  expect(result[3]).toBeGreaterThan(80);
});

test("native floating toolbar reserves a 48dp slot for each 40dp icon button", async ({ page }) => {
  await fixture(page, '<m3e-floating-toolbar label="Actions"><m3-icon-button label="Add"><m3-icon name="add"></m3-icon></m3-icon-button><m3-icon-button label="Edit"><m3-icon name="edit"></m3-icon></m3-icon-button><m3-icon-button label="Save"><m3-icon name="save"></m3-icon></m3-icon-button><m3-icon-button label="Close"><m3-icon name="close"></m3-icon></m3-icon-button></m3e-floating-toolbar>');
  const bar = page.locator(".m3e-floating-toolbar__bar");
  await expect(bar).toBeVisible();
  expect((await bar.boundingBox()).width).toBe(208);
});

test("predictive-back bottom sheet uses AndroidX's 48dp and 24dp scale distances", async ({ page }) => {
  await page.setViewportSize({ width: 400, height: 800 });
  await fixture(page, '<m3-bottom-sheet open standard expanded style="--m3-sheet-height:400px"><p>Content</p></m3-bottom-sheet>');
  const sheet = page.locator("m3-bottom-sheet");
  const frames = await sheet.evaluate(async el => {
    const surface = el.shadowRoot.querySelector(".sheet");
    const width = surface.offsetWidth;
    const height = surface.offsetHeight;
    const measurements = [];
    for (const progress of [0.25, 0.5, 0.75, 1]) {
      el.predictiveBackProgress = progress;
      await el.updateComplete;
      const rect = surface.getBoundingClientRect();
      measurements.push([progress, rect.width, rect.height]);
    }
    return { width, height, measurements };
  });
  for (const [progress, width, height] of frames.measurements) {
    expect(width).toBeCloseTo(frames.width - 48 * progress, 1);
    expect(height).toBeCloseTo(frames.height - 24 * progress, 1);
  }
});

test("native plain tooltip has a 24dp container and Android typography is available", async ({ page }) => {
  await fixture(page, '<m3-tooltip text="Tooltip Description"><m3-button>Show</m3-button></m3-tooltip>');
  await page.evaluate(async () => {
    document.documentElement.setAttribute("data-m3-platform", "android");
    await document.fonts.load('16px "Roboto Variable"');
    const tooltip = document.querySelector("m3-tooltip");
    tooltip.visible = true;
    await tooltip.updateComplete;
  });
  const tooltip = page.locator("m3-tooltip");
  expect((await tooltip.locator(".tip").boundingBox()).height).toBe(24);
  expect(await tooltip.evaluate(el => getComputedStyle(el).getPropertyValue("--md-ref-typeface-plain"))).toContain("Roboto Variable");
});

test("side sheet follows source geometry and standard layout releases its width", async ({ page }) => {
  await fixture(page, '<div style="display:flex;height:300px"><main style="flex:1">Content</main><m3-side-sheet open divider label="Filters" style="--m3-side-sheet-width:450px"><p>Options</p><m3-button slot="actions">Apply</m3-button></m3-side-sheet></div>');
  const side = page.locator("m3-side-sheet");
  const info = await side.evaluate(el => {
    const sheet = el.shadowRoot.querySelector(".sheet");
    const actions = el.shadowRoot.querySelector(".actions");
    return {
      width: el.getBoundingClientRect().width, sheet: sheet.getBoundingClientRect().width,
      actions: getComputedStyle(actions).justifyContent,
      divider: getComputedStyle(sheet).borderInlineStartWidth,
      body: getComputedStyle(el.shadowRoot.querySelector(".body")).overflowY
    };
  });
  expect(info).toMatchObject({ width:400, sheet:400, body:"auto" });
  // WebKit snaps a 1px hairline at the 2.625 Android device scale used here.
  expect(parseFloat(info.divider)).toBeGreaterThanOrEqual(0.75);
  expect(parseFloat(info.divider)).toBeLessThanOrEqual(1);
  expect(["flex-start", "flow-start", "start"]).toContain(info.actions);
  await side.evaluate(el => el.close());
  expect((await side.boundingBox()).width).toBe(0);
});

test("detached modal side sheet honors logical edges and action slots", async ({ page }) => {
  await fixture(page, '<m3-side-sheet modal detached placement="start" dir="rtl" back-button label="Filters"><p>Options</p><m3-button slot="actions">Apply</m3-button></m3-side-sheet>');
  const side = page.locator("m3-side-sheet");
  await side.evaluate(el => el.show());
  const geometry = await side.locator("dialog").evaluate(el => ({
    right: innerWidth - el.getBoundingClientRect().right,
    top: el.getBoundingClientRect().top,
    radius: getComputedStyle(el).borderRadius
  }));
  expect(geometry).toEqual({ right:16, top:16, radius:"16px" });
  await side.getByRole("button", {name:"Close"}).click();
  await expect(side.locator("dialog")).not.toBeVisible();
});

test("side sheet predictive back follows Android's edge-specific scale endpoints", async ({ page }) => {
  await fixture(page, '<m3-side-sheet modal placement="end" label="Details"><p>Details</p></m3-side-sheet>');
  const sheet = page.locator("m3-side-sheet");
  await sheet.evaluate(el => el.show());
  const scales = await sheet.evaluate(async el => {
    const dialog = el.shadowRoot.querySelector("dialog");
    const read = () => dialog.style.scale.split(" ").map(Number);
    el.predictiveBackProgress = 1;
    el.predictiveBackEdge = "left";
    await el.updateComplete;
    const opposite = read();
    el.predictiveBackEdge = "right";
    await el.updateComplete;
    const same = read();
    el.predictiveBackProgress = 0;
    await el.updateComplete;
    return { opposite, same, width: dialog.offsetWidth, height: dialog.offsetHeight, reset: dialog.style.scale };
  });
  expect(scales.opposite[0]).toBeCloseTo(1 - 24 / scales.width, 5);
  expect(scales.same[0]).toBeCloseTo(1 + 12 / scales.width, 4);
  expect(scales.same[1]).toBeCloseTo(1 - 48 / scales.height, 5);
  expect(scales.reset).toBe("");
});
