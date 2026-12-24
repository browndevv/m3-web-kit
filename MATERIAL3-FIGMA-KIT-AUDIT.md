# Material 3 Design Kit comparison

This report compares the current `m3-web-kit` 0.8.0 web components with the local Figma file `design/Material 3 Design Kit (Community).fig`. The source design file is excluded from the repository. It is a ZIP archive whose `canvas.fig` payload is `fig-kiwi` version 110. The decoded document has 91,485 nodes, 35 canvases, and 573 component sets. Kit metadata names the file “Material 3 Design Kit (Community)” and records `exported_at` 2026-12-24T01:49:24.539Z.

The comparison reads component-set names, variant properties, default-variant measurements, and public State variants from the kit, then checks the current `src/` implementations. It is a design-and-API audit. Browser checks cover the public kit interaction states that were previously missing. It is not a pixel screenshot certification of every state.

Status meanings:

- **Left**: the kit has a public component, variant, or anatomy that the web library does not provide.
- **Not right**: the web library has the family, but a measurement, variant, or treatment differs from the kit.
- **Match**: the public web API and the inspected measurements follow the kit for that family.

Internal Only Canvas, dark duplicates, deprecated baseline copies, device layout examples, and 3D avatar artwork are listed separately. They are kit extras, not missing web catalog families.

## Summary

| Family | Status | Main finding |
| --- | --- | --- |
| Buttons | Match | Expressive sizes, round/square shapes, five color styles, and toggle styles are present. Extra-small and small kit frames are 48dp tall because they include the 48dp target; the visible containers are 32dp and 40dp. |
| Button groups | Match | Standard and connected groups cover extra-small through extra-large. Connected extra-small inner corners in the kit are 4dp. |
| Icon buttons | Match | Sizes extra-small through extra-large, round/square, narrow/default/wide, and toggle styles are present. |
| FABs | Match | Default, medium, and large sizes match 56/80/96. `size="xs"` and `size="s"` both resolve to the kit default 56dp FAB. |
| Extended FABs | Match | Small, medium, and large map to 56/80/96, with the six kit color roles. |
| FAB menu | Match | Three container colors, 56dp items, 4dp item gap, 8dp gap above the 56dp close button. |
| Split buttons | Match | Filled, tonal, elevated, and outlined colors, extra-small through extra-large, and independent leading/trailing states. Trailing Selected uses a 10% layer and a rotated icon. |
| Segmented buttons | Match | `m3-segmented-button-set` exposes density 0/−1/−2/−3 at 48/44/40/36dp. |
| App bars | Match | Small 64, search 64, medium 112, and large 120. |
| Bottom app bar | Match | Kit height is 80dp for 1–4 icons. |
| Cards | Match | Filled, outlined, and elevated styles and 12dp corners match. Content keeps 16dp padding; first and last media slots sit flush with the card edge. Hover, focus, press, and dragged 16% layers are present. |
| Carousel | Match | Hero, center-aligned hero, multi-browse, uncontained, multi-aspect ratio, and full-screen are present. |
| Checkboxes | Match | Selected, unselected, indeterminate, hover, focus, press, disabled, and the three kit error types are present. |
| Chips | Match | Filter, input, assist, and suggestion chips include elevated and dragged states. Filter chips stay 8dp in both selected and unselected states. `m3-chip-group` covers the 360×48 scroll and 360×96 wrap layouts. |
| Date pickers | Match | Modal, docked, input, range, and full-screen range at 360×696 are present. |
| Time pickers | Match | Dial, input, and scroll modes exist. Vertical dial width is 304 and horizontal dial width is 572. |
| Dialogs | Match | Basic, full-screen, list 312×434, and scrollable list 312×474 dialogs are present. |
| Dividers | Match | Full-width, inset, middle-inset, vertical, and subhead dividers exist. |
| Lists | Match | Expressive items are 80dp middle-aligned and 100dp top-aligned, with 4dp unselected corners. Accordion and swipe rows are 52dp. Dragged middle items are 76dp with a 16% layer. Swipe exposes default, initiate, action, and revealed. |
| Menus | Match | Standard and vibrant menus use 16dp containers and 48dp items. `m3-menu-group` covers grouped menus. Active items use an 8% layer. |
| Navigation bar | Match | Vertical and horizontal bars, 64dp height, and badge values through the Material Web tab API. |
| Navigation rail | Match | Collapsed width 96 and expanded width 220. Items show hover 8%, press 10%, and focus 10% with a focus ring. |
| Navigation drawer | Kit gap | The web catalog still ships Material Web drawers. The public kit Navigation page has bars and rails only. |
| Bottom sheets | Match | Modal and standard sheets, 28dp top corners. |
| Side sheets | Match | Standard/modal, back button, modal 16dp corners, and 320dp default width. |
| Badges | Match | Small 6dp and large 16dp. |
| Progress | Match | Flat/wave, 4/8 thickness, circular 40/44 and 48/52, and linear indicators match the kit sizes. |
| Loading indicator | Match | 48dp, contained and uncontained. |
| Search | Match | 56dp bar, 28dp corners, hover 8%, press 10%, docked and full-screen views, and the Show avatar variant. |
| Sliders | Match | Standard, centered, and range; extra-small through extra-large; horizontal and vertical. Hovered handles show an 8% white overlay. |
| Snackbar | Match | One line 48, two lines 68, longer action 112, 4dp corners, action, and close. |
| Radio | Match | 48dp target, selected/unselected, hover, focus, press, disabled. |
| Switch | Match | 52×32, with and without icon. |
| Tabs | Match | Primary and secondary, label, icon, and icon-and-label; 48dp and 64dp bars. |
| Text fields | Match | Filled and outlined fields are 56dp with 4dp corners: filled uses 4dp top corners, outlined uses 4dp all around. |
| Toolbars | Match | Floating 64dp with 32dp corners, docked 64dp, vertical, standard and vibrant. |
| Tooltips | Match | Plain single-line and multi-line 24dp / 4dp, and rich 312×136 / 12dp. |
| Scroll fields | Match | 2/3/4-digit widths 100/144/186, 120dp height, 16dp corners, and text-input mode. |
| Shape | Match | All 35 kit shapes resolve, including Hexagon. |

