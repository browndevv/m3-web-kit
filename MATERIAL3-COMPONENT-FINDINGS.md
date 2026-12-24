# Material 3 Expressive component review

**Scope** — m3-web-kit 0.8.0, all 43 documentation routes, including six extras. This is a findings register for a later fix pass. It supersedes blanket “Match” ratings for the issues described below.

## Start here

| Priority | Reproduction | Observed result |
| --- | --- | --- |
| High | [Side sheets](#side-sheets) · 390px · Standard | A 320px sheet opens inside a 318px container and extends beyond the viewport. |
| High | [Navigation drawer](#navigation-drawer) · 390px · Standard drawer | The list starts at x = −6px. Its left edge is offscreen. |
| High | [Tooltips](#tooltips) · Focus the first trigger | The description points across a shadow boundary and resolves to zero elements. |
| High | [Search](#search) · Arrow through suggestions | The combobox lacks an active descendant reference. |
| High | [Avatar](#avatar) · Inspect the labeled monogram | The label is used to hide the initials without supplying a replacement accessible name. |
| Medium | [Date pickers](#date-pickers) · 390px · Both inline calendars | Each example exceeds its stage by 11px. |
| Medium | [Sliders](#sliders) · 1280px · Centered and vertical | The centered example is only 56px wide. |
| Medium | [Buttons](#buttons) · Interaction states | Simulated states use independent CSS and a different target height from the live controls. |
| Medium | [Icon buttons](#icon-buttons) · Keyboard focus | The compared Android inset ring and the web outer ring differ visibly. |

## Fix pass (Dec 24, 2026)

All nine "Start here" items and the concrete defects below are fixed. The Chromium `components`, `native-parity`, `expressive-spec`, `accessibility` and `documentation` suites pass (61 tests). Screenshot baselines were not regenerated.

| Component | Fix |
| --- | --- |
| Side sheets | Standard sheet clamps to its parent's available width (minus sibling padding). Action row is 72px (12px block padding around the 48px button target). |
| Navigation drawer | Drawer width is `min(360px, 100vw)` in the theme. The demo uses an inline-size container, so the list starts at the drawer edge. |
| Tooltips | The description is mirrored into a light-DOM node with a unique id, so `aria-describedby` resolves. A rich tooltip with actions uses `role="dialog"`. Rich headline is title-small (14/20, 500) with level-2 elevation. |
| Search | The combobox sets `aria-activedescendant`. Options have ids, sit outside the tab order and scroll into view. Closing full-screen search returns focus to the bar without reopening it. |
| Avatar | Labeled initials render as `role="img"` with the label as the name. The demo includes a real image avatar and a fallback. |
| Date pickers | Below 420px the inline calendars use 44px cells and no stage padding, so nothing overflows at 390px. |
| Sliders | The centered example fills the row (max 420px). Horizontal sliders have a 200px minimum width. |
| Buttons | The states grid uses real `m3-button` toggles with the 48px target. The new `preview-state` attribute drives the component's own hover, focus and pressed tokens. Selected is a live toggle. |
| Icon buttons | Opt-in `focus-ring="inset"`. The gallery compares outer and inset focus rings for all four colors. |
| Split button | Hover and focus change only the hovered or focused segment's inner corner. The leading button takes its name from slotted text. The XS hit area already came from the 48px `::after` target. |
| Snackbar | `timeout-ms` is honored with an action. Defaults are 5s, or 10s with an action; `0` stays open. |
| Scroll fields | Size presets are exact widths (100, 144 and 186px). The catalog tile uses `loop`. |
| Badges | Offsets anchor to a centered 24px icon box (`--m3-badge-anchor-size`), so icon buttons and bare icons match. RTL and multi-digit examples added. |
| Icons | `label` (accessible name), `flip-rtl`, and optical size that follows `size`. Weight, grade, size and RTL examples added. |
| Keyboard | Shift (double-press locks), 123 and `=\<` switch layers. Wide keys are fixed (all keys were marked wide). Landscape is no longer capped at 360px. |
| Banner | The message is a `role="status"` live region. |
| App bars and tabs | Example wrappers span the stage, so the search bar is no longer 283px wide on desktop. |
| Gallery gaps | Checkbox error states, disabled-selected radio, `m3-dialog` basic dialog plus scrollable list, four segmented densities, horizontal cards (`orientation="horizontal"`), standard menu, 412/741px navigation bar frames, autocomplete datalist note. |

Entries below that only call for a controlled comparison (motion traces, native pixel residuals, implementation mixing in demos) remain open as review leads rather than defects.

## Evidence and limits

- **Documentation** — Each entry links to its Material catalog page where applicable. The public site returned a JavaScript shell during this review. I used the earlier [specification review](MATERIAL3-SPEC-AUDIT.md) for published guidance, the [side-sheet measurement table](https://www.getbook.com/en/book/material-design-3/components/side-sheets/specs) for a direct cross-check, and the local kit for design frames. A link identifies the reference to revisit. It does not indicate a fresh reading of every official state page.
- **Design** — [Material 3 Design Kit](https://www.figma.com/community/file/1035203688168086460/material-3-design-kit), a local Community export and [decoded kit review](MATERIAL3-FIGMA-KIT-AUDIT.md). The frame measurements come from the existing extraction. A Figma frame can include a touch target, surrounding spacing or a device viewport. A browser host can represent only the visible control. Check those boundaries before changing sizes.
- **Browser** — Run `npm run dev` locally to use the showcase links below. Chrome at 1280×900 and 390×900, reduced motion, 117 example sections at each width. I inspected the resting DOM, measured element bounds, opened selected controls and checked source paths. There were no uncaught page errors during the route sweep. Offscreen items in closed overlays and horizontally scrolling strips were excluded from the clipping findings. Keyboard and assistive technology behavior still needs a dedicated pass.
- **Native** — Existing [AndroidX audit](NATIVE-ANDROID-AUDIT.md) and [fixture inventory](test/native-golden-inventory.json). Of 1,305 PNGs, 395 have paired browser captures, 182 pairs have equal raster dimensions, and 910 remain unpaired. None of the 395 pairs has zero mean RGB error. The worst fixture in each entry is the highest recorded mean absolute RGB error on a 0–255 scale. This is a lead for inspection. Fonts, palettes, crop, density, historical flags and platform behavior can affect the score. The archive has no side-sheet golden.
- **Motion** — The sweep used reduced motion to stabilize layout. The existing spring tests and sampled frames provide partial evidence. Continuous transitions, interruption, reverse paths and every combination of variant, theme, locale and state remain unverified.

## Shared issues

The gallery mixes compatibility components, Material Web controls and source-derived m3e examples. The [catalog thumbnails](docs/previews.js) also draw several surfaces using static HTML. The [examples](docs/library.js) and [site CSS](docs/style.css) can introduce spacing or clipping independently of the component. Reproduce a finding in a minimal host before changing package code.

The earlier Figma review records whether a variant exists. This register distinguishes observed discrepancies from questions that require a controlled comparison. For a follow-up, use the same content, viewport, theme, direction and implementation on both sides. Capture the resting state, interaction, release and reverse transition, including the target bounds.

## Component index

[Button groups](#button-groups) · [Buttons](#buttons) · [Extended FABs](#extended-fab) · [FAB menu](#fab-menu) · [Floating action buttons](#floating-action-button) · [Icon buttons](#icon-buttons) · [Segmented buttons](#segmented-buttons) · [Split buttons](#split-button) · [Date pickers](#date-pickers) · [Time pickers](#time-pickers) · [Scroll fields](#scroll-fields) · [Loading indicator](#loading-indicator) · [Progress indicators](#progress-indicators) · [Navigation bar](#navigation-bar) · [Navigation drawer](#navigation-drawer) · [Navigation rail](#navigation-rail) · [Bottom sheets](#bottom-sheets) · [Side sheets](#side-sheets) · [App bars](#app-bars) · [Badges](#badges) · [Cards](#cards) · [Carousel](#carousel) · [Checkboxes](#checkbox) · [Chips](#chips) · [Dialogs](#dialogs) · [Divider](#divider) · [Lists](#lists) · [Menus](#menus) · [Radio button](#radio-button) · [Search](#search) · [Sliders](#sliders) · [Snackbar](#snackbar) · [Switches](#switch) · [Tabs](#tabs) · [Text fields](#text-fields) · [Toolbars](#toolbars) · [Tooltips](#tooltips) · [Icons](#icons) · [Banner](#banner) · [Autocomplete](#autocomplete) · [Data table](#data-table) · [Avatar](#avatar) · [Keyboard](#keyboard)

## Findings

### button-groups

**[Button groups](https://m3.material.io/components/button-groups)** — [Source](src/expressive.js) · [Showcase](http://127.0.0.1:5173/components/button-groups) · Kit Buttons · Connected segments

The first demo uses native buttons, the second uses m3-button, and the overflow demo uses m3e. The connected example mixes filled, tonal and outlined segments. The 2px joins are visible, but this makes it hard to compare a single connected style across states. Test first, middle and last presses, required selection and overflow separately. Only the two resting group goldens were compared.

**Examples** — Standard single selection · Connected group · Sizes and square shape · Connected sizes and states · Overflow menu

**Native** — 2 of 26 paired, 0 equal extents. Highest error 2.314/255 in `buttonGroup_darkTheme_emulator.png`.

### buttons

**[Buttons](https://m3.material.io/components/buttons)** — [Source](src/actions.js) · [Showcase](http://127.0.0.1:5173/components/buttons) · Kit Buttons · Button / Toggle button

The six-state grid uses pointer-disabled HTML buttons with CSS overlays. Its 70×40 cells omit the live 48px target and the selected cell only sets aria-pressed. Compare real toggle selection, shape and ripple independently. The mobile grid has 106px row pitch. The five-size example changes labels, so widths cannot be compared to the kit’s identical labels.

**Examples** — Color configurations · Five sizes · Round and square · Toggle selection and leading icon · Interaction states

**Native** — 68 of 74 paired, 0 equal extents. Highest error 16.773/255 in `button_withAnimatedShape_default_darkTheme_emulator.png`.

### extended-fab

**[Extended FABs](https://m3.material.io/components/extended-fab)** — [Source](src/actions.js) · [Showcase](http://127.0.0.1:5173/components/extended-fab) · Kit Buttons · Extended FAB

The three visible heights are 56, 80 and 96. The collapse demo covers one size and one scroll direction at a time. Compare the same label and leading icon through collapse, reversal and expansion, including text-only and all six colors. Every compared native frame has a different raster extent.

**Examples** — Sizes and color · Collapse on scroll · Collapsed and expanded

**Native** — 8 of 9 paired, 0 equal extents. Highest error 13.928/255 in `fab_extended_text_emulator.png`.

### fab-menu

**[FAB menu](https://m3.material.io/components/fab-menu)** — [Source](src/expressive.js) · [Showcase](http://127.0.0.1:5173/components/fab-menu) · Kit Buttons · FAB menu

The catalog thumbnail is a hand-built stack of spans. The live examples start closed and use two implementations. The kit’s three-action composition is 135×240. Check the 4px item gaps, 8px last-item gap, 56px close control and reverse stagger with identical labels. The expanded light frame has the largest measured error.

**Examples** — Open related actions · Compose-derived spring choreography

**Native** — 4 of 12 paired, 2 equal extents. Highest error 9.295/255 in `fabMenu_expanded_lightTheme_emulator.png`.

### floating-action-button

**[Floating action buttons](https://m3.material.io/components/floating-action-button)** — [Source](src/actions.js) · [Showcase](http://127.0.0.1:5173/components/floating-action-button) · Kit Buttons · FAB

The 56, 80 and 96px controls match the kit extents. The transform sample opens a custom note surface. The native stills cover sizes and colors, so the persistent icon position, intermediate shape, focus return and reverse path still need a frame trace. Avoid treating a matching resting size as a transform check.

**Examples** — Sizes and color roles · Container transform

**Native** — 11 of 19 paired, 11 equal extents. Highest error 3.596/255 in `fab_surface_light_color_scheme_emulator.png`.

### icon-buttons

**[Icon buttons](https://m3.material.io/components/icon-buttons)** — [Source](src/actions.js) · [Showcase](http://127.0.0.1:5173/components/icon-buttons) · Kit Buttons · Icon button / Icon button togglable

The inset-focus reference has a ring inside the control. The web capture shows an outer ring and a tinted interior. The older focus reference uses a layer alone. Separate these Android configurations from the web keyboard treatment. The gallery shows selected pairs but omits this focus comparison.

**Examples** — Toggle and widths · Material Web icon buttons · Shape and color states

**Native** — 31 of 33 paired, 31 equal extents. Highest error 49.7/255 in `iconButton_lightTheme_focused_insetFocusRings_emulator.png`.

### segmented-buttons

**[Segmented buttons](https://m3.material.io/components/segmented-buttons)** — [Source](src/kit.js) · [Showcase](http://127.0.0.1:5173/components/segmented-buttons) · Kit Buttons · Segmented button

The gallery’s density sample measures 48px and 36px. The kit also has 44px and 40px densities. Show the four densities on the same labels and inspect end versus middle segments. The catalog tile uses the baseline md set and the replacement demo uses connected groups.

**Examples** — Outlined segmented buttons · Density · Expressive connected replacement

**Native** — 4 of 8 paired, 0 equal extents. Highest error 19.548/255 in `all_unselected_emulator.png`.

### split-button

**[Split buttons](https://m3.material.io/components/split-button)** — [Source](src/containment.js) · [Showcase](http://127.0.0.1:5173/components/split-button) · Kit Buttons · Split button

The XS host measures 32px high against a 48px kit frame. Verify the effective hit area above and below the visible control. Hover or focus anywhere in the wrapper changes both inner corners. Compare independent leading/trailing states and menu dismissal. The leading accessible name comes from label even when slotted text changes.

**Examples** — Primary action and menu · Sizes and variants

**Native** — 24 of 30 paired, 0 equal extents. Highest error 21.934/255 in `splitButton_leadingButton_pressed_lightTheme_emulator.png`.

### date-pickers

**[Date pickers](https://m3.material.io/components/date-pickers)** — [Source](src/pickers.js) · [Showcase](http://127.0.0.1:5173/components/date-pickers) · Kit Date & time pickers · Modal date picker / Input date picker

At 390px the two inline reference calendars overflow the stage by 11px. Opening the first compatibility picker gives a 352×615 dialog against the kit day example of 360×524. Compare identical month, week count, header, actions and mode before changing dimensions. The field, modal and full-screen range examples need separate checks.

**Examples** — Single date · Docked date field · Date range · Full-screen range · Calendar and input modes · Date range calendar · Docked picker

**Native** — 6 of 54 paired, 0 equal extents. Highest error 10.162/255 in `datePicker_initialMonthAndSelection_darkTheme_emulator.png`.

### time-pickers

**[Time pickers](https://m3.material.io/components/time-pickers)** — [Source](src/pickers.js) · [Showcase](http://127.0.0.1:5173/components/time-pickers) · Kit Date & time pickers · Dial picker / Input picker / Scroll picker

The 12-hour dial opened at 304×472, matching the vertical kit frame. The horizontal example needs a wide viewport to assess the 572×376 layout. The main grid shows closed fields for several modes. Compare period-selector position, active hour/minute, input errors and RTL. The 24-hour RTL dark fixture has the largest measured error.

**Examples** — Dial · Scroll and 24-hour input · Horizontal dial · Expressive dial · Text input · Scroll picker

**Native** — 8 of 44 paired, 0 equal extents. Highest error 7.601/255 in `timePicker_24h_rtl_darkTheme_emulator.png`.

### scroll-fields

**[Scroll fields](https://m3.material.io/components/scroll-fields)** — [Source](src/fields.js) · [Showcase](http://127.0.0.1:5173/components/scroll-fields) · Kit Scroll fields · Scroll field

The two-digit Hours wheel is 114×120 against the kit’s 100×120. The label is a separate 18px row. Host width is max-content with a minimum, so the content can widen the wheel. The tile uses looping while the component reads loop. Compare the active outline, selected text, finite ends and typed entry. Keep the 200px design and 120px kit/Compose profiles distinct.

**Examples** — Time units · Large and finite scroll fields

**Native** — 4 of 7 paired, 0 equal extents. Highest error 24.056/255 in `scrollField_lightTheme_emulator.png`.

### loading-indicator

**[Loading indicator](https://m3.material.io/components/loading-indicator)** — [Source](src/expressive.js) · [Showcase](http://127.0.0.1:5173/components/loading-indicator) · Kit Loading & progress · Loading indicator

Both examples measure 48×48. The six native comparisons cover contained determinate snapshots. The gallery shows the animated forms without a selectable progress or step. Verify the uncontained form, morph sequence and reduced-motion stationary shape before rating motion.

**Examples** — Uncontained and contained

**Native** — 6 of 18 paired, 6 equal extents. Highest error 1.14/255 in `containedLoadingIndicator_determinate_end_progress_lightTheme_emulator.png`.

### progress-indicators

**[Progress indicators](https://m3.material.io/components/progress-indicators)** — [Source](src/progress.js) · [Showcase](http://127.0.0.1:5173/components/progress-indicators) · Kit Loading & progress · Linear and circular indicators

Circular sizes measure 40, 44, 48 and 52px across examples. Linear hosts measure 4, 8 and 10px tall. The kit’s flat frame is 12px high around a 4px track. Compare track, surrounding space, stop marker and wave separately. Native samples cover determinate indicators only.

**Examples** — Wavy determinate and indeterminate · Flat and thick linear · Circular variants

**Native** — 4 of 57 paired, 2 equal extents. Highest error 16.216/255 in `linearProgressIndicator_darkTheme_determinate_emulator.png`.

### navigation-bar

**[Navigation bar](https://m3.material.io/components/navigation-bar)** — [Source](src/updated.js) · [Showcase](http://127.0.0.1:5173/components/navigation-bar) · Kit Navigation · Navigation Bar: Horizontal / Vertical items

A three-item vertical bar stretches to 920px on desktop, while the horizontal example uses narrow intrinsic tabs. The kit demonstrates 412px and 741px contexts. Show fixed device widths alongside the adaptive example. Compare selected indicator placement, badges and labels with matching item counts.

**Examples** — Three destinations · Horizontal items (medium windows) · Badges · Short navigation bar — horizontal · Short navigation bar — vertical

**Native** — 4 of 47 paired, 0 equal extents. Highest error 5.793/255 in `shortNavigationBar_equalWeightArrangement_darkTheme_emulator.png`.

### navigation-drawer

**[Navigation drawer](https://m3.material.io/components/navigation-drawer)** — [Source](src/labs.js) · [Showcase](http://127.0.0.1:5173/components/navigation-drawer) · Kit No current drawer set

At 390px the standard drawer is 318px wide, but its 360px list begins 42px left of the drawer and 6px outside the viewport. The catalog tile is a static imitation. Review standard and modal layouts as legacy patterns and compare the expanded rail separately.

**Examples** — Standard drawer · Modal navigation drawer

**Native** — 2 of 19 paired, 2 equal extents. Highest error 1.173/255 in `navigationDrawer_dark_opened_emulator.png`.

### navigation-rail

**[Navigation rail](https://m3.material.io/components/navigation-rail)** — [Source](src/navigation.js) · [Showcase](http://127.0.0.1:5173/components/navigation-rail) · Kit Navigation · Navigation Rail / Navigation Rail: Expanded

Collapsed width is 96px. The expanded modal starts hidden, and the expandable preview switches to m3e. The kit’s expanded rail is 220px. Check top versus centered alignment, FAB placement, selected indicator and modal focus return. Only collapsed native samples were compared.

**Examples** — Collapsed rail · Modal expanded rail · Expandable rail

**Native** — 2 of 44 paired, 0 equal extents. Highest error 5.73/255 in `wideNavigationRail_collapsed_darkTheme_defaultColors_emulator.png`.

### bottom-sheets

**[Bottom sheets](https://m3.material.io/components/bottom-sheets)** — [Source](src/feedback.js) · [Showcase](http://127.0.0.1:5173/components/bottom-sheets) · Kit Sheets · Bottom sheet

The tile uses a static handle and content panel. The standard peek example uses m3e while the modal uses m3. The five comparisons are predictive-back samples with differing extents. Compare visible handle, drag thresholds, scrim, nested scroll and dismissal in both implementations.

**Examples** — Modal sheet · Standard sheet and peek state · Modal reference sheet · Controlled predictive-back preview

**Native** — 5 of 5 paired, 0 equal extents. Highest error 1.515/255 in `modalBottomSheet_predictiveBack_progress75_emulator.png`.

### side-sheets

**[Side sheets](https://m3.material.io/components/side-sheets)** — [Source](src/sheets.js) · [Showcase](http://127.0.0.1:5173/components/side-sheets) · Kit Sheets · Side Sheet

Opening the standard sheet at 390px gives a 320px panel at x=84 in a 318px parent at x=36. Its right edge is 404px. The preview clips the panel. The 320px width matches the kit. The header uses 40px buttons with 4px gaps and 8px back inset, so measure visible icon edges against 12px gaps and 16px modal inset. The example action row combines 16+48+24px, exceeding the 72px target. Check actual rendered row height with and without the divider.

**Examples** — Modal and standard · Detached sheet with back and divider

**Native** — No side-sheet PNGs in the pinned archive.

### app-bars

**[App bars](https://m3.material.io/components/app-bars)** — [Source](src/navigation.js) · [Showcase](http://127.0.0.1:5173/components/app-bars) · Kit App bars · App bar / Bottom app bar

Small, medium and large examples measure 64, 112 and 120px. The large flexible bar with subtitle measures 152px. Check subtitle-specific height separately. The desktop search example is only 283px wide with a 271px search control, obscuring the normal 360px minimum example. Inspect title alignment during collapse and the 80px bottom bar.

**Examples** — Small, centered, and search · Medium and large · Medium and large flexible · Flexible bar collapses in a scroll container

**Native** — 2 of 50 paired, 0 equal extents. Highest error 7.913/255 in `smallAppBar_lightTheme_emulator.png`.

### badges

**[Badges](https://m3.material.io/components/badges)** — [Source](src/updated.js) · [Showcase](http://127.0.0.1:5173/components/badges) · Kit Badges · Badges

The dot and count use 6px and 16px bodies. Position is calculated from the host’s top edge and width. The example wraps a 40×48 icon button, so its visible glyph and target have different anchors. Compare offsets on a bare icon, icon button and navigation item, including RTL and multi-digit counts.

**Examples** — Small and large badges

**Native** — 4 of 4 paired, 4 equal extents. Highest error 3.181/255 in `badge_lightTheme_withContent_emulator.png`.

### cards

**[Cards](https://m3.material.io/components/cards)** — [Source](src/updated.js) · [Showcase](http://127.0.0.1:5173/components/cards) · Kit Cards · Stacked card / Horizontal card

The gallery demonstrates stacked 260px cards and interactive cards. The kit also has a horizontal 360×80 media-and-text composition. The tile uses styled divs. Compare flush media and inset text in each orientation, and distinguish pressed elevation from a state layer. The elevated pressed capture shows the largest residual.

**Examples** — Filled, outlined, and elevated · Interactive and disabled

**Native** — 24 of 28 paired, 24 equal extents. Highest error 20.635/255 in `elevatedCard_pressed_emulator.png`.

### carousel

**[Carousel](https://m3.material.io/components/carousel)** — [Source](src/carousel.js) · [Showcase](http://127.0.0.1:5173/components/carousel) · Kit Carousel · Carousel / Carousel - Full screen

The catalog tile uses three static photos and dots. The live full-screen example is a 360×356 vertical stage, while the kit shows a 412×892 device. Compare viewport filling separately from the embedded preview. The only native pair checks a fully unmasked item. Keyline resizing, edge masks, snapping and multi-aspect transitions remain open.

**Examples** — Multi-browse · Hero and centered hero · Uncontained · Full-screen vertical · Uncontained multi-aspect and show all

**Native** — 1 of 16 paired, 0 equal extents. Highest error 0.459/255 in `carousel_mask_fullyUnmaskedShouldMatchSize_emulator.png`.

### checkbox

**[Checkboxes](https://m3.material.io/components/checkbox)** — [Source](src/selection.js) · [Showcase](http://127.0.0.1:5173/components/checkbox) · Kit Checkboxes · Checkboxes

The visible box measures 18×18 and its internal input spans 48px. The kit frame is 48×48. Compare the hit area rather than the glyph alone. The gallery omits the three error examples. The legacy dark inset-focus capture has substantial residual error. Keep legacy and current shape flags separate.

**Examples** — States · Compose-derived checkmark motion

**Native** — 60 of 100 paired, 60 equal extents. Highest error 27.609/255 in `checkBox_darkTheme_checkBoxStyleM3FixEnabled-false_focus_insetFocusRings_emulator.png`.

### chips

**[Chips](https://m3.material.io/components/chips)** — [Source](src/updated.js) · [Showcase](http://127.0.0.1:5173/components/chips) · Kit Chips · Filter chip / Input chip / Chip groups

The filter control is 32px high. The kit includes elevated and outlined filters, avatar input chips and scroll/wrap groups. The gallery mixes baseline assist chips with current filters. Compare selection, removal, avatar inset and drag using the same labels. The unselected filter shape has the largest native discrepancy.

**Examples** — Expressive chip types · Chip groups · Filter selections and people

**Native** — 14 of 34 paired, 1 equal extents. Highest error 25.173/255 in `filterChip_shapes_notSelected_lightTheme_emulator.png`.

### dialogs

**[Dialogs](https://m3.material.io/components/dialogs)** — [Source](src/updated.js) · [Showcase](http://127.0.0.1:5173/components/dialogs) · Kit Dialogs · Basic / List / Scrollable list dialog

The basic demo uses md-dialog, while the full-screen and list examples use m3-dialog. The kit includes a 312×474 scrollable list. The implementation exposes it but the showcase only has the regular list. Compare header, action alignment, scrolling and focus restoration on the actual m3 basic dialog.

**Examples** — Basic and full-screen

**Native** — 2 of 6 paired, 0 equal extents. Highest error 18.817/255 in `alertDialog_darkTheme_emulator.png`.

### divider

**[Divider](https://m3.material.io/components/divider)** — [Source](src/updated.js) · [Showcase](http://127.0.0.1:5173/components/divider) · Kit No standalone set in the extracted measurement list

The example line is 1px high. The two comparisons cover basic horizontal rules. The gallery lacks a subhead example. Inspect the start/end inset in RTL and vertical spacing with a fixed-height parent. Keep line thickness separate from the surrounding 8px spacing.

**Examples** — Full width, inset, and vertical

**Native** — 2 of 4 paired, 0 equal extents. Highest error 2.238/255 in `divider_lightTheme_emulator.png`.

### lists

**[Lists](https://m3.material.io/components/lists)** — [Source](src/updated.js) · [Showcase](http://127.0.0.1:5173/components/lists) · Kit Lists · List item / Accordion / Swipe

The preview uses 100px and 80px rows and 52px swipe rows. The kit also specifies 76px and 96px dragged rows. The tile uses a different m3e list. Compare a single row before, during and after drag, including revealed actions and selected corners. The six measured pairs cover one to three lines.

**Examples** — Segmented selectable list · Draggable list · Swipe and dragged states · Expandable and swipe-to-reveal items

**Native** — 6 of 46 paired, 0 equal extents. Highest error 8.267/255 in `clickableListItem_threeLines_darkTheme_emulator.png`.

### menus

**[Menus](https://m3.material.io/components/menus)** — [Source](src/updated.js) · [Showcase](http://127.0.0.1:5173/components/menus) · Kit Menu · Menu / Standard and Vibrant items

The tile draws a menu using a card and div rows. The live examples show vibrant and grouped menus, with no side-by-side standard comparison. The kit separates Active from selected. Verify the 8% active layer, group boundaries, keyboard highlight, anchor placement and edge flipping independently.

**Examples** — Vibrant menu · Grouped menu

**Native** — 2 of 13 paired, 0 equal extents. Highest error 8.99/255 in `dropdownMenu_lightTheme_emulator.png`.

### radio-button

**[Radio button](https://m3.material.io/components/radio-button)** — [Source](src/selection.js) · [Showcase](http://127.0.0.1:5173/components/radio-button) · Kit Radio button · Radio buttons

The visible host measures 20×20 against the kit’s 48px frame. Check pointer coverage around an unlabeled control separately from a surrounding label. The gallery shows disabled unselected but lacks the disabled-selected comparison. The pressed light capture retains the highest error.

**Examples** — Exclusive choice · Compose-derived dot motion

**Native** — 19 of 21 paired, 19 equal extents. Highest error 8.63/255 in `radioButton_lightTheme_pressed_emulator.png`.

### search

**[Search](https://m3.material.io/components/search)** — [Source](src/fields.js) · [Showcase](http://127.0.0.1:5173/components/search) · Kit Search · Search bar / Docked and full-screen layouts

The desktop search field is 720px wide, while the search-view host spans 920px. Check the inner bar and results alignment separately. Arrow keys update aria-selected on options but the input lacks aria-activedescendant. Confirm keyboard announcement and focus after returning from full-screen search. Only inactive bars have native pairs.

**Examples** — Search field · Search view · Search with avatar · Docked with suggestions · Full-screen search

**Native** — 2 of 48 paired, 2 equal extents. Highest error 6.524/255 in `searchBar_inactive_lightTheme_emulator.png`.

### sliders

**[Sliders](https://m3.material.io/components/sliders)** — [Source](src/progress.js) · [Showcase](http://127.0.0.1:5173/components/sliders) · Kit Sliders · Standard / Centered / Range

The five-size sample renders host heights 48, 48, 48, 68 and 108px. The kit includes 44, 52, 68 and 108px frames. Measure track and handle separately. At desktop width the centered example is only 56px wide while the standard example is 420px. Compare centered zero, overlapping range handles, vertical direction and hover.

**Examples** — Standard and range · Centered and vertical · Five sizes · Discrete and disabled

**Native** — 14 of 51 paired, 14 equal extents. Highest error 3.044/255 in `slider_origin_emulator.png`.

### snackbar

**[Snackbar](https://m3.material.io/components/snackbar)** — [Source](src/feedback.js) · [Showcase](http://127.0.0.1:5173/components/snackbar) · Kit Snackbar · Snackbar

At 390px the action example is 358×48 with 16px side margins. The kit example is 344×48. Treat width as responsive. The action prevents automatic timeout even when timeoutMs is set. Check the 68px and 112px multiline layouts, action placement and dismissal timing separately.

**Examples** — Message with action · Multiline message and queued notifications

**Native** — 6 of 10 paired, 0 equal extents. Highest error 10.938/255 in `snackbar_withDismiss_lightTheme_emulator.png`.

### switch

**[Switches](https://m3.material.io/components/switch)** — [Source](src/selection.js) · [Showcase](http://127.0.0.1:5173/components/switch) · Kit Switch · Switch

The track measures 52×32, matching the kit. Every native pair has different raster dimensions. Compare the target bounds and icon position before adjusting the track. Include both disabled states, RTL, press expansion and focus ring placement.

**Examples** — On, off, icons, and disabled · Compose-derived thumb motion

**Native** — 14 of 17 paired, 0 equal extents. Highest error 10.086/255 in `switch_pressed_emulator.png`.

### tabs

**[Tabs](https://m3.material.io/components/tabs)** — [Source](src/reference.js) · [Showcase](http://127.0.0.1:5173/components/tabs) · Kit Tabs · Primary and secondary

The first example uses md-tabs and the scrollable sample uses m3e. The kit includes 48px and 64px layouts. The mobile strip extends beyond the stage by design. Check whether keyboard selection scrolls the focused tab into view, and compare the underline width and travel for label-only, icon-only and stacked tabs.

**Examples** — Primary and secondary · Scrollable tabs with icons

**Native** — 8 of 29 paired, 0 equal extents. Highest error 10.924/255 in `tabs_darkTheme_secondary_pressed_emulator.png`.

### text-fields

**[Text fields](https://m3.material.io/components/text-fields)** — [Source](src/updated.js) · [Showcase](http://127.0.0.1:5173/components/text-fields) · Kit Text fields · Text field

The example fields measure 199×56 and the supporting-text example is 199×70. The kit uses 210px widths in those examples. Width alone is inconclusive. The four native pairs are rounded tonal fields. Compare filled and outlined states, floating labels, prefix/suffix, connected RTL ends and disabled/error combinations.

**Examples** — Expressive filled and outlined · Connected fields · Material Web fields and select · Populated, error, and disabled

**Native** — 4 of 76 paired, 2 equal extents. Highest error 5.562/255 in `textField_disabled_roundedAndTonal_emulator.png`.

### toolbars

**[Toolbars](https://m3.material.io/components/toolbars)** — [Source](src/navigation.js) · [Showcase](http://127.0.0.1:5173/components/toolbars) · Kit Toolbars · Toolbar

The floating sample is 136×64 against the kit’s 168×64 example. Match the number of actions before comparing width. The tile uses m3e, the main example uses m3 and md controls. Check docked and vertical variants, overflow and collapsed spacing. Only horizontal floating samples were measured.

**Examples** — Floating and docked · Bottom app bar · Vertical and collapsible toolbars · Compact toolbar with overflow

**Native** — 2 of 70 paired, 2 equal extents. Highest error 1.821/255 in `horizontalFloatingToolbar_lightTheme_emulator.png`.

### tooltips

**[Tooltips](https://m3.material.io/components/tooltips)** — [Source](src/feedback.js) · [Showcase](http://127.0.0.1:5173/components/tooltips) · Kit Tooltips · Plain Tooltip

The visible plain bubble measures 148×24. Focusing its trigger sets aria-describedby to tip, but ariaDescribedByElements resolves to zero elements. The ID lives inside the tooltip shadow root. The rich example uses the same tooltip role even with action slots. Check focus traversal, edge collision, touch activation and dismissal. The plain light capture has a large residual.

**Examples** — Plain and rich

**Native** — 2 of 4 paired, 0 equal extents. Highest error 30.399/255 in `plainTooltip_lightTheme_emulator.png`.

### icons

**[Icons](https://fonts.google.com/icons)** — [Source](src/icon.js) · [Showcase](http://127.0.0.1:5173/components/icons) · Kit Icons · Symbol instances

The implementation uses Material Symbols Rounded with independent size, fill, weight, grade and optical size. The gallery shows fill and size only. Check directional icons in RTL and optical-size changes. The glyph is aria-hidden, so standalone meaningful icons need an accessible parent.

**Examples** — Fill and size

**Native** — Outside the mapped native families.

### banner

**Banner** — [Source](src/feedback.js) · [Showcase](http://127.0.0.1:5173/components/banner) · Kit Library extension

The component provides a surface, message and action slots. Its tile uses a dialog-style mock. Compare the live inline pattern at narrow widths and check how dynamic messages are announced. The component supplies no live-region role by default.

**Examples** — Inline message

**Native** — Outside the mapped native families.

### autocomplete

**Autocomplete** — [Source](src/input-core.js) · [Showcase](http://127.0.0.1:5173/components/autocomplete) · Kit Library extension

The tile shows a filled field. The implementation delegates suggestions to a native datalist, so browser styling and keyboard behavior vary. Document the actual popup and distinguish it from the custom search results list.

**Examples** — City suggestions

**Native** — Outside the mapped native families.

### data-table

**Data table** — [Source](src/containment.js) · [Showcase](http://127.0.0.1:5173/components/data-table) · Kit Library extension

The component styles the outer border and slotted table. The demo supplies its own cells. Compare overflow, header alignment and row density. Sorting, selection and pagination need separate product requirements before being treated as defects.

**Examples** — Simple table

**Native** — Outside the mapped native families.

### avatar

**Avatar** — [Source](src/kit.js) · [Showcase](http://127.0.0.1:5173/components/avatar) · Kit Avatars · Generic avatar

The 40px diameter matches. The image example supplies no src, so avatar mode displays initials. With a label, the initials are aria-hidden and the component supplies no alternative name. Check image, fallback, monogram and selection overlay independently.

**Examples** — Avatar styles

**Native** — Outside the mapped native families.

### keyboard

**Keyboard** — [Source](src/kit.js) · [Showcase](http://127.0.0.1:5173/components/keyboard) · Kit Utilities · Keyboard

The compact examples measure 318×188. The kit shows 412×338 portrait, 868×260 landscape and 342×284 floating frames. The component’s 360px maximum still applies in landscape. The gallery demonstrates only alphanumeric and keypad layouts. Shift and 123 emit key events without changing the layout internally.

**Examples** — Keyboard layouts

**Native** — Outside the mapped native families.
