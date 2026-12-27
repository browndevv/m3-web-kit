# Component guide

[Getting started](../README.md)

## Source-derived reference layer

The root entrypoint registers the pinned Apache-licensed `m3e-*` reference elements as well as the original `m3-*` and `md-*` elements. The reference styles and all Material component tokens are included in `theme.css`, and share the application's light/dark and dynamic color roles. Use `m3-web-kit/reference` to load just the reference JS and `m3-web-kit/reference.css` for its independent styling.

```js
import "m3-web-kit/reference";
import "m3-web-kit/theme.css";
import {
  referenceCatalog,
  componentTokenCatalog,
  referenceSystemTokens,
} from "m3-web-kit/reference";
```

```html
<m3e-button-group
  variant="connected"
  selection-mode="single"
  disallow-empty-selection
  label="View"
>
  <m3e-button-group-item value="grid" selected icon="grid_view"
    >Grid</m3e-button-group-item
  >
  <m3e-button-group-item value="list" icon="view_list"
    >List</m3e-button-group-item
  >
</m3e-button-group>
<m3e-slider
  value="40"
  max="100"
  icon="volume_up"
  size="m"
  label="Volume"
></m3e-slider>
```

The machine-readable reference catalog covers all 37 families and identifies registered custom elements or the exact native CSS contracts for static components. `componentTokenCatalog` contains the pinned source token objects for every family, including locally implemented December additions. `referenceSystemTokens` includes source typography, corner, elevation, motion, and breakpoint values. The documentation site has a dedicated page for every catalog family, plus a reference mapping table at `/reference`. [MATERIAL3-SPEC-AUDIT.md](../MATERIAL3-SPEC-AUDIT.md) records where each family matches or diverges from the current Material 3 specs. [MATERIAL3-FIGMA-KIT-AUDIT.md](../MATERIAL3-FIGMA-KIT-AUDIT.md) records the comparison with the local Material 3 Design Kit.

## Carousel keyline model

Horizontal multi-browse, uncontained, start/center hero, and vertical or horizontal full-screen layouts are supported. Existing `m3-carousel` content slots accept arbitrary child elements without requiring wrapper markup. The focal width is determined by the Compose-derived strategy; each item has a stable pager box and a separately interpolated visible mask and translation. Snap positions are recalculated whenever the viewport or item count changes; wheel/keyboard and pointer scroll interrupt programmatic spring animation.

```html
<m3-carousel
  variant="multi-browse"
  item-width="186"
  item-spacing="8"
  pagination
>
  <article>One</article>
  <article>Two</article>
  <article>Three</article>
  <article>Four</article>
</m3-carousel>
<m3-carousel variant="hero" alignment="start" item-spacing="8">
  <article>One</article>
  <article>Two</article>
  <article>Three</article>
</m3-carousel>
```

`currentItem` reports the focal index. `goTo(index, animate = true)` and `scrollItems(direction)` use the computed snap positions. `keylineStrategy` exposes the source geometry for custom rendering and verification. `centered-hero` is also a variant, and `vertical` enables vertical navigation on the keyline variants. The full-screen variant defaults to vertical paging. Spacing and preferred dimensions can be supplied in pixels via `item-spacing`, `item-width`, `content-padding`, or the `--m3-carousel-item-spacing`, `--m3-carousel-item-width`, and `--m3-carousel-height` CSS variables.

## Component catalog

The exported `componentCatalog` lists the families, specification slugs, and registered element names. The interactive catalog renders the same inventory. The browser tests verify every listed definition.