## Interaction states

Public kit State variants were checked against the live components after the 0.8.0 state follow-up.

| Surface | Kit states | Web treatment |
| --- | --- | --- |
| Search bar | Enabled, Hovered, Pressed | Hover 8% on-surface layer, press 10%. Disabled suppresses both. |
| Search view | Enabled, Hovered, Pressed | Same hover and press layers on the 56dp bar. |
| Slider | Enabled, Hovered, Pressed, Disabled | Hovered handle shows an 8% white overlay. Keyboard focus uses a 10% overlay. |
| Swipe list | Default, Initiate reveal, Swipe Action, Revealed | Pointer drag tracks the row and sets `swipe-state` to `initiate`, `action`, or `revealed`. |
| Dragged chip | Dragged | Elevation plus a 16% on-surface layer. |
| Dragged list | Dragged | Middle items become 76dp, top-aligned items 96dp, with a 16% layer. |
| Navigation rail item | Enabled, Hovered, Focused, Pressed, Selected | Whole item hover 8%, press and focus 10%, plus the 3dp focus ring. |
| Menu item | Enabled, Hovered, Focused, Pressed, Disabled, Active, Selected | `active` applies the kit 8% layer. Selected stays tertiary-container. |
| Split trailing | Selected | Open trailing button uses a 10% current-color layer and a 180° icon. |
| Cards | Enabled, Hovered, Focused, Pressed, Dragged | 8% hover, 10% press, 16% dragged. |

Browser measurements on the documentation pages confirmed search hover/press, search-view hover, slider hover, swipe initiate/action/revealed, dragged list 76dp / 16%, dragged chip 16%, rail hover/press/focus, menu Active 8%, and split trailing Selected.

## What is left

The public catalog families now have the kit variants and measurements listed above. Remaining kit content is outside the 37-family web catalog, or is a web extra the kit does not publish as a current component.

### Kit utilities outside the 37 catalog families

- Generic avatar, 40×40, with Avatar, Monogram, and Check styles. `m3-avatar` implements those three styles.
- Keyboard, 12 variants: base, alphanumeric, keypad, numeric only, in portrait, landscape, and floating. `m3-keyboard` covers type, orientation, and floating.
- XR App Bar 412×72 with 36dp corners, XR Dialog, XR Navigation bar, XR Navigation rail, and XR Toolbar. The matching `m3-*` families accept an `xr` flag.
- Icons page: 124 unique Material Symbols used as kit artwork. `m3-icon` can render those names from Material Symbols Rounded; the library does not ship the kit’s icon set as components.
- Examples page: device layout bases, generic layout bases, panes, and app indicators.

