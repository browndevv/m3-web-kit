# Material 3 specification audit

The original audit compares `m3-web-kit` 0.3.0 with the public Material 3 catalog at [m3.material.io/components](https://m3.material.io/components), including the 2026 Expressive updates, scroll fields, and the December 2026 catalog. Official pages were read on 23 December 2026. The library is an independent web implementation. Google lists many Expressive web implementations as unavailable, so this comparison uses the published design specs, not an official Material web runtime.

## Method

Each catalog family was checked against its overview, guidelines, and specs pages, then against the local `m3-*` / `md-*` implementation and the dedicated documentation page. The review covers anatomy, variants, recommended replacements, and the measurements that the current code can be inspected for. It is a design-and-API audit. It is not a pixel screenshot certification of every state, density, or locale.

Status meanings:

- **Matches**: the public API and visible behavior follow the current Material 3 guidance for that family.
- **Partial**: the family is usable and recognizably Material 3, but it misses a current variant, measurement, or recommended replacement.
- **Gap**: the current implementation diverges from the published spec in a way that a product using it would notice.

## Summary

The family table below is the original 0.3.0 review. Later sections, including the 0.5.0 resolution register and the 0.8.0 follow-ups, supersede those rows where the implementation has changed.

| Family | Status | Main finding |
| --- | --- | --- |
| Button groups | Matches | Standard groups stay on one line. Connected extra-small inner corners are 4dp, and connected groups now use intrinsic sizing, preserving 2dp spacing and compact icon geometry. |
| Buttons | Matches | `m3-button` has Expressive sizes, shapes, toggle, and the five color styles. Baseline `md-*` buttons remain available. |
| Extended FABs | Partial | Sizes and color roles exist. Size names use `s/m/l`, and scroll collapse is not wired. |
| FAB menu | Partial | Items use medium-button 56dp measurements, a contrasting 56dp close button, and a 4dp web gap. The compatibility menu now morphs the close shape and animates the actions; the reference menu provides Compose-derived choreography. |
| Floating action buttons | Partial | `m3-fab` has standard, medium, and large sizes. The small FAB remains, and web tooltips are missing. |
| Icon buttons | Partial | Default color is filled, selected icons fill automatically, and the label is used as a tooltip title. A dedicated tooltip host is still missing. |
| Segmented buttons | Partial | Baseline outlined segmented buttons work. Expressive guidance now prefers connected button groups. |
| Split buttons | Partial | Inner corners morph on hover and focus. There is still no dedicated leading-icon slot. |
| Date pickers | Partial | Month and year menus, range secondary-container, 48dp days, and Home/End/Page keys exist. Docked and typed entry now use an outlined `YYYY-MM-DD` text field. |
| Time pickers | Partial | Dial uses `layout="auto"`. Inline scroll and input pickers are uncontained. Docked entry now uses an outlined `HH:MM` text field. |
| Loading indicator | Matches | Default and contained morphing indicators are present, with a 48dp default size. |
| Progress indicators | Partial | Flat circular size is 40dp and wavy is 48dp. Linear indicators inset 4dp. Baseline `md-*` progress remains pre-Expressive. |
| Navigation bar | Partial | Active indicator is 56dp and the active label is secondary. The bar is still built on the Material Web labs bar. |
| Navigation drawer | Partial | Standard and modal drawers are the Material Web baseline. Expressive guidance now prefers an expanded rail. |
| Navigation rail | Partial | Collapsed width is 96dp with square corners, and adaptive expansion starts at 840dp. Badge and FAB slots are still incomplete. |
| Bottom sheets | Partial | Compact 72dp and wide 56dp margins, continuous drag, and scrim dismiss are present. The compatibility sheet now has token-based enter and exit motion. |
| Side sheets | Partial | The standard sheet uses the dialog role. Detached margins and the optional back icon are still missing. |
| App bars | Partial | Search bars stretch in the search variant, and flexible bars use the larger min heights. Collapse-to-small is still missing. |
| Badges | Matches | `m3-badge` hosts the icon, places the badge, and truncates counts above 999 to `999+`. |
| Cards | Matches | `m3-filled-card`, `m3-outlined-card`, and `m3-elevated-card` add 16dp padding and hover, focus, pressed, and disabled states. |
| Carousel | Partial | Default spacing is 8dp and content padding is 16dp. Uncontained multi-aspect-ratio is still missing. |
| Checkboxes | Matches | `md-checkbox` follows the current checkbox anatomy and states. |
| Chips | Partial | Filter leading icons use on-surface-variant, and input chips remove on Backspace or Delete. Assist and suggestion chips remain first-class. |
| Dialogs | Partial | Full-screen dialogs use a 56dp header, close icon, surface-container-high, and a 560dp maximum above 600dp. |
| Divider | Matches | `m3-divider` adds 8dp margins, start-edge inset, middle inset, and a vertical orientation. |
| Lists | Partial | Segmented radii, named lists, listitem roles, expandable rows, and swipe reveal are in place. Baseline `md-list` remains available. |
| Menus | Partial | Standard menus use surface-container-low, selected items use tertiary-container, and vibrant menus are tertiary-based. |
| Radio button | Matches | `md-radio` follows the current radio anatomy and states. |
| Scroll fields | Partial | Medium minimum width is 144dp. The selected container treatment is still a focus outline. |
| Search | Partial | Contained 56dp bars, 360–720dp width, docked and full-screen views, and listbox results are present. Avatar and trailing icon slots are optional only. |
| Sliders | Matches | `m3-slider` provides standard, centered, range, vertical, sizes, stops, and inset icons. Baseline `md-slider` remains. |
| Snackbar | Partial | Extra-small 4dp corners match the vendored token. Snackbars with an action stay until acted on. Two-line layout is still missing. |
| Switches | Matches | `md-switch` follows the current switch anatomy, including icons. |
| Tabs | Matches | Primary and secondary tabs follow the Material Web baseline, which still matches the current tab specs. |
| Text fields | Partial | Focused labels use on-surface-variant and supporting text uses the Expressive 2dp / 12dp metrics. |
| Toolbars | Partial | The default toolbar is floating with a 16dp margin. Overflow, scroll hide, and collapse-to-FAB are still missing. |
| Tooltips | Matches | Plain tooltips use 8dp padding, 24dp min height, and default above placement. Rich tooltips use surface-container and tooltip semantics. |

Additional patterns that are not current Material 3 catalog families: icons, banner, autocomplete, and data table.

## Actions

### Button groups

Official spec: [button groups](https://m3.material.io/components/button-groups/specs).

`m3-button-group` supports standard and connected groups, extra-small through extra-large sizes, round and square shapes, and single, multiple, and required selection. Connected extra-small inner corners are 4dp. Standard groups stay on one line. Connected groups stretch to the host width. Tests confirm press expansion and required single selection.

Remaining notes:

- There is no trailing overflow menu, and arrow-key selection is not a group pattern.

### Buttons

Official spec: [buttons](https://m3.material.io/components/buttons/specs).

`m3-button` supports extra-small through extra-large sizes, round and square shapes, toggle selection, and elevated, filled, tonal, outlined, and text styles. Browser tests confirm the five container heights against the published source tokens. Baseline `md-filled-button` and the other Material Web buttons remain available. Those baseline buttons keep the 40dp height, 24dp padding, and 18dp icons.

Minor deltas on `m3-button`: labels can wrap. Toggle is available on elevated, filled, tonal, and outlined styles, matching the official toggle-button set. The text style rejects toggle.

### Extended FABs

Official spec: [extended FAB](https://m3.material.io/components/extended-fab).

`m3-extended-fab` provides small, medium, and large extended FABs and the current color roles. Heights 56 / 80 / 96 and icons 24 / 28 / 36 are covered by tests. The public size values are `s`, `m`, and `l`. The spec names these sizes directly.

Gaps:

- CSS includes a collapsed class, but the element never sets it, so scroll collapse to a FAB is missing.
- The surface color style has no matching rule.

### FAB menu

Official spec: [FAB menu](https://m3.material.io/components/fab-menu/specs).

`m3-fab-menu` opens a set of related actions and closes on selection or Escape. Items use medium-button measurements: 56dp height, 24dp padding, 24dp icons, and a fully rounded 28dp shape. The close control is 56dp and switches to the stronger primary / on-primary set while the menu is open. The web gap is 4dp. Items use `menu` / `menuitem` semantics and arrow-key navigation.

Remaining notes:

- There is no FAB-to-close morph, no 2–6 item constraint, and no pairing with medium or large FABs.
- The library vendors a `.m3e-fab-menu` stylesheet. `m3-fab-menu` does not use it.

### Floating action buttons

Official spec: [FABs](https://m3.material.io/components/floating-action-button/specs).

`m3-fab` supports the standard, medium, and large FABs and the current color roles. `size="s"` is the standard 56dp FAB. `size="xs"` still maps to the small FAB, which the spec lists as no longer recommended. `md-fab` remains as the baseline element and defaults to the surface color. The label is exposed as a `title` tooltip.

Gaps:

- `m3-fab` inherits toggle from the button base. FABs are not a toggle component in the spec.
- There is no appear, container-transform, or FAB-menu transition.

### Icon buttons

Official spec: [icon buttons](https://m3.material.io/components/icon-buttons/specs).

`m3-icon-button` supports five sizes, narrow/default/wide widths, round and square shapes, toggle selection, and filled, tonal, outlined, and standard colors. The default color is filled. Selected icons fill automatically unless `selected-icon` is supplied. The label is used as a `title` tooltip. Tests confirm all fifteen size-and-width combinations against the published tokens.

Gaps:

- Baseline `md-*` icon buttons remain 40×40 with a 24dp icon and no Expressive sizes, widths, or square shape.

### Segmented buttons

Official spec: [segmented buttons](https://m3.material.io/components/segmented-buttons/specs).

The library exposes Material Web outlined segmented buttons. Those still match the baseline segmented-button spec. The current Material 3 guidance says segmented buttons are no longer recommended and should be replaced with a connected button group. The button-groups page covers that replacement, but the segmented-buttons page still presents the baseline control as the family implementation.

### Split buttons

Official spec: [split buttons](https://m3.material.io/components/split-button/specs).

`m3-split-button` supports extra-small through extra-large sizes and elevated, filled, tonal, and outlined colors. The trailing button opens a menu, and keyboard interaction is covered by tests. Inner corners morph on hover, focus, press, and open menu. The trailing icon uses `m3-icon`.

Gaps:

- There is no dedicated leading-icon slot.

## Text input

### Date pickers

Official spec: [date pickers](https://m3.material.io/components/date-pickers/specs).

`m3-date-picker` supports modal calendar, docked calendar, range selection, and typed input. Confirm and cancel keep the draft separate from the committed value. Month and year use menu selects. Range in-between dates use secondary-container. Day targets are at least 48×48dp. Keyboard support includes arrows, Home/End, and Page Up/Down. Confirm uses a text button.

The docked and typed entry fields are outlined text fields with a `YYYY-MM-DD` placeholder. Calendar input mode uses the same text format. Locale-aware week starts, outside-month cells, a modal close icon, and a calendar divider were added in the later resolution register.

Remaining notes:

- Weekday labels and typed dates follow the documented `YYYY-MM-DD` value format.

### Time pickers

Official spec: [time pickers](https://m3.material.io/components/time-pickers/specs).

`m3-time-picker` supports dial, scroll, and input variants, 12-hour and 24-hour cycles, AM/PM, and a keyboard toggle. The dial uses `layout="auto"`. Inline scroll and input pickers are uncontained and hide Cancel/OK.

The docked entry field is an outlined text field with an `HH:MM` placeholder.

Remaining notes:

- The spec dial is modal. The local dial can render `inline`.

A layout bug found during this audit is fixed: shadow-root styles declared component layers before base layers, so dial labels lost `position: absolute`. After the fix, hour and minute selection work and the dialog no longer scrolls under the action row.

### Scroll fields

Official spec: [scroll fields](https://m3.material.io/components/scroll-fields/specs). Guidelines: [scroll field sizing](https://m3.material.io/components/scroll-fields/guidelines).

`m3-scroll-field` supports swipe, adjacent-value taps, typed entry, looping, custom options, and small/medium/large sizes. Minimum widths are small 100dp, medium 144dp, and large 186dp. Tests confirm stepping, typed commit, and the 200dp default wheel.

Gaps:

- Spec anatomy includes a selected container and selected active number. Local focus is a 3px primary outline on the wheel.
- Only previous, current, and next values are rendered. Inactive 48dp targets stay inside the overflow-hidden wheel.

### Search

Official spec: [search](https://m3.material.io/components/search/specs).

Current search has a contained Expressive style, a 56dp bar, 360–720dp width, and docked or full-screen views. Divided baseline search is no longer recommended.

`m3-search` is a contained 56dp bar with a leading search icon, visually hidden label, and 24dp / 12dp unfocused and focused padding.

`m3-search-view` uses the same contained bar, opens a docked or full-screen results surface, and exposes suggestions as a listbox with arrow-key navigation and a clear control.

Remaining notes:

- Avatar and extra trailing icon buttons are available only through the trailing slot.
- Search bars show the kit 8% hover and 10% press state layers.

### Text fields

Official spec: [text fields](https://m3.material.io/components/text-fields/specs).

`m3-filled-text-field` and `m3-outlined-text-field` use 16dp corners, hide the baseline active indicator, and keep the label inside the container. Focused labels use on-surface-variant. Supporting text uses 2dp top padding and a 12dp line. Tests confirm the 16px outlined radius and the hidden indicator. `m3-text-field-group` provides connected vertical and horizontal groups.

Gaps:

- `m3-outlined-text-field` extends the filled Material Web field and draws the outline in CSS.
- Connected-group corners are local CSS: 24px outer and 8px inner.
- Baseline `md-filled-text-field` and `md-outlined-text-field` remain available.

## Containment

### Bottom sheets

Official spec: [bottom sheets](https://m3.material.io/components/bottom-sheets/specs).

`m3-bottom-sheet` supports modal and standard sheets, an optional drag handle, and expand/collapse. Width is capped at 640dp. Compact windows keep a 72dp top margin. Windows above 640dp use 56dp margins. Drag translates the sheet continuously, and a scrim click dismisses the modal sheet.

Gaps:

- There is no enter/exit slide.

### Cards

Official spec: [cards](https://m3.material.io/components/cards/specs).

`m3-filled-card`, `m3-outlined-card`, and `m3-elevated-card` keep the Material Web 12dp corners and color roles, add 16dp padding, and support `interactive` hover, focus, pressed, and disabled states. Elevated interactive cards raise elevation on hover. Baseline `md-*` cards remain available.

Remaining notes:

- Interactive cards expose hover, focus, press, and a 16% dragged state layer.

### Carousel

Official spec: [carousel](https://m3.material.io/components/carousel/specs).

`m3-carousel` supports multi-browse, uncontained, hero, centered hero, and full-screen layouts, including vertical paging and resize-aware keylines. Default item spacing is 8dp. Default content padding is 16dp, and full-screen padding is 0. Tests confirm keyline sizes and snap offsets.

Gaps:

- The spec also defines an uncontained multi-aspect-ratio layout. That variant is not implemented.
- There is no “Show all” control. The track is focused with `tabindex="0"`.
- Reduced motion only disables animation. It does not remove parallax or equalize item sizes.
- Items have no hover or pressed state layer.

### Dialogs

Official spec: [dialogs](https://m3.material.io/components/dialogs/specs).

Basic dialogs use Material Web, which matches the 28dp shape and 280–560dp width. `m3-dialog` adds a full-screen variant with a 56dp header, close icon, surface-container-high, and a 560dp maximum above 600dp.

Gaps:

- Basic dialogs are alert dialogs only when `type="alert"` is set.

### Divider

Official spec: [divider](https://m3.material.io/components/divider/specs).

`m3-divider` provides a 1px outline-variant line, 8dp top and bottom margins, start-edge `inset`, `middle` inset, and a vertical orientation. Baseline `md-divider` remains available.

### Lists

Official spec: [lists](https://m3.material.io/components/lists/specs).

`m3-list` and `m3-list-item` add segmented grouping and single or multiple selection on top of Material Web lists. Unselected items use surface. Segmented unselected radii are 4dp inner and 16dp outer. Selected items use 16dp corners. Lists keep Material `list` / `listitem` roles, drop invalid `aria-selected` on list items, and expose the current item with `aria-current`. Baseline `md-list` remains available.

Gaps:

- Expandable and swipeable items are 52dp. Swipe tracks the pointer through initiate, action, and revealed states.

### Menus

Official spec: [menus](https://m3.material.io/components/menus/specs).

`m3-menu` adds rounded items and a vibrant color option on top of Material Web menus. Standard menus use surface-container-low. Selected items use tertiary-container. Vibrant menus use tertiary-container. Keyboard navigation still works. `m3-menu-item` sets a 48dp height.

Gaps:

- Grouped layout, submenu shape morphing, and the 280dp baseline max width are missing.
- Unstyled `md-menu-item` stays 56px with 16px padding. Baseline padding is 12dp.

### Side sheets

Official spec: [side sheets](https://m3.material.io/components/side-sheets/specs).

`m3-side-sheet` supports standard and modal sheets, start and end placement, 24dp padding, and a 400dp maximum width. Both standard and modal sheets use the dialog role. Modal sheets dismiss on Escape and outside click.

Gaps:

- There is no optional back icon, divider, or 72dp action bar.
- Detached 16dp margins and the standard-sheet edge divider are missing.
- There is no open/close motion. A standard sheet does not shrink the page body.

## Communication

### Badges

Official spec: [badges](https://m3.material.io/components/badges/specs).

`m3-badge` wraps an icon or navigation item, places a small or large `md-badge` on the top trailing corner, and truncates counts above 999 to `999+` and labels to four characters. Baseline `md-badge` remains available.

### Loading indicator

Official spec: [loading indicator](https://m3.material.io/components/loading-indicator/specs).

`m3-loading-indicator` supports the default and contained variants, a seven-shape morph, and a 48dp default size. The spec allows scaling from 24dp to 240dp through `--m3-loading-indicator-size`. This family matches.

Minor API notes: `active="false"` forces progress `0` rather than hiding the indicator, and a `progress` property can drive a determinate morph.

### Progress indicators

Official spec: [progress indicators](https://m3.material.io/components/progress-indicators/specs).

`m3-linear-progress` and `m3-circular-progress` support determinate and indeterminate behavior, flat and wavy shapes, and configurable thickness. Flat circular size is 40dp. Wavy circular size is 48dp. Linear indicators inset 4dp. Linear determinate includes a stop indicator. Baseline Material Web progress elements remain available.

Gaps:

- `md-linear-progress` and `md-circular-progress` remain pre-Expressive: no wavy shape, square track, and surface-container-highest track.

### Snackbar

Official spec: [snackbar](https://m3.material.io/components/snackbar/specs). Guidelines: [snackbar behavior](https://m3.material.io/components/snackbar/guidelines).

`m3-snackbar` uses inverse surface colors, an optional action, and an optional dismiss control. The container uses the extra-small 4dp shape token. Snackbars with an action stay until the action or dismiss. Default timeout is 5000ms, with hover and focus pause.

Gaps:

- There is no two-line 68dp layout and no long-action third line.
- There is no enter/exit motion and no single-snackbar queue on `m3-snackbar`.

### Tooltips

Official spec: [tooltips](https://m3.material.io/components/tooltips/specs).

`m3-tooltip` supports plain and rich tooltips, hover and focus, and Escape dismissal. Plain tooltips use inverse colors, 8dp padding, a 24dp minimum height, and default above placement. Rich tooltips use surface-container, 12 / 16 / 8 padding, and `role="tooltip"`. The trigger uses `aria-describedby`.

## Navigation

### App bars

Official spec: [app bars](https://m3.material.io/components/app-bars/specs).

`m3-top-app-bar` supports small, search, medium-flexible, and large-flexible variants, centered titles, sticky positioning, and a scrolled color change. The search variant stretches a slotted `m3-search` or `m3-search-view`. Flexible bars use the larger min heights and subtitle sizes.

Gaps:

- Medium-flexible and large-flexible bars do not collapse to the small bar on scroll.
- There is no image slot, hide-on-scroll, or nested-scroller detection. Scroll uses `window.scrollY`.

### Navigation bar

Official spec: [navigation bar](https://m3.material.io/components/navigation-bar/specs).

`m3-navigation-bar` supports vertical and horizontal items. The active indicator is 56dp, and the active label uses secondary. The container height is 64dp.

Gaps:

- The current bar is still the Material Web labs bar with a restyled active indicator. Baseline `md-navigation-bar` remains 80dp.
- Horizontal items hide the pill and paint the whole tab.
- `hideInactiveLabels` can hide labels. Tabs use tablist roles rather than navigation landmarks.

### Navigation drawer

Official spec: [navigation drawer](https://m3.material.io/components/navigation-drawer/specs).

Standard and modal drawers come from Material Web. Width is 360dp, with end-edge 16dp radii. The current spec says the drawer is no longer recommended and should be replaced by an expanded navigation rail.

Gaps:

- Container color defaults to `#fff` rather than surface / surface-container-low.
- Modal scrim opacity is 0.04. Material 3 scrim is 32%.
- Default `pivot` is `end`.
- There is no drawer destination component with the 56×336dp active indicator. The older demo slotted list items.

### Navigation rail

Official spec: [navigation rail](https://m3.material.io/components/navigation-rail/specs).

`m3-navigation-rail` supports collapsed and expanded widths, a modal expanded rail, and a menu button that expands or collapses the rail. Collapsed width is 96dp with square corners. Adaptive expansion starts at 840dp. The menu icon switches to `menu_open` when expanded. Active labels use secondary.

Gaps:

- Expanded items keep a 32px icon pill rather than a 56dp horizontal indicator.
- Badge slots, filled-icon swap, and FAB-to-extended-FAB transition are missing.

### Tabs

Official spec: [tabs](https://m3.material.io/components/tabs/specs).

Primary and secondary tabs come from Material Web and still match the current tab variants, divider, and active indicator. This family matches.

Minor deltas: an optional badge is not a first-class tab slot, and the primary indicator inset is not explicit.

### Toolbars

Official spec: [toolbars](https://m3.material.io/components/toolbars/specs).

`m3-toolbar` supports docked and floating toolbars, vertical floating layout, vibrant color, and a FAB slot. The default toolbar is floating with a 16dp margin. Height is 64dp.

Gaps:

- Docked item spacing should be 32dp. Local docked layout uses `space-between`.
- There is no overflow menu, scroll hide, or collapse-to-FAB.
- `m3-bottom-app-bar` remains available. The spec says the bottom app bar is no longer recommended and should be replaced by a docked toolbar.

## Selection

### Checkboxes

Official spec: [checkbox](https://m3.material.io/components/checkbox/specs).

`md-checkbox` provides the 18dp container, 2dp corners, and 48dp target. This family matches. The adjacent label is author-supplied.

### Chips

Official spec: [chips](https://m3.material.io/components/chips/specs).

Filter and input chips use the 2026 Expressive updates: 12dp corners, 4dp icon spacing, and a fully rounded selected or person shape. Filter leading icons use on-surface-variant. Input chips remove on Backspace or Delete. Tests confirm the selected filter-chip radius.

Gaps:

- Assist and suggestion chips are still implemented. The spec says those variants are no longer recommended and should be replaced with extra-small buttons.
- Chip-set role is `toolbar`. Single-select chips should use radio semantics.
- Multi-action 88dp minimum width is not enforced.

### Radio button

Official spec: [radio button](https://m3.material.io/components/radio-button).

`md-radio` provides the current radio control. This family matches. A `radiogroup` label is left to the author.

### Sliders

Official spec: [sliders](https://m3.material.io/components/sliders/specs).

`m3-slider` supports standard, centered, and range sliders, horizontal and vertical orientation, extra-small through extra-large sizes, stops, value labels, and inset icons. Hover shows the kit 8% handle state layer. Tests confirm vertical keyboard interaction. This family matches.

Baseline `md-slider` remains available with the older 4dp track and circular handle. New screens should use `m3-slider`.

### Switches

Official spec: [switch](https://m3.material.io/components/switch/specs).

`md-switch` provides the current track, handle, and icon configurations. This family matches.

## Additional patterns

These elements are documented because the library ships them. They are not current Material 3 catalog families.

| Pattern | Notes |
| --- | --- |
| Icons | `m3-icon` uses Material Symbols Rounded from the theme. This follows current Material icon guidance. |
| Banner | `m3-banner` is a first-release inline message. Material 3 does not currently list banners as a catalog component. |
| Autocomplete | `m3-autocomplete` is a suggestion field on the shared input core. Material 3 points limited choice to menus or combo boxes, not this control. |
| Data table | `m3-data-table` is a simple table container. Material 3 does not currently list data tables as a catalog component. |

## Cross-cutting notes

- The root package registers `m3-*`, `md-*`, and `m3e-*` elements. Documentation pages show the library API. The `/reference` page maps each family to the source-derived `m3e-*` elements or CSS contracts.
- Several families still depend on Material Web 2.5.0. That is appropriate for baseline components whose specs have not changed, and incomplete for families whose Expressive update replaced the baseline design.
- Official Material pages currently list web implementations as unavailable for many Expressive components, including loading indicator, button groups, and several navigation updates. This library fills that gap independently.
- Browser tests cover registration, keyboard behavior, forms, and selected token measurements. They do not certify every spec measurement in this audit.

## Original follow-up register (0.4.0)

1. Finish navigation: flexible navigation bar, rail badge/FAB slots, and expanded-rail replacement for drawers.
2. Replace remaining baseline-only families the spec now marks as not recommended: small FAB, segmented buttons, assist/suggestion chips, navigation drawer, and bottom app bar.
3. Add the remaining motion and overflow behaviors: Extended FAB collapse, toolbar overflow, and independent checks of the complete FAB-menu choreography.
4. Finish picker chrome: outlined date/time entry fields and modal date-picker divider/close anatomy.

## Documentation and verification follow-up (0.4.0)

The documentation index now follows the current public Material catalog grouping and renders visual thumbnails for all 37 families and four additional patterns. The dedicated pages contain live variants, expandable source, token groups, usage, API, guidelines, and accessibility guidance. The package theme drives the app bar, navigation, cards, controls, typography, focus states, and preview surfaces.

The browser checks compare 1,700 combinations of common and icon buttons with the pinned source CSS in light and dark themes. They also exercise exact size and spacing, real pointer and keyboard interactions, FAB and split-button sizes, connected group geometry, all carousel layouts and resize/RTL behavior, and time-dial label geometry. The compatibility FAB menu, snackbar, sheets, tooltips, search view, and navigation rail now use Material motion tokens, with reduced-motion handling. The documentation route audit covers all 41 pages at compact widths. These checks supplement the original per-family review; they do not establish independent pixel certification for every platform, density, variant and interaction state.

The travel imagery in the visual examples is a generated four-photo contact sheet bundled with the documentation. It depicts a Mediterranean coast, alpine lake, greenhouse and Lisbon street. All interface previews use live component markup.


## 0.5.0 resolution and verification register

The preceding sections record the earlier audit. The following entries describe the current release and supersede the older findings where the behavior has changed. The source-derived elements and CSS in the reference catalog remain available for all 37 families. Deprecated baseline elements remain importable to preserve existing applications.

| Audit finding | Implemented in 0.5.0 | Verification |
| --- | --- | --- |
| Button group overflow and directional keys | `m3-button-group overflow` measures available width using the reference visible-count function, offers trailing choices in a menu, and forwards activation to the group. Left, Right, Home and End navigate enabled choices. | Overflow selection and contiguous 2dp spacing browser tests. |
| Extended FAB scroll collapse | `collapsed`, `scroll-collapse` and `scroll-target` reduce the label track and container to the icon FAB, restoring it at scroll end. | Measured 56px collapsed width, restored width, and reduced-motion tests. |
| FAB menu sizing and choreography | Standard, medium and large compatibility triggers, reference spring-driven menu, and open, close and keyboard previews. | Existing keyboard and dismissal tests; source choreography exposed through `m3e-fab-menu`. |
| Icon button fill restoration | Selection fills the icon and deselection restores its original fill. | Select/deselect browser test. |
| Segmented button recommendation | Connected group selectable replacement is visibly demonstrated. | Native and connected-selection tests. |
| Split button anatomy | Dedicated leading icon slot accepts a Material Symbol. | Existing 20 configuration and keyboard tests. |
| Date/time entry chrome and calendar anatomy | Native form controls use rounded inside-label containers; locale-aware week starts and outside-month cells; modal close and calendar divider. | Existing form and calendar/clock interaction tests. |
| Sheets | Detached 16px margins, optional back action, divider, 72px action row; enter/exit motion. | Detached dimensions, back event, modal Escape and reduced-motion tests. |
| Carousel | Variable-width uncontained layout, Show all reflow, hover/press layers, reduced-motion uniform sizes. | Keyline interpolation, all layouts, multi-aspect dimensions, show-all, RTL and vertical resize tests. |
| List | 88px three-line minimum token, expandable content, swipe-reveal action slots and keyboard-reachable More actions. | Expansion and alternative reveal control tests. |
| Card drag state | Interactive cards expose the dragged state-layer opacity. | State CSS review. |
| Snackbar | Multiline 68px configuration and action-on-new-line layout; queue available on reference snackbar host. | Existing dismissal/action and transition tests. |
| App bar | Nested scroll target, collapse and enter-always modes, image slot; source scroll attachment remains available. | Interactive scroll preview. |
| Drawer | Baseline surface and 32% scrim mapping, recommended expanded rail and reference drawer variants. | Reference catalog and modal rail tests. |
| Rail | Header FAB slot, active icon and badge slots, horizontal expanded active container. | Modal keyboard behavior and reference rail previews. |
| Toolbar | 32dp docked spacing, optional overflow, scroll exit and collapse, plus reference floating/docked variants. | Toolbar overflow menu and scroll/collapse examples. |
| Text fields and chips | Existing updated inside-label and selected-chip implementation retained; multi-action input chip minimum width added. | Form, shape and selected-state browser tests. |

### Verification boundary

The browser suite covers the listed interaction and measurement checks, the 1,700 button configurations, reference catalog coverage and all 41 documentation routes at compact width. Source-derived reference variants include grouped menus, scrollable navigation and tabs, modal/adaptive sheets, search variants, snackbar queues, and toolbars. The gallery now shows those variants with larger previews, explicit example states, sticky section navigation and a visual beside the specification tokens.

Remaining independent verification includes per-platform rasterization and every transition frame, locale-specific text-field connected corners, exact native scroll-field overshoot and active container geometry, FAB-to-screen container transforms, and the complete choreography of the compatibility FAB menu. The reference implementations are available for many of these interactions, but the project has no official reference web runtime against which to certify every pixel. Baseline variants that Material no longer recommends stay available for compatibility and have explicit Expressive examples where applicable.

## 0.6.0 motion and geometry follow-up

The 0.5.0 verification boundary above records the earlier state. This release adds the following corrections and focused browser measurements.

| Scope | Implementation | Verification |
| --- | --- | --- |
| System motion | The shared generator uses the Compose-derived adaptive 40-stop spring conversion. Both public motion token namespaces use the same duration, easing, damping and stiffness. | All twelve Expressive and Standard presets sampled at 21 integer-millisecond points in Chromium, within 0.004 normalized progress of the reference spring. |
| FAB appearance and transform | An optional outward appearance animation and a reversible measured viewport container transform with persistent icon, destination focus, reduced motion and a docs example. | Mid-animation width, final destination, return focus and reduced-motion behavior. |
| Compatibility FAB menu | Token-based spring toggle progress interpolates geometry, radius, icon size and colors. A stagger spring drives independent item reveal and opacity; close control converges to 56dp for every trigger size. | Keyboard activation and dismissal, 96-to-56dp close geometry, reduced motion. |
| Scroll field | 52dp center-to-center slots, selected typography transitions, wheel/tap/drag spring settlement, finite elastic overscroll, 2dp active outline and primary active text. | Measured center-to-center geometry, boundary drag and spring fallback, keyboard and typed input. |
| Connected text field | Logical horizontal end corners in RTL and a 16dp sole-child container. | Computed radius values in RTL and singleton layouts. |
| Device geometry | CSS-pixel dimensions preserved at compact, tablet and expanded viewports. | 56/80/96dp FAB dimensions measured at DPR 3, 2 and 1. |

Sources used for this follow-up:

- [Material 3 FAB guidelines](https://m3.material.io/components/floating-action-button/guidelines), [FAB menu overview](https://m3.material.io/components/fab-menu/overview), [container transitions](https://m3.material.io/styles/motion/transitions), and [motion scheme](https://m3.material.io/styles/motion).
- [AndroidX ScrollField source](https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/ScrollField.kt) and [ScrollFieldDefaults](https://developer.android.com/reference/kotlin/androidx/compose/material3/ScrollFieldDefaults).
- [December scroll-field token cross-check](https://md3.io/components/scroll-fields/specs/). The published design container is 200dp; Compose currently defaults to 120dp with 52dp slots. The medium token is 120dp while guidelines recommend 144dp. Both sizing recommendations are available through CSS overrides.

Exact cross-platform rasterization and every native component transition frame still cannot be certified from the available source and public design pages. The frame comparison applies to the shared spring curves and the specific tested interactions. The container transform is a web implementation of the published pattern; native Android compositing, glyph rasterization, finite overscroll physics, and all component-specific transition traces have not been independently compared on native devices.

## 0.7.0 AndroidX golden comparison

The expanded native comparison, source revisions, screenshot inventory and measured residual differences are recorded in [NATIVE-ANDROID-AUDIT.md](NATIVE-ANDROID-AUDIT.md). Predictive-back progress, native selection control springs, disabled cards, badges and toolbar geometry were corrected. The 0.6.0 verification boundary is historical.

## 0.8.0 AndroidX and design-kit audit

The [native audit](NATIVE-ANDROID-AUDIT.md) records the expanded screenshot fixture coverage, all native PNG hashes and measured differences. Standard, modal and detached side-sheet anatomy was cross-checked with the official Material Figma kit preview and spec; controlled predictive-back geometry was implemented from Material Android source. Full design-node and transition-frame verification remains pending, along with unmatched native screenshots.

## 0.8.0 kit interaction-state follow-up

Public kit State variants were checked against the live components. Search bars, sliders, swipe rows, dragged chips and lists, navigation rail items, menu Active, and split-button trailing Selected now follow the kit treatments. The [Figma kit comparison](MATERIAL3-FIGMA-KIT-AUDIT.md) records the current kit match.

## 0.8.0 serious-review follow-up

This pass closed the remaining review items that the library can complete from source, docs, and local browsers.

- Date and time entry use outlined text fields. Date values stay `YYYY-MM-DD`; time values stay `HH:MM`. Invalid typed values fail form validation.
- Search width 360–720dp and toggle on elevated, filled, tonal, and outlined buttons follow the official Material 3 specs. Those kit-example differences are not treated as spec defects.
- Documentation routes are scanned with axe. Critical and serious violations found on the docs and examples were fixed, including names, roles, heading order, and keyboard-reachable scroll regions. Disabled text-field contrast stays excluded because WCAG exempts inactive controls.
- Browser support is published as Chrome/Edge 120+, Firefox 119+, and Safari 16.4+. The Playwright suite runs Chromium, Firefox, and WebKit. Documentation screenshots run in Chromium. Safari’s default Tab order skips buttons and links unless Full Keyboard Access is enabled; WebKit keyboard checks focus those controls directly.
- The Apache-2.0 notice names the m3-web-kit contributors. The docs and README state that the library is independent and is not affiliated with or endorsed by Google.

VoiceOver, TalkBack, ChromeVox, JAWS, and NVDA certification, and pixel identity with the Android golden archive, remain outside this local pass.
