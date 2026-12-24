import { readFile, writeFile, mkdir, readdir } from "node:fs/promises";
import { join } from "node:path";
import { chromium } from "@playwright/test";
import { addNativeFixtures } from "./native-pixel-fixtures.mjs";

const goldenDir = process.env.M3_NATIVE_GOLDENS;
if (!goldenDir) throw new Error("Set M3_NATIVE_GOLDENS to the AndroidX material3 golden directory.");
const outputDir = process.env.M3_NATIVE_OUTPUT || "/tmp/m3-native-pixel-results";
await mkdir(outputDir, { recursive: true });
const cases = [];
function add(name, markup, configuration = {}) {
  cases.push({ name: name + "_emulator.png", markup, ...configuration });
}

for (const variant of ["filled", "elevated", "outlined"]) {
  for (const theme of ["light", "dark"]) {
    for (const disabled of [false, true]) {
      const name = variant + "Card_" + (disabled ? "disabled_" : "") + theme + "Theme";
      add(name, `<m3-${variant}-card interactive ${disabled ? "disabled" : ""}
        style="width:180px;height:100px;display:grid;place-items:center;font:400 16px/24px var(--md-ref-typeface-plain)">
        ${variant[0].toUpperCase() + variant.slice(1)} Card</m3-${variant}-card>`, { theme });
    }
  }
  add(variant + "Card_hover", `<m3-${variant}-card interactive style="width:180px;height:100px;display:grid;place-items:center;font:400 16px/24px var(--md-ref-typeface-plain)">${variant[0].toUpperCase() + variant.slice(1)} Card</m3-${variant}-card>`, { state: "hover" });
}
for (const theme of ["light", "dark"]) {
  for (const [name, attrs] of Object.entries({
    checked: "checked", unchecked: "", indeterminate: "indeterminate",
    disabled_checked: "checked disabled", disabled_unchecked: "disabled",
    disabled_indeterminate: "indeterminate disabled",
    hover: "checked", focus: "checked", pressed: "",
  })) {
    add(`checkBox_${theme}Theme_checkBoxStyleM3FixEnabled-true_${name}`,
      `<m3-checkbox aria-label="Checkbox" ${name === "focus" ? 'focus-indication="layer"' : ""} ${attrs}></m3-checkbox>`,
      { theme, state: ["hover", "focus", "pressed"].includes(name) ? name : null });
  }
  for (const [name, attrs] of Object.entries({
    selected: "checked", notSelected: "", disabled_selected: "checked disabled",
    disabled_notSelected: "disabled", hovered: "", focused: "", pressed: "",
  })) {
    add(`radioButton_${theme}Theme_${name}`, `<m3-radio aria-label="Radio" ${name === "focused" ? 'focus-indication="layer"' : ""} ${attrs}></m3-radio>`,
      { theme, state: ({ hovered: "hover", focused: "focus", pressed: "pressed" })[name] });
  }
  for (const selected of [false, true]) {
    add(`radioButton_${theme}Theme_${selected ? "selected_animateToNotSelected" : "notSelected_animateToSelected"}`,
      `<m3-radio aria-label="Radio" ${selected ? "checked" : ""}></m3-radio>`,
      { theme, frame: 80, property: "checked", target: !selected });
    add(`checkBox_${theme}Theme_checkBoxStyleM3FixEnabled-true_${selected ? "checked_animateToUnchecked" : "unchecked_animateToChecked"}`,
      `<m3-checkbox aria-label="Checkbox" ${selected ? "checked" : ""}></m3-checkbox>`,
      { theme, frame: 100, property: "checked", target: !selected });
  }
  add(`scrollField_${theme}Theme`, '<m3-scroll-field size="small" min="0" max="99" value="0" loop style="width:100px;--m3-scroll-field-height:120px"></m3-scroll-field>', { theme, crop: ".wheel" });
  add(`scrollField_${theme}Theme_disabled`, '<m3-scroll-field size="small" min="0" max="99" value="0" loop disabled style="width:100px;--m3-scroll-field-height:120px"></m3-scroll-field>', { theme, crop: ".wheel" });
  add(`divider_${theme}Theme`, '<m3-divider style="width:100%;margin:0;--m3-divider-inset:0px"></m3-divider>', { theme });
  add(`linearProgressIndicator_${theme}Theme_determinate`, '<m3-linear-progress value="0.5" style="width:100%;padding:0"></m3-linear-progress>', { theme });
  add(`circularProgressIndicator_${theme}Theme_determinate`, '<m3-circular-progress value="0.5"></m3-circular-progress>', { theme });
}
for (const [name, attrs] of Object.entries({
  checked: "selected", unchecked: "", checked_icon: "selected icons",
  unchecked_icon: "icons", disabled_checked: "selected disabled",
  disabled_unchecked: "disabled", pressed: "", hover: "selected", focus: "selected",
})) {
  add("switch_" + name, `<m3-switch aria-label="Switch" ${name === "focus" ? 'focus-indication="layer"' : ""} ${attrs}></m3-switch>`,
    { state: ["hover", "focus", "pressed"].includes(name) ? name : null });
}
for (const selected of [false, true]) {
  add("switch_animateTo" + (selected ? "Unchecked" : "Checked"),
    `<m3-switch aria-label="Switch" ${selected ? "selected" : ""}></m3-switch>`,
    { frame: 100, property: "selected", target: !selected });
}
add("checkBox_lightTheme_checkBoxStyleM3FixEnabled-true_focus_insetFocusRings", '<m3-checkbox checked aria-label="Checkbox"></m3-checkbox>', { state: "focus" });
add("radioButton_lightTheme_focused_insetFocusRings", '<m3-radio aria-label="Radio"></m3-radio>', { state: "focus" });
add("switch_focus_insetFocusRings", '<m3-switch selected aria-label="Switch"></m3-switch>', { state: "focus" });
for (const [native, size] of [["small", "xs"], ["medium", "m"], ["large", "l"]]) {
  add("fab_" + native + "_size", `<m3-fab size="${size}" label="Action"><m3-icon name="${size === "xs" ? "favorite" : "add"}" filled></m3-icon></m3-fab>`, { crop: "button" });
}
for (const [variant, suffix] of [["primary-container", "primary"], ["secondary-container", "secondary"], ["tertiary-container", "tertiary"], ["surface", "surface"]]) {
  for (const theme of ["light", "dark"]) {
    add(`fab_${suffix}_${theme}_color_scheme`,
      `<m3-fab variant="${variant}" label="Favorite"><m3-icon name="favorite" filled></m3-icon></m3-fab>`, { theme, crop: "button" });
  }
}
for (const theme of ["light", "dark"]) {
  add("button_" + theme + "_theme",  '<md-filled-button>Button</md-filled-button>', { theme, crop: "host" });
  add("button_disabled_" + theme + "_theme",  '<md-filled-button disabled>Button</md-filled-button>', { theme, crop: "host" });
}