| Material 3 component family                                                         | Web components                                                                                                            |
| ----------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| [Button groups](https://m3.material.io/components/button-groups)                    | `m3-button-group`                                                                                                         |
| [Buttons](https://m3.material.io/components/buttons)                                | `m3-button`, `md-filled-button`, `md-filled-tonal-button`, `md-elevated-button`, `md-outlined-button`, `md-text-button`   |
| [Extended FABs](https://m3.material.io/components/extended-fab)                     | `m3-extended-fab`                                                                                                         |
| [FAB menu](https://m3.material.io/components/fab-menu)                              | `m3-fab-menu`                                                                                                             |
| [Floating action buttons](https://m3.material.io/components/floating-action-button) | `m3-fab`, `md-fab`                                                                                                        |
| [Icon buttons](https://m3.material.io/components/icon-buttons)                      | `m3-icon-button`, `md-icon-button`, `md-filled-icon-button`, `md-filled-tonal-icon-button`, `md-outlined-icon-button`     |
| [Segmented buttons](https://m3.material.io/components/segmented-buttons)            | `md-outlined-segmented-button-set`, `md-outlined-segmented-button`                                                        |
| [Split buttons](https://m3.material.io/components/split-button)                     | `m3-split-button`                                                                                                         |
| [Date pickers](https://m3.material.io/components/date-pickers)                      | `m3-date-picker`                                                                                                          |
| [Time pickers](https://m3.material.io/components/time-pickers)                      | `m3-time-picker`                                                                                                          |
| [Loading indicator](https://m3.material.io/components/loading-indicator)            | `m3-loading-indicator`                                                                                                    |
| [Progress indicators](https://m3.material.io/components/progress-indicators)        | `m3-linear-progress`, `m3-circular-progress`, `md-linear-progress`, `md-circular-progress`                                |
| [Navigation bar](https://m3.material.io/components/navigation-bar)                  | `m3-navigation-bar`, `m3-navigation-tab`, `md-navigation-bar`, `md-navigation-tab`                                        |
| [Navigation drawer](https://m3.material.io/components/navigation-drawer)            | `md-navigation-drawer`, `md-navigation-drawer-modal`                                                                      |
| [Navigation rail](https://m3.material.io/components/navigation-rail)                | `m3-navigation-rail`, `m3-navigation-item`                                                                                |
| [Bottom sheets](https://m3.material.io/components/bottom-sheets)                    | `m3-bottom-sheet`                                                                                                         |
| [Side sheets](https://m3.material.io/components/side-sheets)                        | `m3-side-sheet`                                                                                                           |
| [App bars](https://m3.material.io/components/app-bars)                              | `m3-top-app-bar`                                                                                                          |
| [Badges](https://m3.material.io/components/badges)                                  | `m3-badge`, `md-badge`                                                                                                    |
| [Cards](https://m3.material.io/components/cards)                                    | `m3-filled-card`, `m3-outlined-card`, `m3-elevated-card`, `md-filled-card`, `md-outlined-card`, `md-elevated-card`        |
| [Carousel](https://m3.material.io/components/carousel)                              | `m3-carousel`                                                                                                             |
| [Checkboxes](https://m3.material.io/components/checkbox)                            | `md-checkbox`                                                                                                             |
| [Chips](https://m3.material.io/components/chips)                                    | `m3-assist-chip`, `m3-filter-chip`, `m3-input-chip`, `m3-suggestion-chip`, `md-chip-set`                                  |
| [Dialogs](https://m3.material.io/components/dialogs)                                | `m3-dialog`, `md-dialog`                                                                                                  |
| [Divider](https://m3.material.io/components/divider)                                | `m3-divider`, `md-divider`                                                                                                |
| [Lists](https://m3.material.io/components/lists)                                    | `m3-list`, `m3-list-item`, `md-list`, `md-list-item`                                                                      |
| [Menus](https://m3.material.io/components/menus)                                    | `m3-menu`, `m3-menu-item`, `md-menu`, `md-menu-item`, `md-sub-menu`                                                       |
| [Radio button](https://m3.material.io/components/radio-button)                      | `md-radio`                                                                                                                |
| [Scroll fields](https://m3.material.io/blog/2026-wrapped)                           | `m3-scroll-field`                                                                                                         |
| [Search](https://m3.material.io/components/search)                                  | `m3-search`, `m3-search-view`                                                                                             |
| [Sliders](https://m3.material.io/components/sliders)                                | `m3-slider`, `md-slider`                                                                                                  |
| [Snackbar](https://m3.material.io/components/snackbar)                              | `m3-snackbar`                                                                                                             |
| [Switches](https://m3.material.io/components/switch)                                | `md-switch`                                                                                                               |
| [Tabs](https://m3.material.io/components/tabs)                                      | `m3-tab-panels`, `md-tabs`, `md-primary-tab`, `md-secondary-tab`                                                                           |
| [Text fields](https://m3.material.io/components/text-fields)                        | `m3-filled-text-field`, `m3-outlined-text-field`, `m3-text-field-group`, `md-filled-text-field`, `md-outlined-text-field` |
| [Toolbars](https://m3.material.io/components/toolbars)                              | `m3-toolbar`, `m3-bottom-app-bar`                                                                                         |
| [Tooltips](https://m3.material.io/components/tooltips)                              | `m3-tooltip`                                                                                                              |

Additional patterns from the first release are still available, including `m3-banner`, `m3-autocomplete`, `m3-data-table`, Material Web selects, icons, elevation, ripple, and focus-ring elements.

## Expressive component variants

Attributes are kebab-case in HTML and properties are camelCase in JavaScript. Boolean attributes use presence semantics. All controls can be styled through CSS custom properties.

| Element                                                                   | Entry point       | Supported public configuration                                                                                                                                                                                 |
| ------------------------------------------------------------------------- | ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `m3-button`                                                               | `actions`         | `size` xs/s/m/l/xl, `variant` filled/tonal/elevated/outlined/text, `shape` round/square, `toggle`, `selected`, `disabled`, `type`, `name`, `value`, `label`; `icon` and `selected-icon` slots; `change` event  |
| `m3-icon-button`                                                          | `actions`         | Button API, standard/filled/tonal/outlined color variants, `width` narrow/default/wide; default and `selected-icon` slots                                                                                      |
| `m3-fab`, `m3-extended-fab`                                               | `actions`         | `size` s/m/l; `variant` primary/secondary/tertiary and their container colors; `extended`, `label`; `icon` slot                                                                                                |
| `m3-button-group`                                                         | `expressive`      | Standard or `connected`, single/multiple/none `selection`, `required`, round/square, five sizes; accepts native buttons and `m3-button`/`m3-icon-button`; `change.detail.values`                               |
| `m3-fab-menu`                                                             | `expressive`      | `open`, `label`, primary/secondary/tertiary `variant`, `close()`; slot native action buttons                                                                                                                   |
| `m3-split-button`                                                         | `containment`     | Five sizes, filled/tonal/elevated/outlined `variant`, `disabled`, `label`; primary action slot and `menu` containing Material menu items; `action` event                                                       |
| `m3-loading-indicator`                                                    | `expressive`      | `contained`, `active`, `label`, `--m3-loading-indicator-size`; seven-shape morphing sequence with reduced motion                                                                                               |
| `m3-progress`, `m3-linear-progress`, `m3-circular-progress`               | `progress`        | Linear/circular, flat or `wavy`, thin/thick, determinate or `indeterminate`, `value`, `max`, `label`, `stop`, `size`, `--m3-progress-stroke`                                                                   |
| `m3-slider`                                                               | `progress`        | Upstream slider form, range, ticks, value labels and keyboard API; XS–XL; `centered`, `orientation`, `inset-icon` slot, `--m3-slider-length`                                                                   |
| `m3-date-picker`                                                          | `input`           | `variant` calendar/modal/docked/input/modal-input, `inline`, date `range`, `end-value`, `end-name`; month/year navigation, keyboard navigation, min/max validation, confirm/cancel                             |
| `m3-time-picker`                                                          | `input`           | `variant` dial/scroll/input, `format` 12 or 24, `inline`, min/max; AM/PM, hour/minute selection, input mode, confirm/cancel                                                                                    |
| `m3-scroll-field`                                                         | `fields`          | `options` property or numeric `min`/`max`/`step`, `loop`, `size` small/medium/large, `input-mode`; swipe, scroll, keyboard, typed value, form participation                                                    |
| `m3-search`, `m3-search-view`                                             | `input`, `fields` | Search input or docked/full-screen search experience, `suggestions` property, `value`, `label`, `placeholder`, `search` event and results slot                                                                 |
| `m3-filled-text-field`, `m3-outlined-text-field`                          | `updated`         | Expressive surface and shape with upstream validation, form and text-input API                                                                                                                                 |
| `m3-text-field-group`                                                     | `fields`          | Connected vertical or `horizontal` arrangement of filled or outlined fields                                                                                                                                    |
| `m3-filter-chip`, `m3-input-chip`, `m3-assist-chip`, `m3-suggestion-chip` | `updated`         | Expressive corner/selection styles, upstream chip interactions; `person` for rounded people input chips                                                                                                        |
| `m3-list`, `m3-list-item`                                                 | `updated`         | Standard or segmented, single/multiple/none selection, selected state, native upstream slots and keyboard navigation; `change.detail.values`                                                                   |
| `m3-menu`, `m3-menu-item`                                                 | `updated`         | Standard/vibrant menus, selection treatment, upstream submenu and keyboard API; `showAt(x, y)` for context menus                                                                                               |
| `m3-dialog`                                                               | `updated`         | Basic/full-screen, existing `md-dialog` slots and `show()`/`close()`                                                                                                                                           |
| `m3-top-app-bar`                                                          | `navigation`      | `variant` small/search/medium-flexible/large-flexible (legacy medium/large also work), `center-title`, `sticky`, scroll color; slots `navigationIcon`, `title`, `subtitle`, `actionItems`, and default content |
| `m3-toolbar`                                                              | `navigation`      | `docked`, `floating`, `vertical`, `vibrant`; action and `fab` slots                                                                                                                                            |
| `m3-bottom-app-bar`                                                       | `navigation`      | Baseline bottom bar, `sticky`, action and `fab` slots                                                                                                                                                          |
| `m3-navigation-bar`, `m3-navigation-tab`                                  | `updated`         | Vertical/horizontal/adaptive (`horizontal`, `adaptive` on bar); upstream active index, icons, badge and keyboard API                                                                                           |
| `m3-navigation-rail`, `m3-navigation-item`                                | `navigation`      | Collapsed/expanded; `modal`, `adaptive`, `open`, `show()`, `close()`; navigation item `href`/`active`, icon and header slots                                                                                   |
| `m3-bottom-sheet`                                                         | `feedback`        | Modal or `standard`, `expanded`, optional draggable handle, `show()`/`close()`, `close` event                                                                                                                  |
| `m3-side-sheet`                                                           | `sheets`          | Standard/modal, logical start/end `placement`, `open`, `show()`/`close()`, `close` event; headline, content, actions slots                                                                                     |
| `m3-carousel`                                                             | `containment`     | Multi-browse, hero, uncontained, full-screen `variant`; `vertical`, `pagination`, `scrollItems(direction)`, `goTo(index)`, item sizing tokens                                                                  |
| `m3-tooltip`                                                              | `feedback`        | Plain/rich, `text`, `headline`, `placement`, content and actions slots                                                                                                                                         |
| `m3-snackbar`                                                             | `feedback`        | `label-text`, `timeout-ms`, `open`, `action`, `dismissible`, `show(message?)`, `close(reason?)`; close event has `detail.reason`                                                                               |

The input, picker, scroll field and slider elements participate in native forms. Date values use `YYYY-MM-DD`, time values use `HH:mm`; range dates submit start and end fields separately. Picker selection can be confirmed or canceled without modifying the committed field value.

```html
<form>
  <m3-date-picker
    name="start"
    end-name="end"
    range
    label="Travel dates"
    value="2026-12-23"
    end-value="2026-12-28"
  ></m3-date-picker>
  <m3-time-picker
    name="departure"
    label="Departure"
    variant="dial"
    format="24"
  ></m3-time-picker>
  <m3-scroll-field
    name="guests"
    label="Guests"
    min="1"
    max="12"
    value="2"
  ></m3-scroll-field>
  <m3-button type="submit">Continue</m3-button>
</form>
```

## Theme and design system

Import `m3-web-kit/theme.css` once. Set `data-m3-theme="light"` or `"dark"` on any themed subtree. Upstream and Expressive components share the Material CSS color roles.

Use Google's HCT color utilities (2025 color specification) for dynamic schemes. Source color, variant, contrast and light/dark mode are configurable.

```js
import {
  applyTheme,
  createTheme,
  spring,
  shapeNames,
  shapePath,
  morphShapePath,
} from "m3-web-kit/design";
import "m3-web-kit/theme.css";

applyTheme(document.documentElement, "#006b5f", {
  dark: false,
  variant: "expressive",
  contrast: 0,
});
const darkTokens = createTheme("#006b5f", { dark: true });
const motion = spring(380, 0.8); // duration, CSS linear() easing, sampled response
const heart = shapePath("Heart"); // normalized SVG path data
const intermediate = morphShapePath("Circle", "Flower", 0.5);
console.log(shapeNames.length); // 35
```

Color variants are expressive, tonal-spot, vibrant, fidelity, content, neutral, monochrome, rainbow, and fruit-salad. `theme.css` includes all 15 baseline and 15 emphasized typography styles as size, weight, font, tracking and line-height tokens; the shape corner scale, state opacities, spacing and motion variables are also available. Set `data-m3-motion="standard"` for the standard easing scheme. `motionSchemes` exposes numeric presets for fast/default/slow spatial and effects springs.

To display or clip content using the Material shape library:

```html
<m3-shape
  shape="Circle"
  morph-to="Flower"
  progress="0.5"
  style="--m3-shape-size: 96px; color: var(--md-sys-color-primary)"
>
  <span>Hi</span>
</m3-shape>
```

The optional `m3-adaptive-layout` scaffold (`m3-web-kit/layout`) accepts a `header`, `rail`, `navigation-bar`, `support`, and default content slot. It switches navigation from bottom bar to rail at 600px and makes the supporting pane available at 840px.

### Expanded showcases in 0.5.0

The documentation uses larger preview cards and full-width interactive example stages. Component pages include labelled interaction states, sticky section navigation, and a component visual beside specification tokens. The library adds optional overflow to button groups and toolbars, collapsible extended FABs, detached side sheets, multi-aspect uncontained carousels with Show all, locale-aware calendars, and expandable or swipe-reveal list items. The [specification audit](../MATERIAL3-SPEC-AUDIT.md) records the verified behaviors and remaining independent comparisons.

### Desktop and adaptive interactions

Try the [inbox demo](https://m3-web-kit.pages.dev/inbox) and open its Controls tab for the shortcuts and motion samples.

- Set `draggable` on `m3-list` to enable drag reordering and Alt+Up or Alt+Down. For touch controls, call `list.moveItem(row, -1)` or `list.moveItem(row, 1)`. The method returns a boolean. The `reorder` event includes the moved item, zero-based `from` and `to` positions, and ordered `values`. With `selection="multiple"`, Shift-click selects a range, Ctrl-click or Command-click toggles a row, and Ctrl+A or Command+A selects all enabled rows.
- Call `const dispose = menu.bindContext(row, overflowButton)` on an `m3-menu`. The button is optional. Right-click, long press, Shift+F10 and the Menu key open the menu. Read `menu.contextTarget` to identify the row. Call `dispose()` when removing the target.
- Set `pane="main"` on `m3-adaptive-layout` to opt into container-based layout. Put details in the `support` slot. Call `showSupport()` to open the detail and `showMain()` to return. At 840 CSS pixels both panes are visible. Set `--m3-layout-height` for independently scrolling panes.
- Wrap `md-tabs` followed by one panel per tab in `m3-tab-panels`. The wrapper connects the tabs to their panels by order and hides inactive content. Use the upstream `auto-activate` attribute to switch on arrow navigation.
- `desktopMotion(size, distance)` returns `duration` and `easing` for Web Animations. The kit chooses fast, default or slow expressive spatial springs when size plus absolute travel crosses 240 and 720 CSS pixels. Reduced motion sets duration to zero.

### FAB transformations and motion in 0.6.0

Use `appear` to animate an entering FAB. Give a FAB a `transform-target` ID pointing to a hidden, positioned destination surface, or call `fab.transformTo(surface)` directly. Use `await fab.restore()` from the destination's close action. The transform measures the actual viewport bounds and respects reduced motion. `transform-change` reports the final expanded state.

```html
<m3-fab appear transform-target="compose" label="Compose">
  <m3-icon name="edit"></m3-icon>
</m3-fab>
<section id="compose" hidden style="position:fixed;inset:16px;background:var(--md-sys-color-surface-container);border-radius:24px">
  <m3-button onclick="document.querySelector('m3-fab').restore()">Close</m3-button>
</section>
```

The twelve motion presets use the Compose-derived spring solver and sampled CSS curves. The scroll field keeps the published 200px container height and uses the Compose source's 52px item slots. Set `--m3-scroll-field-height: 120px` for the compact native baseline. Its medium minimum width follows the 120px token; the 144px guideline can be applied using `--m3-scroll-field-min-width`.

### AndroidX reference verification

The root package and `m3-web-kit/selection` export `m3-checkbox`, `m3-radio`, and `m3-switch`. They retain Material Web keyboard and form behavior and use the AndroidX checkmark path and spring trajectories. Set `focus-indication="layer"` for the native state-layer focus option. The default is the newer inset focus ring.

Set `data-m3-platform="android"` on the document root for the self-hosted Roboto variable typeface. The default typography uses Google Sans Flex.

The bottom sheet exposes `predictive-back-progress` (or the `predictiveBackProgress` property), a normalized 0–1 controlled progress value. Its geometry follows the AndroidX 48dp horizontal and 24dp vertical scale distances.

The repository's `NATIVE-ANDROID-AUDIT.md` documents the pinned native golden archive, the per-family coverage, measured RGB errors, and remaining verification limits. The reproducible `scripts/native-pixel-audit.mjs` comparator accepts a local directory of AndroidX golden images.

The standard side sheet reserves layout width when opened; the modal sheet uses a scrim. Detached sheets use 16px margins and corners. Set `predictive-back-progress` (0–1) and `predictive-back-edge` (`left` or `right`) to drive the side-sheet back transform from a platform gesture or application navigation.