### Web extras the public kit does not treat as current catalog components

- Navigation drawer
- Banner
- Autocomplete
- Data table

## What is not right

The earlier kit-example deltas were rechecked against the official Material 3 specs.

- Search view host width of 360–720dp follows the official search spec. The kit docked example is 360×250.
- Toggle on elevated, filled, tonal, and outlined buttons follows the official toggle-button set. The kit has no text toggle, and the web text variant rejects toggle.
- Date and time entry now use outlined text fields. Date values use `YYYY-MM-DD`; time values use `HH:MM`. Time picker dials keep the kit 304 / 572 widths.

## Families that follow the kit

These inspected points match the kit. Remaining product behavior, motion, and locale were not screenshot-certified.

- Buttons: extra-small through extra-large, round and square, filled/tonal/elevated/outlined/text. Kit extra-small and small frames are 83×48 and 95×48; the inner content is 32 and 40. Web button hosts keep a 48dp minimum block size.
- Icon buttons: 56dp medium default, narrow/default/wide, toggle selected icon.
- Extended FAB sizes 56/80/96 and FAB menu geometry.
- Connected button group extra-small inner radius 4.
- Carousel layouts, including full-screen and uncontained multi-aspect ratio.
- Badges 6 and 16.
- Radio 48, checkbox 48 including error types, switch 52×32.
- Snackbar 48/68/112 and 4dp corners.
- Bottom app bar 80. Floating toolbar 64 with 32dp corners. Docked toolbar 64.
- Search bar 56 with 28dp corners, hover/press layers, and optional avatar. Full-screen search view.
- Bottom sheet 28dp top corners.
- Side sheet 320dp, modal 16dp corners, and optional back button.
- Plain tooltips 24dp / 4dp. Rich tooltips 12dp.
- Loading indicator 48.
- Linear and circular progress flat/wave sizes that the kit publishes.
- Tabs 48 and 64, primary and secondary.
- Divider orientations, insets, and subhead.
- Slider types, sizes, orientations, and hovered handle overlay.
- Navigation bar 64dp, vertical and horizontal items.
- Navigation rail 96 collapsed and 220 expanded, with item hover, focus, and press.
- Lists 80/100, 4dp unselected corners, 52dp accordion/swipe rows, dragged 76dp, and swipe states.
- Menus 16dp containers, grouped menus, and Active 8% items.
- Text fields 4dp filled and outlined shapes.
- Chips 8dp filters, elevated and dragged states, and chip groups.
- Cards 12dp with flush media and dragged 16% layers.
- App bars 64/112/120.
- Scroll fields 100/144/186 by 120.
- Shape Set including Hexagon.
- Date picker full-screen range and time picker 304/572 dials.
- Dialog list and scrollable list types.

## Kit pages that are out of web-catalog scope

| Kit page | Role in this comparison |
| --- | --- |
| Internal Only Canvas | Duplicate, dark, and deprecated sets. Not used as the public source of truth. |
| Getting started, Styles, Table of contents | File documentation and tokens. |
| Examples | Device and generic layout bases. |
| Icons | 124 symbol instances for kit artwork. |
| Avatars | Generic avatar plus 3D avatar artwork. The generic 40dp avatar is implemented. |
| Utilities | Keyboard. Implemented as `m3-keyboard`. |
| Baseline sections on Buttons, Chips, Lists, Menu, Search, Date & time pickers, Text fields | Older Material 3 sets kept beside the current expressive sets. |

The web library also has families the public kit Navigation and catalog pages do not treat as current kit components: navigation drawer, banner, autocomplete, and data table.

## Method notes

- The `.fig` file was parsed offline with `openfig-core`. `fig2design` failed on this file with a missing `sessionID` error.
- Public component sets were taken from the named kit pages. Names beginning with `.` or `Building Blocks` were treated as anatomy, not catalog components.
- Measurements are default-variant widths, heights, and corner radii from the decoded nodes. Independent corner radii were read when `cornerRadius` was absent.
- Public State variants were read from the decoded kit nodes, because the inventory dump stores only eight sample variants per set.
- Web measurements come from current `src/` as of library version 0.8.0, plus browser checks of the kit interaction states listed above.
- Component source, documentation, and this report were updated for the kit measurement and state follow-up.