for (const theme of ["light", "dark"]) {
  for (const variant of ["noContent", "withContent"]) {
    add(`badge_${theme}Theme_${variant}`,
      `<m3-badge ${variant === "withContent" ? 'value="8"' : ""}><m3-icon name="favorite" filled></m3-icon></m3-badge>`, { theme });
  }
  add(`smallAppBar_${theme}Theme`, `<m3-top-app-bar style="width:100%"><m3-icon-button variant="standard" slot="navigationIcon" label="Back"><m3-icon name="arrow_back"></m3-icon></m3-icon-button><span slot="title">Title</span><m3-icon-button variant="standard" slot="actionItems" label="Like"><m3-icon name="favorite" filled></m3-icon></m3-icon-button></m3-top-app-bar>`, { theme });
  for (const variant of ["oneLine", "twoLines", "threeLines"]) {
    add(`clickableListItem_${variant}_${theme}Theme`, `<m3-list-item type="button" style="width:100%"><m3-icon name="favorite" filled slot="start"></m3-icon><span slot="headline">Content</span>${variant === "oneLine" ? "" : `<span slot="supporting-text">${variant === "twoLines" ? "Supporting" : "Supporting 1<br>Supporting 2"}</span>`}</m3-list-item>`, { theme });
  }
  add(`splitButton_${theme}Theme`, '<m3-split-button><m3-icon name="edit" slot="icon"></m3-icon>My Button</m3-split-button>', { theme });
  add(`filterChip_flat_selected_${theme}Theme`, '<m3-filter-chip selected label="Filter Chip"></m3-filter-chip>', { theme, crop: "host" });
  add(`filterChip_shapes_notSelected_${theme}Theme`, '<m3-filter-chip label="Filter Chip"><m3-icon name="settings" filled slot="trailing-icon"></m3-icon></m3-filter-chip>', { theme, crop: "host" });
  add(`fabMenu_collapsed_${theme}Theme`, '<m3-fab-menu label="Actions"><button><m3-icon name="add"></m3-icon>Add</button><button><m3-icon name="build"></m3-icon>Build</button><button><m3-icon name="call"></m3-icon>Call</button><button><m3-icon name="delete"></m3-icon>Delete</button><button><m3-icon name="mail"></m3-icon>Email</button><button><m3-icon name="face"></m3-icon>Face</button></m3-fab-menu>', { theme, alignStart: true });
  add(`fabMenu_expanded_${theme}Theme`, '<m3-fab-menu open label="Actions"><button><m3-icon name="add"></m3-icon>Add</button><button><m3-icon name="build"></m3-icon>Build</button><button><m3-icon name="call"></m3-icon>Call</button><button><m3-icon name="delete"></m3-icon>Delete</button><button><m3-icon name="mail"></m3-icon>Email</button><button><m3-icon name="face"></m3-icon>Face</button></m3-fab-menu>', { theme, alignEnd: true });
  for (const [variant, attrs] of [["", ""], ["_withAction", 'action="Undo"'], ["_withDismiss", 'action="Undo" dismissible']]) {
    add(`snackbar${variant}_${theme}Theme`, `<m3-snackbar open label-text="Snackbar message" ${attrs} style="position:relative;inset:auto;margin-inline:12px;width:calc(100% - 24px);max-width:none"></m3-snackbar>`, { theme });
  }
}
for (const theme of ["light", "dark"]) {
  for (const [variant, name] of [["standard", "iconButton"], ["filled", "filledIconButton"], ["tonal", "filledTonalIconButton"], ["outlined", "outlinedIconButton"]]) {
    add(`${name}_${theme}Theme`, `<m3-icon-button variant="${variant}" label="Favorite"><m3-icon name="favorite" ${variant === "outlined" ? "" : "filled"}></m3-icon></m3-icon-button>`, { theme });
  }
  for (const selected of [false, true]) {
    add(`all_${selected ? "selected" : "unselected"}${theme === "dark" ? "_darkTheme" : ""}`, `<md-outlined-segmented-button-set style="--md-outlined-segmented-button-container-shape:0px">${["Day","Month","Week"].map(label => `<md-outlined-segmented-button label="${label}" ${selected ? "selected" : ""}></md-outlined-segmented-button>`).join("")}</md-outlined-segmented-button-set>`, { theme });
  }
  add(`slider_middle${theme === "dark" ? "_dark" : ""}`, '<m3-slider value="50" style="width:200px"></m3-slider>', { theme });
  add(`navigationBar_${theme}Theme_defaultColors`, `<md-navigation-bar style="width:100%">${[0,1,2].map(i => `<md-navigation-tab ${i === 0 ? "active" : ""}><m3-icon slot="active-icon" name="favorite" filled></m3-icon><m3-icon slot="inactive-icon" name="favorite" filled></m3-icon></md-navigation-tab>`).join("")}</md-navigation-bar>`, { theme });
  add(`shortNavigationBar_equalWeightArrangement_${theme}Theme`, `<m3-navigation-bar style="width:100%">${[0,1,2].map(i => `<m3-navigation-tab label="Label" ${i === 0 ? "active" : ""}><m3-icon slot="active-icon" name="favorite" filled></m3-icon><m3-icon slot="inactive-icon" name="favorite" filled></m3-icon></m3-navigation-tab>`).join("")}</m3-navigation-bar>`, { theme });
  add(`searchBar_inactive_${theme}Theme`, '<m3-search placeholder="Hint" style="width:100%"></m3-search>', { theme });
  add(`textField_disabled_roundedAndTonal${theme === "dark" ? "_dark" : ""}`, '<m3-filled-text-field value="Text" disabled style="width:280px"></m3-filled-text-field>', { theme });
  add(`textField_supportingText_roundedAndTonal${theme === "dark" ? "_dark" : ""}`, '<m3-filled-text-field supporting-text="Supporting text" style="width:280px"></m3-filled-text-field>', { theme });
  add(`containedLoadingIndicator_determinate_mid_progress_${theme}Theme`, '<m3-loading-indicator contained progress="0.5"></m3-loading-indicator>', { theme });
}
for (const theme of ["light", "dark"]) {
  add(`buttonGroup_${theme}Theme`, `<m3-button-group>${["A","B","C","D","E"].map(label => `<m3-button variant="filled">${label}</m3-button>`).join("")}</m3-button-group>`, { theme });
}
for (const [name, size, icon] of [
  ["fab_extended_text", "s", false],
  ["fab_extended_text_and_icon", "s", true],
  ["fab_small_extended_text", "s", false],
  ["fab_small_extended_text_and_icon", "s", true],
  ["fab_medium_extended_text", "m", false],
  ["fab_medium_extended_text_and_icon", "m", true],
  ["fab_large_extended_text", "l", false],
  ["fab_large_extended_text_and_icon", "l", true],
]) {
  add(name, `<m3-extended-fab size="${size}">${icon ? '<m3-icon name="favorite" filled slot="icon"></m3-icon>' : ""}EXTENDED</m3-extended-fab>`, { crop:"button" });
}
for (const theme of ["light", "dark"]) {
  add(`datePicker_initialMonthAndSelection_${theme}Theme`,
    '<m3e-date-picker value="2021-03-06" displayed-month="2021-03-01" hide-mode-toggle></m3e-date-picker>', { theme });
  add(`timePicker_12h_${theme}Theme`,
    '<m3e-time-picker hour="10" minute="23" hour-cycle="12" layout="vertical"></m3e-time-picker>', { theme });
  for (const variant of ["primary","secondary"]) {
    add(`tabs_${theme}Theme_${variant}`, `<md-tabs style="width:100%">${[0,1,2].map((i) => `<md-${variant}-tab ${i === 0 ? "active" : ""}>TAB</md-${variant}-tab>`).join("")}</md-tabs>`, { theme });
  }
  add(`horizontalFloatingToolbar_${theme}Theme`, `<m3e-floating-toolbar label="Toolbar">${["check","edit","favorite","add"].map(name => `<m3-icon-button variant="${name === "favorite" ? "filled" : "standard"}" label="${name}"><m3-icon name="${name}" ${name === "favorite" ? "filled" : ""}></m3-icon></m3-icon-button>`).join("")}</m3e-floating-toolbar>`, { theme });
  add(`wideNavigationRail_collapsed_${theme}Theme_defaultColors`, `<m3e-wide-navigation-rail label="Navigation" selected="favorites" style="height:100%"><m3e-navigation-item value="favorites" icon="favorite">Favorites</m3e-navigation-item><m3e-navigation-item value="home" icon="home">Home</m3e-navigation-item><m3e-navigation-item value="search" icon="search">Search</m3e-navigation-item></m3e-wide-navigation-rail>`, { theme });
  add(`plainTooltip_${theme}Theme`, '<m3-tooltip text="Tooltip Description" placement="bottom"><m3-icon name="favorite" filled></m3-icon></m3-tooltip>', { theme, crop: ".tip", tooltip: true });
  add(`alertDialog_${theme}Theme`, '<m3-dialog><div slot="headline">Title</div><div slot="content">This area typically contains the supportive text which presents the details regarding the Dialog\'s purpose.</div><div slot="actions"><m3-button variant="outlined">Dismiss</m3-button><m3-button>Confirm</m3-button></div></m3-dialog>', { theme, crop: "dialog", dialog: true });
}
for (const theme of ["light", "dark"]) {
  add(`dropdownMenu_${theme}Theme`, '<div style="width:100%;height:100%;position:relative"><button id="native-menu-anchor" style="position:absolute;inset:20px auto auto 20px;width:0;height:0;padding:0;border:0"></button><m3e-menu anchor="native-menu-anchor" variant="baseline" open label="Actions"><m3e-menu-item icon="edit">Edit</m3e-menu-item><m3e-menu-item icon="settings" trailing-text="F11">Settings</m3e-menu-item><m3e-menu-item icon="mail" trailing-icon="lock">Send Feedback</m3e-menu-item></m3e-menu></div>', { theme });
  add(`navigationDrawer_${theme}_opened`, '<m3e-navigation-drawer open variant="modal" label="Navigation"></m3e-navigation-drawer>', { theme, viewport: true });
}
for (const pct of [0, 25, 50, 75, 100]) {
  const progress = pct / 100;
  const text = pct === 0 ? "0.0" : pct === 100 ? "1.0" : String(progress);
  add(`modalBottomSheet_predictiveBack_progress${pct}`, `<m3-bottom-sheet standard open expanded predictive-back-progress="${progress}" style="--m3-sheet-height:100dvh;--m3-sheet-expanded-height:100dvh;--m3-sheet-top-margin:0px"><p style="font:400 16px/24px var(--md-ref-typeface-plain);margin:16px 0">Modal Bottom Sheet Predictive Back<br>Progress: ${text}</p></m3-bottom-sheet>`, { viewport: true });
}
add("carousel_mask_fullyUnmaskedShouldMatchSize", '<m3-carousel variant="uncontained" item-width="100" item-spacing="0" content-padding="0" style="width:100px;height:100px;--m3-carousel-item-shape:28px"><div style="width:100px;height:100px;background:#f00"></div></m3-carousel>', { crop: ".mask" });
addNativeFixtures((name, markup, config) => {
  if (!cases.some(entry => entry.name === name + "_emulator.png")) add(name, markup, config);
});
const browser = await chromium.launch({ channel: process.env.PLAYWRIGHT_CHANNEL || "chrome" });
const page = await browser.newPage({ viewport: { width: 1000, height: 800 }, deviceScaleFactor: 2.625 });
const results = [];
const density = 2.625;
try {
  await page.goto(process.env.M3_NATIVE_URL || "http://127.0.0.1:5173");
  if (process.env.M3_NATIVE_ANDROID_TYPE === "1") {
    await page.evaluate(() => document.documentElement.setAttribute("data-m3-platform", "android"));
  }
  const filter = process.env.M3_NATIVE_FILTER ? new RegExp(process.env.M3_NATIVE_FILTER, "i") : null;
  for (const entry of cases) {
    if (filter && !filter.test(entry.name)) continue;
    let native;
    try { native = await readFile(join(goldenDir, entry.name)); }
    catch { results.push({ name: entry.name, status: "fixture-unavailable" }); continue; }
    try {
    const width = native.readUInt32BE(16);
    const height = native.readUInt32BE(20);
    await page.setViewportSize(entry.viewport ? { width: Math.round(width / density), height: Math.round(height / density) } : { width: 1000, height: 800 });
    await page.emulateMedia({ reducedMotion: entry.frame !== undefined || entry.state ? "no-preference" : "reduce" });
    await page.mouse.move(950, 750);
    await page.evaluate(({ entry, width, height, density }) => {
      document.documentElement.setAttribute("data-m3-theme", entry.theme || "light");
      document.documentElement.dir = entry.dir || "ltr";
      document.documentElement.lang = entry.lang || "en";
      document.body.style.cssText = "margin:0;padding:0;background:var(--md-sys-color-surface)";
      document.body.innerHTML = '<main id="probe" style="position:absolute;left:40px;top:40px;display:grid;place-items:center"></main>';
      const probe = document.getElementById("probe");
      if (entry.viewport) { probe.style.left = "0"; probe.style.top = "0"; }
      probe.style.width = width / density + "px";
      probe.style.height = height / density + "px";
      if (entry.alignEnd) probe.style.placeItems = "end";
      if (entry.alignStart) probe.style.alignItems = "start";
      probe.innerHTML = entry.markup;
      if (entry.colorRows) {
        for (const row of probe.querySelectorAll("[data-role]")) {
          const color = getComputedStyle(document.documentElement).getPropertyValue("--md-sys-color-" + row.dataset.role).trim();
          row.style.backgroundColor = color;
          const parts = color.match(/^#([0-9a-f]{6})$/i);
          if (parts) {
            const rgb = [0,2,4].map(i => parseInt(parts[1].slice(i,i+2),16)/255);
            const luminance = rgb.map(x => x <= .04045 ? x/12.92 : ((x+.055)/1.055)**2.4).reduce((sum,v,i)=>sum+v*[.2126,.7152,.0722][i],0);
            row.style.color = luminance < .5 ? "white" : "black";
          }
        }
      }
    }, { entry, width, height, density });
    await page.evaluate(async () => {
      const control = document.querySelector("#probe > *");
      await control.updateComplete;
      await document.fonts.ready;
    });
    const control = page.locator("#probe > *").first();
    const interactive = entry.targetSelector ? control.locator(entry.targetSelector).first() : control;
    if (entry.tooltip) await control.evaluate(el => { el.visible = true; });
    if (entry.dialog) await control.evaluate(el => el.show());
    await page.waitForTimeout(100);
    if (entry.state === "hover") {
      await interactive.hover();
      await page.waitForTimeout(500);
    } else if (entry.state === "focus") {
      await page.keyboard.press("Tab");
      await page.waitForTimeout(300);
    } else if (entry.state === "pressed") {
      await interactive.hover();
      await page.mouse.down();
      await page.waitForTimeout(200);
    }
    if (entry.frame !== undefined) {
      await control.evaluate(async (el, config) => {
        const descendants = Array.from(el.shadowRoot.querySelectorAll("*"));
        descendants.forEach(child => getComputedStyle(child).width);
        el[config.property] = config.target;
        await el.updateComplete;
        descendants.forEach(child => getComputedStyle(child).width);
        descendants.flatMap(child => child.getAnimations()).forEach(animation => {
          animation.pause();
          animation.currentTime = config.frame;
        });
      }, entry);
    }
    const locator = entry.crop === "host" ? control : entry.crop ? control.locator(entry.crop) : page.locator("#probe");
    const snapshot = entry.viewport
      ? await page.screenshot({ path: join(outputDir, entry.name), animations: "allow" })
      : await locator.screenshot({ path: join(outputDir, entry.name), animations: "allow" });
    if (entry.state === "pressed") await page.mouse.up();
    const pixels = await page.evaluate(async ({ native, web }) => {
      async function decode(base64) {
        const picture = new Image();
        picture.src = "data:image/png;base64," + base64;
        await picture.decode();
        const canvas = document.createElement("canvas");
        canvas.width = picture.width;
        canvas.height = picture.height;
        const context = canvas.getContext("2d");
        context.drawImage(picture, 0, 0);
        return { width: picture.width, height: picture.height,
          pixels: context.getImageData(0, 0, canvas.width, canvas.height).data };
      }
      const a = await decode(native), b = await decode(web);
      const width = Math.min(a.width, b.width), height = Math.min(a.height, b.height);
      let total = 0, differing = 0, exact = 0;
      for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
          let delta = 0;
          for (let color = 0; color < 3; color++) {
            delta += Math.abs(a.pixels[(y*a.width+x)*4+color] - b.pixels[(y*b.width+x)*4+color]);
          }
          total += delta;
          if (delta === 0) exact++;
          if (delta > 12) differing++;
        }
      }
      const size = width * height;
      return {
        nativeSize: [a.width, a.height], webSize: [b.width, b.height],
        sizeMatches: a.width === b.width && a.height === b.height,
        unmappedPixelPercent: +((1 - size / Math.max(a.width*a.height,b.width*b.height))*100).toFixed(2),
        meanAbsoluteRgbError: +(total / (size*3)).toFixed(3),
        exactPixelPercent: +(exact / size * 100).toFixed(2),
        differingPixelPercent: +(differing / size * 100).toFixed(2),
      };
    }, { native: native.toString("base64"), web: snapshot.toString("base64") });
    results.push({ name: entry.name, status: "compared", ...pixels });
    console.log(entry.name, pixels.meanAbsoluteRgbError, pixels.differingPixelPercent);
    } catch (error) {
      if (entry.state === "pressed") await page.mouse.up().catch(() => {});
      results.push({ name: entry.name, status: "comparison-failed", error: error.message.slice(0,500) });
      console.error(entry.name, error.message.slice(0,200));
    }
  }
} finally {
  await browser.close();
  if (!process.env.M3_NATIVE_FILTER) {
    const registered = new Set(cases.map(entry => entry.name));
    for (const name of (await readdir(goldenDir)).filter(name => name.endsWith(".png")).sort()) {
      if (!registered.has(name)) results.push({name,status:"fixture-not-reproduced"});
    }
  }
  await writeFile(join(outputDir, "results.json"), JSON.stringify(results, null, 2) + "\n");
}
