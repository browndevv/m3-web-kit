/** Documentation inventory for the Material 3 Web Kit component library. */

export const categories = [
  {
    id: "buttons",
    title: "Buttons",
    slugs: [
      "button-groups",
      "buttons",
      "extended-fab",
      "fab-menu",
      "floating-action-button",
      "icon-buttons",
      "segmented-buttons",
      "split-button",
    ],
  },
  {
    id: "pickers",
    title: "Date & time pickers",
    slugs: ["date-pickers", "time-pickers", "scroll-fields"],
  },
  {
    id: "progress",
    title: "Loading & progress",
    slugs: ["loading-indicator", "progress-indicators"],
  },
  {
    id: "navigation",
    title: "Navigation",
    slugs: ["navigation-bar", "navigation-drawer", "navigation-rail"],
  },
  { id: "sheets", title: "Sheets", slugs: ["bottom-sheets", "side-sheets"] },
  {
    id: "other-components",
    title: "All other components",
    slugs: [
      "app-bars",
      "badges",
      "cards",
      "carousel",
      "checkbox",
      "chips",
      "dialogs",
      "divider",
      "lists",
      "menus",
      "radio-button",
      "search",
      "sliders",
      "snackbar",
      "switch",
      "tabs",
      "text-fields",
      "toolbars",
      "tooltips",
    ],
  },
];

const spec = (slug) => `https://m3.material.io/components/${slug}`;

export const pages = {
  "button-groups": {
    family: "Button groups",
    category: "Actions",
    summary:
      "Button groups organize related actions and can share a connected shape, selection, and size.",
    spec: spec("button-groups"),
    elements: ["m3-button-group"],
    examples: [
      {
        title: "Standard single selection",
        html: `<m3-button-group selection="single" required label="View">
  <button type="button" aria-pressed="true" value="grid">Grid</button>
  <button type="button" value="list">List</button>
</m3-button-group>`,
      },
      {
        title: "Connected group",
        html: `<m3-button-group connected selection="multiple" label="Format">
  <m3-button toggle value="bold">Bold</m3-button>
  <m3-button toggle value="italic" variant="tonal">Italic</m3-button>
  <m3-button toggle value="underline" variant="outlined">Underline</m3-button>
</m3-button-group>`,
      },
      {
        title: "Sizes and square shape",
        html: `<div class="row">
  <m3-button-group size="xs" shape="square" selection="single" label="XS">
    <m3-button size="xs" shape="square" toggle selected value="day">Day</m3-button>
    <m3-button size="xs" shape="square" toggle value="week">Week</m3-button>
  </m3-button-group>
  <m3-button-group size="m" connected selection="single" required label="Medium">
    <m3-icon-button size="m" toggle selected label="Grid view" value="grid"><m3-icon name="grid_view"></m3-icon></m3-icon-button>
    <m3-icon-button size="m" toggle label="List view" value="list"><m3-icon name="view_list"></m3-icon></m3-icon-button>
  </m3-button-group>
</div>`,
      },
    ],
    usage: `<m3-button-group connected selection="single" required label="View">
  <m3-button toggle selected value="grid">Grid</m3-button>
  <m3-button toggle value="list">List</m3-button>
</m3-button-group>`,
    api: [
      [
        "connected",
        "boolean",
        "Uses the connected Expressive shape treatment.",
      ],
      [
        "selection",
        "none | single | multiple",
        "Selection mode for child buttons.",
      ],
      ["required", "boolean", "Prevents clearing the last selected item."],
      ["size", "xs | s | m | l | xl", "Shared size for grouped buttons."],
      ["shape", "round | square", "Shared resting shape."],
      ["label", "string", "Accessible name for the group."],
    ],
    events: [["change", "Fired with detail.values after selection changes."]],
  },
  buttons: {
    family: "Buttons",
    category: "Actions",
    summary:
      "Buttons prompt the main actions in a UI. The Expressive button adds five sizes, square shape, and toggle selection.",
    spec: spec("buttons"),
    elements: [
      "m3-button",
      "md-filled-button",
      "md-filled-tonal-button",
      "md-elevated-button",
      "md-outlined-button",
      "md-text-button",
    ],
    examples: [
      {
        title: "Color configurations",
        html: `<div class="variant-sample-row">
  <m3-button variant="filled">Filled</m3-button>
  <m3-button variant="tonal">Tonal</m3-button>
  <m3-button variant="elevated">Elevated</m3-button>
  <m3-button variant="outlined">Outlined</m3-button>
  <m3-button variant="text">Text</m3-button>
</div>`,
      },
      {
        title: "Five sizes",
        html: `<div class="variant-sample-row size-samples">
  <div><m3-button size="xs">XS</m3-button><small>32 px</small></div>
  <div><m3-button size="s">S</m3-button><small>40 px</small></div>
  <div><m3-button size="m">M</m3-button><small>56 px</small></div>
  <div><m3-button size="l">L</m3-button><small>96 px</small></div>
  <div><m3-button size="xl">XL</m3-button><small>136 px</small></div>
</div>`,
      },
      {
        title: "Round and square",
        html: `<div class="variant-sample-row">
  <m3-button size="m" shape="round">Round</m3-button>
  <m3-button size="m" shape="square">Square</m3-button>
</div>`,
      },
      {
        title: "Toggle selection and leading icon",
        html: `<div class="variant-sample-row">
  <m3-button toggle variant="filled"><m3-icon slot="icon" name="favorite"></m3-icon><m3-icon slot="selected-icon" name="favorite" filled></m3-icon>Favorite</m3-button>
  <m3-button toggle selected shape="square" variant="tonal"><m3-icon slot="icon" name="bookmark"></m3-icon>Save</m3-button>
  <m3-button variant="outlined" disabled>Disabled</m3-button>
</div>`,
      },
    ],
    usage: `<m3-button size="m" shape="square" toggle>Favorite</m3-button>
<md-filled-button>Save</md-filled-button>`,
    api: [
      [
        "variant",
        "filled | tonal | elevated | outlined | text",
        "Color style. Default filled.",
      ],
      ["size", "xs | s | m | l | xl", "Expressive size. Default s."],
      ["shape", "round | square", "Resting shape."],
      ["toggle", "boolean", "Makes the button selectable."],
      ["selected", "boolean", "Selected toggle state."],
      ["preview-state", "hover | focus | pressed", "Documentation only: renders a state without pointer or keyboard input."],
      ["disabled", "boolean", "Disables interaction."],
      ["type", "button | submit | reset", "Native button type."],
    ],
    slots: [
      ["default", "Label text."],
      ["icon", "Leading icon."],
      ["selected-icon", "Icon shown when a toggle is selected."],
    ],
    events: [["change", "Fired when a toggle button changes selected state."]],
  },
  "extended-fab": {
    family: "Extended FABs",
    category: "Actions",
    summary:
      "Extended FABs pair a primary icon with a text label for the most important action on a screen.",
    spec: spec("extended-fab"),
    elements: ["m3-extended-fab"],
    examples: [
      {
        title: "Sizes and color",
        html: `<div class="row">
  <m3-extended-fab size="s"><span slot="icon"><m3-icon name="add"></m3-icon></span>Add item</m3-extended-fab>
  <m3-extended-fab size="m" variant="secondary"><span slot="icon"><m3-icon name="edit"></m3-icon></span>Compose</m3-extended-fab>
  <m3-extended-fab size="l" variant="tertiary-container"><span slot="icon"><m3-icon name="share"></m3-icon></span>Share</m3-extended-fab>
</div>`,
      },
    ],
    usage: `<m3-extended-fab>
  <span slot="icon"><m3-icon name="add"></m3-icon></span>
  Create
</m3-extended-fab>`,
    api: [
      ["size", "s | m | l", "Container size."],
      [
        "variant",
        "primary | secondary | tertiary and container colors",
        "Color role.",
      ],
      ["label", "string", "Accessible name when the visible label is omitted."],
    ],
    slots: [
      ["default", "Label text."],
      ["icon", "Leading icon."],
    ],
  },
  "fab-menu": {
    family: "FAB menu",
    category: "Actions",
    summary:
      "A FAB menu opens from a floating action button to reveal a short list of related actions.",
    spec: spec("fab-menu"),
    elements: ["m3-fab-menu"],
    examples: [
      {
        title: "Open related actions",
        html: `<div style="display:flex;justify-content:flex-end;width:100%;min-height:240px;align-items:flex-end">
  <m3-fab-menu>
    <button type="button">New item</button>
    <button type="button">Share</button>
  </m3-fab-menu>
</div>`,
      },
    ],
    usage: `<m3-fab-menu label="More actions">
  <button type="button">New item</button>
  <button type="button">Share</button>
</m3-fab-menu>`,
    api: [
      ["open", "boolean", "Whether the menu is expanded."],
      [
        "label",
        "string",
        "Accessible name for the FAB. Defaults to More actions.",
      ],
      ["variant", "primary | secondary | tertiary", "Color role."],
    ],
    methods: [["close()", "Closes the menu and returns focus to the FAB."]],
  },
  "floating-action-button": {
    family: "Floating action buttons",
    category: "Actions",
    summary:
      "FABs represent the primary action on a screen. Use a FAB for create, compose, or another high-emphasis action.",
    spec: spec("floating-action-button"),
    elements: ["m3-fab", "md-fab"],
    examples: [
      {
        title: "Sizes and color roles",
        html: `<div class="row">
  <m3-fab label="Create item"><m3-icon name="add"></m3-icon></m3-fab>
  <m3-fab size="m" variant="secondary" label="Edit"><m3-icon name="edit"></m3-icon></m3-fab>
  <m3-fab size="l" variant="tertiary-container" label="Favorite"><m3-icon name="favorite"></m3-icon></m3-fab>
  <md-fab label="Add"><span slot="icon"><m3-icon name="add"></m3-icon></span></md-fab>
</div>`,
      },
    ],
    usage: `<m3-fab label="Create"><m3-icon name="add"></m3-icon></m3-fab>`,
    api: [
      [
        "size",
        "s | m | l",
        "FAB size. Default s maps to the standard 56dp FAB.",
      ],
      ["variant", "primary-container and other color roles", "Color style."],
      ["label", "string", "Accessible name."],
      ["appear", "boolean", "Animate the FAB outward on appearance."],
      ["transform-target", "element ID", "Expand into a destination surface. Call restore() to return."],
    ],
  },
  "icon-buttons": {
    family: "Icon buttons",
    category: "Actions",
    summary:
      "Icon buttons trigger a compact action. Expressive icon buttons add sizes, widths, square shape, and toggle icons.",
    spec: spec("icon-buttons"),
    elements: [
      "m3-icon-button",
      "md-icon-button",
      "md-filled-icon-button",
      "md-filled-tonal-icon-button",
      "md-outlined-icon-button",
    ],
    examples: [
      {
        title: "Toggle and widths",
        html: `<div class="row">
  <m3-icon-button label="Favorite" variant="filled" toggle>
    <m3-icon name="favorite"></m3-icon>
    <span slot="selected-icon"><m3-icon name="favorite" filled></m3-icon></span>
  </m3-icon-button>
  <m3-icon-button label="Bookmark" size="m" width="wide" variant="tonal" shape="square" toggle>
    <m3-icon name="bookmark"></m3-icon>
    <span slot="selected-icon"><m3-icon name="bookmark" filled></m3-icon></span>
  </m3-icon-button>
  <m3-icon-button label="Edit" variant="outlined" size="xs"><m3-icon name="edit"></m3-icon></m3-icon-button>
</div>`,
      },
      {
        title: "Material Web icon buttons",
        html: `<div class="row">
  <md-icon-button aria-label="Settings"><m3-icon name="settings"></m3-icon></md-icon-button>
  <md-filled-icon-button aria-label="Add"><m3-icon name="add"></m3-icon></md-filled-icon-button>
  <md-filled-tonal-icon-button aria-label="Edit"><m3-icon name="edit"></m3-icon></md-filled-tonal-icon-button>
  <md-outlined-icon-button aria-label="Share"><m3-icon name="share"></m3-icon></md-outlined-icon-button>
</div>`,
      },
    ],
    usage: `<m3-icon-button label="Favorite" toggle>
  <m3-icon name="favorite"></m3-icon>
  <span slot="selected-icon"><m3-icon name="favorite" filled></m3-icon></span>
</m3-icon-button>`,
    api: [
      ["label", "string", "Accessible name. Required."],
      ["variant", "standard | filled | tonal | outlined", "Color style."],
      ["size", "xs | s | m | l | xl", "Expressive size."],
      ["width", "narrow | default | wide", "Container width."],
      ["shape", "round | square", "Resting shape."],
      ["toggle", "boolean", "Makes the icon button selectable."],
      ["focus-ring", "outer | inset", "Focus indicator placement. Inset matches the Android insetFocusRings option."],
    ],
    slots: [
      ["default", "Unselected icon."],
      ["selected-icon", "Icon shown when selected."],
    ],
  },
  "segmented-buttons": {
    family: "Segmented buttons",
    category: "Actions",
    summary:
      "Segmented buttons help people select options, switch views, or sort content. Material 3 now recommends button groups for many of these cases.",
    spec: spec("segmented-buttons"),
    elements: [
      "m3-segmented-button-set",
      "md-outlined-segmented-button-set",
      "md-outlined-segmented-button",
    ],
    examples: [
      {
        title: "Outlined segmented buttons",
        html: `<m3-segmented-button-set>
  <md-outlined-segmented-button label="Day" selected></md-outlined-segmented-button>
  <md-outlined-segmented-button label="Week"></md-outlined-segmented-button>
  <md-outlined-segmented-button label="Month"></md-outlined-segmented-button>
</m3-segmented-button-set>`,
      },
      {
        title: "Density",
        html: `<div class="stack compact-stack">${["0", "-1", "-2", "-3"]
          .map(
            (density) =>
              `
  <m3-segmented-button-set density="${density}" aria-label="Density ${density}"><md-outlined-segmented-button label="Day" selected></md-outlined-segmented-button><md-outlined-segmented-button label="Week"></md-outlined-segmented-button><md-outlined-segmented-button label="Month"></md-outlined-segmented-button></m3-segmented-button-set>`,
          )
          .join("")}
</div>`,
      },
    ],
    usage: `<m3-segmented-button-set density="0">
  <md-outlined-segmented-button label="Day" selected></md-outlined-segmented-button>
  <md-outlined-segmented-button label="Week"></md-outlined-segmented-button>
</m3-segmented-button-set>`,
    api: [
      ["density", "0 | -1 | -2 | -3", "Container height 48 / 44 / 40 / 36dp."],
      ["label", "string", "Visible segment label."],
      ["selected", "boolean", "Selected state."],
    ],
  },
  "split-button": {
    family: "Split buttons",
    category: "Actions",
    summary:
      "Split buttons combine a primary action with a menu of related alternatives.",
    spec: spec("split-button"),
    elements: ["m3-split-button"],
    examples: [
      {
        title: "Primary action and menu",
        html: `<m3-split-button id="split" label="Create">
  <md-menu-item slot="menu">New note</md-menu-item>
  <md-menu-item slot="menu">New folder</md-menu-item>
</m3-split-button>`,
      },
      {
        title: "Sizes and variants",
        html: `<div class="row">
  <m3-split-button size="xs" variant="tonal" label="Save"></m3-split-button>
  <m3-split-button size="m" variant="outlined" label="Share"></m3-split-button>
  <m3-split-button size="s" variant="elevated" label="Send" disabled></m3-split-button>
</div>`,
      },
    ],
    usage: `<m3-split-button label="Create">
  <md-menu-item slot="menu">New note</md-menu-item>
  <md-menu-item slot="menu">New folder</md-menu-item>
</m3-split-button>`,
    api: [
      ["label", "string", "Primary action label."],
      ["size", "xs | s | m | l | xl", "Expressive size."],
      ["variant", "filled | tonal | elevated | outlined", "Color style."],
      ["disabled", "boolean", "Disables both sides of the control."],
    ],
    slots: [
      ["default", "Optional custom primary label."],
      ["menu", "Menu items."],
    ],
    events: [["action", "Fired when the primary side is activated."]],
  },
  checkbox: {
    family: "Checkboxes",
    category: "Selection",
    summary:
      "Checkboxes select one or more items, or turn a single setting on or off.",
    spec: spec("checkbox"),
    elements: ["m3-checkbox", "md-checkbox"],
    examples: [
      {
        title: "States",
        html: `<div class="row">
  <label><m3-checkbox checked></m3-checkbox> Selected</label>
  <label><m3-checkbox></m3-checkbox> Unselected</label>
  <label><m3-checkbox indeterminate></m3-checkbox> Indeterminate</label>
  <label><m3-checkbox error checked></m3-checkbox> Error selected</label>
  <label><m3-checkbox error></m3-checkbox> Error unselected</label>
  <label><m3-checkbox error indeterminate></m3-checkbox> Error mixed</label>
  <label><m3-checkbox disabled></m3-checkbox> Disabled</label>
</div>`,
      },
    ],
    usage: `<label><m3-checkbox checked></m3-checkbox> Subscribe</label>`,
    api: [
      ["checked", "boolean", "Selected state."],
      ["indeterminate", "boolean", "Mixed selection state."],
      ["error", "boolean", "Error selected, unselected, or indeterminate."],
      ["disabled", "boolean", "Disables the control."],
    ],
  },
  chips: {
    family: "Chips",
    category: "Selection",
    summary:
      "Chips enter information, make selections, filter content, or trigger actions. Expressive chips use updated corners and selected shapes.",
    spec: spec("chips"),
    elements: [
      "m3-assist-chip",
      "m3-filter-chip",
      "m3-input-chip",
      "m3-suggestion-chip",
      "m3-chip-group",
      "md-chip-set",
    ],
    examples: [
      {
        title: "Expressive chip types",
        html: `<div class="row">
  <m3-assist-chip label="Schedule"></m3-assist-chip>
  <m3-filter-chip label="Filter" selected></m3-filter-chip>
  <m3-filter-chip label="Elevated" elevated></m3-filter-chip>
  <m3-input-chip label="Alex" person remove-only></m3-input-chip>
  <m3-suggestion-chip label="Suggestion"></m3-suggestion-chip>
  <m3-assist-chip label="Dragged" dragged></m3-assist-chip>
</div>`,
      },
      {
        title: "Chip groups",
        html: `<m3-chip-group layout="scroll" type="filter" label="Filters">
  <m3-filter-chip label="All" selected></m3-filter-chip>
  <m3-filter-chip label="Saved"></m3-filter-chip>
  <m3-filter-chip label="Nearby"></m3-filter-chip>
</m3-chip-group>
<m3-chip-group layout="wrap" type="input" label="People">
  <m3-input-chip label="Alex" person></m3-input-chip>
  <m3-input-chip label="Sam" person></m3-input-chip>
  <m3-input-chip label="Riley" person></m3-input-chip>
</m3-chip-group>`,
      },
    ],
    usage: `<m3-chip-group layout="scroll">
  <m3-filter-chip label="Unread" selected></m3-filter-chip>
</m3-chip-group>`,
    api: [
      ["label", "string", "Chip text."],
      ["selected", "boolean", "Filter chip selection."],
      ["elevated", "boolean", "Elevated filter, assist, or suggestion chip."],
      ["dragged", "boolean", "Dragged chip elevation and 16% state layer."],
      ["person", "boolean", "Fully rounded people input chip."],
      ["layout", "scroll | wrap", "Chip group single-row or wrapping layout."],
      ["disabled", "boolean", "Disables the chip."],
    ],
  },
  "radio-button": {
    family: "Radio button",
    category: "Selection",
    summary: "Radio buttons select one option from a set.",
    spec: spec("radio-button"),
    elements: ["m3-radio", "md-radio"],
    examples: [
      {
        title: "Exclusive choice",
        html: `<div class="row">
  <label><m3-radio name="plan" checked></m3-radio> Standard</label>
  <label><m3-radio name="plan"></m3-radio> Express</label>
  <label><m3-radio name="plan" disabled></m3-radio> Unavailable</label>
</div>`,
      },
    ],
    usage: `<label><m3-radio name="plan" checked></m3-radio> Standard</label>`,
    api: [
      ["checked", "boolean", "Selected state."],
      ["name", "string", "Groups radios into one exclusive set."],
      ["disabled", "boolean", "Disables the control."],
    ],
  },
  sliders: {
    family: "Sliders",
    category: "Selection",
    summary:
      "Sliders select a value from a range. Expressive sliders add sizes, centered tracks, vertical orientation, and inset icons.",
    spec: spec("sliders"),
    elements: ["m3-slider", "md-slider"],
    examples: [
      {
        title: "Standard and range",
        html: `<div class="stack" style="display:grid;gap:20px;width:min(100%,420px)">
  <m3-slider value="35" aria-label="Brightness"></m3-slider>
  <m3-slider size="m" range value-start="24" value-end="78" start-label="Start" end-label="End"></m3-slider>
  <md-slider value="60" aria-label="Volume"></md-slider>
</div>`,
      },
      {
        title: "Centered and vertical",
        html: `<div class="row" style="width:100%;align-items:center">
  <m3-slider centered min="-50" max="50" value="10" aria-label="Balance" style="flex:1 1 240px;max-width:420px"></m3-slider>
  <m3-slider orientation="vertical" size="m" value="50" aria-label="Level" style="--m3-slider-length: 180px"></m3-slider>
</div>`,
      },
    ],
    usage: `<m3-slider value="40" max="100" aria-label="Volume"></m3-slider>`,
    api: [
      ["value", "number", "Current value."],
      ["range", "boolean", "Two-thumb range slider."],
      ["size", "xs | s | m | l | xl", "Track and handle size."],
      ["centered", "boolean", "Fills from the center."],
      ["orientation", "horizontal | vertical", "Slider axis."],
      ["ticks", "boolean", "Shows tick marks."],
    ],
  },
  switch: {
    family: "Switches",
    category: "Selection",
    summary: "Switches toggle a single setting on or off.",
    spec: spec("switch"),
    elements: ["m3-switch", "md-switch"],
    examples: [
      {
        title: "On, off, icons, and disabled",
        html: `<div class="row">
  <label><m3-switch selected></m3-switch> Wi-Fi</label>
  <label><m3-switch icons></m3-switch> Bluetooth</label>
  <label><m3-switch selected show-only-selected-icon></m3-switch> Sync</label>
  <label><m3-switch disabled></m3-switch> Locked</label>
</div>`,
      },
    ],
    usage: `<label><m3-switch selected></m3-switch> Notifications</label>`,
    api: [
      ["selected", "boolean", "On state."],
      ["icons", "boolean", "Shows on/off icons."],
      ["disabled", "boolean", "Disables the control."],
    ],
  },
  "date-pickers": {
    family: "Date pickers",
    category: "Text input",
    summary:
      "Date pickers select a date or a range. This library supports calendar, docked, modal, input, and full-screen range variants.",
    spec: spec("date-pickers"),
    elements: ["m3-date-picker"],
    examples: [
      {
        title: "Single date",
        html: `<m3-date-picker label="Date" value="2026-12-23"></m3-date-picker>`,
      },
      {
        title: "Docked date field",
        html: `<div style="min-height:540px;display:flex;align-items:flex-start;justify-content:center"><m3-date-picker label="Date" variant="docked" value="2026-12-17"></m3-date-picker></div>`,
      },
      {
        title: "Date range",
        html: `<m3-date-picker label="Travel dates" range value="2026-12-23" end-value="2026-12-28" variant="docked"></m3-date-picker>`,
      },
      {
        title: "Full-screen range",
        html: `<m3-date-picker label="Trip" range variant="full-screen" value="2026-12-23" end-value="2026-12-28"></m3-date-picker>`,
      },
    ],
    usage: `<m3-date-picker name="start" label="Travel dates" range value="2026-12-23" end-value="2026-12-28"></m3-date-picker>`,
    api: [
      [
        "variant",
        "calendar | modal | docked | input | modal-input | full-screen",
        "Presentation.",
      ],
      ["value", "YYYY-MM-DD", "Committed date."],
      ["range", "boolean", "Selects a start and end date."],
      ["end-value", "YYYY-MM-DD", "Committed range end."],
      ["inline", "boolean", "Renders the calendar in the page."],
      ["min / max", "YYYY-MM-DD", "Allowed date bounds."],
    ],
  },
  "scroll-fields": {
    family: "Scroll fields",
    category: "Text input",
    summary:
      "Scroll fields select a unit of measurement by swiping, tapping adjacent values, or typing. They were added to Material in 2026.",
    spec: spec("scroll-fields"),
    elements: ["m3-scroll-field"],
    examples: [
      {
        title: "Time units",
        html: `<div class="row">
  <m3-scroll-field label="Hours" size="small" min="0" max="23" value="9" loop></m3-scroll-field>
  <m3-scroll-field label="Minutes" size="small" min="0" max="59" value="30" loop></m3-scroll-field>
  <m3-scroll-field label="Guests" size="medium" min="1" max="12" value="2"></m3-scroll-field>
</div>`,
      },
    ],
    usage: `<m3-scroll-field name="guests" label="Guests" min="1" max="12" value="2"></m3-scroll-field>`,
    api: [
      ["value", "string", "Current value."],
      ["min / max / step", "number", "Numeric range."],
      ["options", "string[]", "Custom value list."],
      ["loop", "boolean", "Wraps from last value to first."],
      ["size", "small | medium | large", "100 / 144 / 186dp minimum widths and 120dp height."],
      ["input-mode", "boolean", "Allows typed entry."],
    ],
  },
  search: {
    family: "Search",
    category: "Text input",
    summary:
      "Search lets people enter a query and choose from suggestions. Use the search view for a docked or full-screen results surface.",
    spec: spec("search"),
    elements: ["m3-search", "m3-search-view"],
    examples: [
      {
        title: "Search field",
        html: `<m3-search label="Search" placeholder="Find a component"></m3-search>`,
      },
      {
        title: "Search view",
        html: `<m3-search-view id="search-view" label="Search components" placeholder="Search components"></m3-search-view>`,
      },
      {
        title: "Search with avatar",
        html: `<m3-search label="Search" placeholder="Find a component" show-avatar><m3-avatar slot="avatar" variant="monogram" label="A" monogram="A"></m3-avatar></m3-search>`,
      },
    ],
    usage: `<m3-search-view label="Search" placeholder="Search components"></m3-search-view>`,
    api: [
      ["value", "string", "Current query."],
      ["label", "string", "Field label."],
      ["placeholder", "string", "Empty-state hint."],
      ["suggestions", "string[]", "Search view suggestions."],
      ["full-screen", "boolean", "Expands the search view to the viewport."],
      ["show-avatar", "boolean", "Shows the 50×48 avatar target."],
      ["disabled", "boolean", "Disables the search bar."],
    ],
    events: [["search", "Fired when a query is submitted."]],
  },
  "text-fields": {
    family: "Text fields",
    category: "Text input",
    summary:
      "Text fields collect typed input. Kit fields use inside labels, updated color, and a rounded 12dp shape. Connected groups tighten related fields with 4dp inner corners.",
    spec: spec("text-fields"),
    elements: [
      "m3-filled-text-field",
      "m3-outlined-text-field",
      "m3-text-field-group",
      "md-filled-text-field",
      "md-outlined-text-field",
    ],
    examples: [
      {
        title: "Expressive filled and outlined",
        html: `<div class="row">
  <m3-filled-text-field label="First name"></m3-filled-text-field>
  <m3-outlined-text-field label="Email" type="email"></m3-outlined-text-field>
</div>`,
      },
      {
        title: "Connected fields",
        html: `<m3-text-field-group>
  <m3-filled-text-field label="First name"></m3-filled-text-field>
  <m3-filled-text-field label="Last name"></m3-filled-text-field>
  <m3-filled-text-field label="Email" type="email"></m3-filled-text-field>
</m3-text-field-group>`,
      },
      {
        title: "Material Web fields and select",
        html: `<div class="row">
  <md-outlined-text-field label="Your name"></md-outlined-text-field>
  <md-filled-select label="Color">
    <md-select-option selected value="purple"><div slot="headline">Purple</div></md-select-option>
    <md-select-option value="green"><div slot="headline">Green</div></md-select-option>
  </md-filled-select>
</div>`,
      },
    ],
    usage: `<m3-outlined-text-field label="Email" type="email" required></m3-outlined-text-field>`,
    api: [
      ["label", "string", "Field label."],
      ["value", "string", "Current text."],
      ["type", "string", "Native input type."],
      ["required", "boolean", "Native required validation."],
      ["disabled", "boolean", "Disables the field."],
      ["error", "boolean", "Error state."],
    ],
  },
  "time-pickers": {
    family: "Time pickers",
    category: "Text input",
    summary:
      "Time pickers set a time of day. Expressive updates add a scroll variant alongside dial and input.",
    spec: spec("time-pickers"),
    elements: ["m3-time-picker"],
    examples: [
      {
        title: "Dial",
        html: `<m3-time-picker label="Time" value="09:30"></m3-time-picker>`,
      },
      {
        title: "Scroll and 24-hour input",
        html: `<div class="row">
  <m3-time-picker label="Scroll time" value="09:30" variant="scroll"></m3-time-picker>
  <m3-time-picker label="Departure" variant="input" format="24" value="18:05"></m3-time-picker>
</div>`,
      },
      {
        title: "Horizontal dial",
        html: `<m3-time-picker label="Horizontal" value="09:30" orientation="horizontal"></m3-time-picker>`,
      },
    ],
    usage: `<m3-time-picker name="departure" label="Departure" variant="dial" format="24"></m3-time-picker>`,
    api: [
      ["variant", "dial | scroll | input", "Picker presentation."],
      ["orientation", "vertical | horizontal", "Dial dialog layout."],
      ["format", "12 | 24", "Hour cycle."],
      ["value", "HH:mm", "Committed time."],
      ["inline", "boolean", "Renders the picker in the page."],
    ],
  },
  "bottom-sheets": {
    family: "Bottom sheets",
    category: "Containment",
    summary:
      "Bottom sheets show secondary content anchored to the bottom of the screen.",
    spec: spec("bottom-sheets"),
    elements: ["m3-bottom-sheet"],
    examples: [
      {
        title: "Modal sheet",
        html: `<md-filled-button id="sheet-trigger">Open sheet</md-filled-button>
<m3-bottom-sheet id="sheet" label="Share">
  <p>Share this page with a teammate.</p>
  <md-filled-button id="sheet-close">Done</md-filled-button>
</m3-bottom-sheet>`,
      },
    ],
    usage: `<m3-bottom-sheet label="Share">
  <p>Share this page.</p>
</m3-bottom-sheet>`,
    api: [
      ["open", "boolean", "Whether the sheet is visible."],
      ["standard", "boolean", "Non-modal sheet."],
      ["expanded", "boolean", "Starts at the expanded height."],
      ["draggable", "boolean", "Shows a drag handle."],
      ["label", "string", "Accessible name."],
    ],
    methods: [
      ["show()", "Opens the sheet."],
      ["close()", "Closes the sheet."],
    ],
  },
  cards: {
    family: "Cards",
    category: "Containment",
    summary: "Cards display content and actions about a single subject.",
    spec: spec("cards"),
    elements: [
      "m3-filled-card",
      "m3-outlined-card",
      "m3-elevated-card",
      "md-filled-card",
      "md-outlined-card",
      "md-elevated-card",
    ],
    examples: [
      {
        title: "Filled, outlined, and elevated",
        html: `<div class="variant-sample-row">
  <m3-filled-card class="example-card">
    <div class="sample-photo photo-coast" role="img" aria-label="Mediterranean coast"></div>
    <strong>Weekend in Italy</strong><p>Explore the coast.</p><m3-button variant="text">Explore</m3-button>
  </m3-filled-card>
  <m3-outlined-card class="example-card">
    <div class="sample-photo photo-lake" role="img" aria-label="Mountain lake"></div>
    <strong>Mountain retreat</strong><p>Find a quiet escape.</p><m3-button variant="text">Explore</m3-button>
  </m3-outlined-card>
  <m3-elevated-card class="example-card">
    <div class="sample-photo photo-garden" role="img" aria-label="Botanical garden"></div>
    <strong>Botanical garden</strong><p>Discover a new favorite.</p><m3-button variant="text">Explore</m3-button>
  </m3-elevated-card>
</div>`,
      },
      {
        title: "Interactive and disabled",
        html: `<div class="variant-sample-row">
  <m3-filled-card class="example-card" interactive><m3-icon name="bookmark" size="32"></m3-icon><strong>Saved places</strong><p>3 collections</p></m3-filled-card>
  <m3-filled-card class="example-card" interactive disabled><m3-icon name="bookmark" size="32"></m3-icon><strong>Unavailable</strong><p>Disabled card</p></m3-filled-card>
</div>`,
      },
      {
        title: "Horizontal",
        html: `<div class="stack compact-stack" style="width:min(100%,360px)">
  <m3-outlined-card orientation="horizontal">
    <div class="sample-photo photo-lake" role="img" aria-label="Mountain lake"></div>
    <div><strong>Mountain retreat</strong><br /><small>2 nights · Lake view</small></div>
  </m3-outlined-card>
  <m3-filled-card orientation="horizontal" interactive>
    <div class="sample-photo photo-coast" role="img" aria-label="Mediterranean coast"></div>
    <div><strong>Weekend in Italy</strong><br /><small>Coastal itinerary</small></div>
  </m3-filled-card>
</div>`,
      },
    ],
    usage: `<m3-filled-card interactive>
  <h2>Weekend plans</h2>
  <p>Make time for the things you love.</p>
</m3-filled-card>`,
    api: [
      [
        "interactive",
        "boolean",
        "Adds hover, focus, pressed, and keyboard activation.",
      ],
      ["disabled", "boolean", "Disables an interactive card."],
      ["orientation", "vertical | horizontal", "Horizontal places 80dp flush media beside inset text."],
    ],
  },
  carousel: {
    family: "Carousel",
    category: "Containment",
    summary:
      "Carousels show a collection of items that can scroll on and off screen. Layouts follow Material keylines.",
    spec: spec("carousel"),
    elements: ["m3-carousel"],
    examples: [
      {
        title: "Multi-browse",
        html: `<m3-carousel item-width="186" item-spacing="8" pagination aria-label="Featured places">
  <div class="sample-photo photo-coast" role="img" aria-label="Mediterranean coast"></div>
  <div class="sample-photo photo-lake" role="img" aria-label="Mountain lake"></div>
  <div class="sample-photo photo-garden" role="img" aria-label="Botanical garden"></div>
  <div class="sample-photo photo-city" role="img" aria-label="Lisbon street"></div>
  <div class="sample-photo photo-coast" role="img" aria-label="Seaside town"></div>
</m3-carousel>`,
      },
      {
        title: "Hero and centered hero",
        html: `<div class="stack carousel-examples">
  <m3-carousel variant="hero" alignment="start" item-spacing="8" pagination aria-label="Hero">
    <div class="sample-photo photo-city" role="img" aria-label="Lisbon"></div>
    <div class="sample-photo photo-lake" role="img" aria-label="Mountain lake"></div>
    <div class="sample-photo photo-garden" role="img" aria-label="Garden"></div>
  </m3-carousel>
  <m3-carousel variant="centered-hero" item-spacing="8" pagination aria-label="Centered hero">
    <div class="sample-photo photo-coast" role="img" aria-label="Coast"></div>
    <div class="sample-photo photo-garden" role="img" aria-label="Garden"></div>
    <div class="sample-photo photo-city" role="img" aria-label="Lisbon"></div>
  </m3-carousel>
</div>`,
      },
      {
        title: "Uncontained",
        html: `<m3-carousel variant="uncontained" item-width="170" item-spacing="8" aria-label="Uncontained">
  <div class="sample-photo photo-coast" role="img" aria-label="Coast"></div>
  <div class="sample-photo photo-lake" role="img" aria-label="Lake"></div>
  <div class="sample-photo photo-city" role="img" aria-label="City"></div>
  <div class="sample-photo photo-garden" role="img" aria-label="Garden"></div>
</m3-carousel>`,
      },
      {
        title: "Full-screen vertical",
        html: `<m3-carousel variant="full-screen" pagination aria-label="Full-screen places" style="width:min(100%,360px);--m3-carousel-height:300px">
  <div class="sample-photo photo-coast" role="img" aria-label="Coast"></div>
  <div class="sample-photo photo-lake" role="img" aria-label="Lake"></div>
  <div class="sample-photo photo-city" role="img" aria-label="City"></div>
</m3-carousel>`,
      },
    ],
    usage: `<m3-carousel variant="multi-browse" item-width="186" item-spacing="8" pagination>
  <article>One</article>
  <article>Two</article>
</m3-carousel>`,
    api: [
      [
        "variant",
        "multi-browse | hero | centered-hero | uncontained | full-screen",
        "Keyline layout.",
      ],
      ["alignment", "start | center", "Hero alignment."],
      ["vertical", "boolean", "Vertical paging."],
      ["pagination", "boolean", "Shows pager controls."],
      [
        "item-width / item-spacing",
        "number",
        "Preferred item geometry in pixels.",
      ],
    ],
    methods: [
      ["goTo(index, animate?)", "Moves to a snap position."],
      ["scrollItems(direction)", "Moves by one item."],
    ],
  },
  dialogs: {
    family: "Dialogs",
    category: "Containment",
    summary:
      "Dialogs present important prompts. Use a basic dialog for decisions and a full-screen dialog for longer tasks.",
    spec: spec("dialogs"),
    elements: ["m3-dialog"],
    examples: [
      {
        title: "Basic, list, and full-screen",
        html: `<div class="row">
  <m3-button id="dialog-trigger" variant="outlined">Open dialog</m3-button>
  <m3-button id="fullscreen-trigger" variant="tonal">Full-screen dialog</m3-button>
  <m3-button id="list-dialog-trigger" variant="outlined">List dialog</m3-button>
  <m3-button data-demo-target="scroll-dialog" data-demo-action="show" variant="outlined">Scrollable list dialog</m3-button>
</div>
<m3-dialog id="dialog">
  <div slot="headline">Discard draft?</div>
  <form slot="content" method="dialog">The unsaved note will be lost.</form>
  <div slot="actions">
    <m3-button variant="text" data-demo-target="dialog" data-demo-action="close">Cancel</m3-button>
    <m3-button id="dialog-close" variant="text">Discard</m3-button>
  </div>
</m3-dialog>
<m3-dialog id="full-dialog" full-screen>
  <div slot="headline">Edit note</div>
  <form slot="content" method="dialog">Full-screen editing surface.</form>
  <div slot="actions"><m3-button id="fullscreen-close">Save</m3-button></div>
</m3-dialog>
<m3-dialog id="list-dialog" type="list">
  <div slot="headline">Accounts</div>
  <div slot="content">
    <m3-list>
      <m3-list-item type="button"><span slot="headline">alex@example.com</span></m3-list-item>
      <m3-list-item type="button"><span slot="headline">sam@example.com</span></m3-list-item>
    </m3-list>
  </div>
  <div slot="actions"><m3-button id="list-dialog-close" variant="text">Close</m3-button></div>
</m3-dialog>
<m3-dialog id="scroll-dialog" type="scrollable-list">
  <div slot="headline">Set ringtone</div>
  <div slot="content">
    <m3-list>${["Callisto", "Ganymede", "Luna", "Oberon", "Phobos", "Titan", "Triton", "Umbriel", "Europa", "Io"]
      .map(
        (name, index) =>
          `
      <m3-list-item type="button"><m3-radio slot="start" name="ringtone" ${index === 2 ? "checked" : ""} aria-label="${name}"></m3-radio><span slot="headline">${name}</span></m3-list-item>`,
      )
      .join("")}
    </m3-list>
  </div>
  <div slot="actions">
    <m3-button variant="text" data-demo-target="scroll-dialog" data-demo-action="close">Cancel</m3-button>
    <m3-button variant="text" data-demo-target="scroll-dialog" data-demo-action="close">OK</m3-button>
  </div>
</m3-dialog>`,
      },
    ],
    usage: `<m3-dialog>
  <div slot="headline">Reset settings?</div>
  <form slot="content" method="dialog">This cannot be undone.</form>
  <div slot="actions">
    <md-text-button form="dialog">Cancel</md-text-button>
    <md-text-button>Reset</md-text-button>
  </div>
</m3-dialog>`,
    api: [
      [
        "full-screen",
        "boolean",
        "Uses the full-screen dialog layout on m3-dialog.",
      ],
      ["type", "basic | list | scrollable-list", "Dialog anatomy."],
      ["xr", "boolean", "Uses the 36dp XR container."],
      ["open", "boolean", "Whether the dialog is visible."],
    ],
    slots: [
      ["headline", "Title."],
      ["content", "Body."],
      ["actions", "Action buttons."],
    ],
    methods: [
      ["show()", "Opens the dialog."],
      ["close()", "Closes the dialog."],
    ],
  },
  divider: {
    family: "Divider",
    category: "Containment",
    summary:
      "Dividers are thin lines that group content in lists and containers.",
    spec: spec("divider"),
    elements: ["m3-divider", "md-divider"],
    examples: [
      {
        title: "Full width, inset, and vertical",
        html: `<div style="width:min(100%,360px)">
  <p>Inbox</p>
  <m3-divider></m3-divider>
  <p>Starred</p>
  <m3-divider inset></m3-divider>
  <p>Archive</p>
  <m3-divider middle></m3-divider>
  <div style="display:flex;align-items:center;gap:12px;height:40px">
    <span>Start</span>
    <m3-divider vertical></m3-divider>
    <span>End</span>
  </div>
  <m3-divider subhead="Recent"></m3-divider>
</div>`,
      },
    ],
    usage: `<m3-divider></m3-divider>
<m3-divider inset></m3-divider>
<m3-divider vertical></m3-divider>
<m3-divider subhead="Recent"></m3-divider>`,
    api: [
      ["inset", "boolean", "Insets the divider 16dp from the start edge."],
      ["inset-end", "boolean", "Insets the divider from the end edge."],
      ["middle", "boolean", "Insets the divider 16dp from both edges."],
      ["vertical", "boolean", "Draws a vertical divider."],
      ["subhead", "string", "Adds a 25dp divider with a subhead label."],
    ],
  },
  lists: {
    family: "Lists",
    category: "Containment",
    summary:
      "Lists are continuous indexes of text, icons, and actions. Expressive lists add segmented selection, drag reorder, and swipe-to-reveal actions.",
    spec: spec("lists"),
    elements: ["m3-list", "m3-list-item", "md-list", "md-list-item"],
    examples: [
      {
        title: "Segmented selectable list",
        html: `<m3-list segmented selection="single" label="Mailbox">
  <m3-list-item type="button" selected value="inbox">
    <span slot="start"><m3-icon name="inbox"></m3-icon></span>
    <span slot="headline">Inbox</span>
    <span slot="supporting-text">12 unread messages</span>
    <md-badge slot="end" value="12"></md-badge>
  </m3-list-item>
  <m3-list-item type="button" value="starred">
    <span slot="start"><m3-icon name="bookmark"></m3-icon></span>
    <span slot="headline">Starred</span>
  </m3-list-item>
</m3-list>`,
      },
      {
        title: "Draggable list",
        html: `<m3-list draggable label="Folders">
  <m3-list-item type="button" value="inbox"><span slot="headline">Inbox</span></m3-list-item>
  <m3-list-item type="button" value="starred"><span slot="headline">Starred</span></m3-list-item>
  <m3-list-item type="button" value="sent" alignment="top"><span slot="headline">Sent</span><span slot="supporting-text">Top aligned</span></m3-list-item>
</m3-list>`,
      },
      {
        title: "Swipe and dragged states",
        html: `<m3-list label="Messages">
  <m3-list-item type="button" swipeable>
    <span slot="headline">New message</span>
    <m3-button slot="reveal-actions" variant="tonal">Archive</m3-button>
  </m3-list-item>
  <m3-list-item type="button" dragged>
    <span slot="headline">Inbox</span>
  </m3-list-item>
</m3-list>`,
      },
    ],
    usage: `<m3-list segmented selection="single" label="Mailbox">
  <m3-list-item type="button" value="inbox">
    <span slot="headline">Inbox</span>
  </m3-list-item>
</m3-list>`,
    api: [
      ["selection", "none | single | multiple", "List selection mode."],
      ["segmented", "boolean", "Uses the Expressive segmented treatment."],
      ["draggable", "boolean", "Reorder by dragging or pressing Alt+Up or Alt+Down."],
      ["selected", "boolean", "Item selected state."],
      ["dragged", "boolean", "Dragged item state with 76dp height and 16% layer."],
      ["swipeable", "boolean", "Enables swipe-to-reveal actions."],
      ["revealed", "boolean", "Whether swipe actions are revealed."],
      ["swipe-state", "default | initiate | action | revealed", "Current swipe gesture state."],
      ["alignment", "middle | top", "80dp middle or 100dp top-aligned item."],
      ["value", "string", "Item value reported in change events."],
    ],
    methods: [["moveItem(item, direction)", "Move a row by −1 or 1. Returns false at a boundary."]],
    events: [
      ["change", "Fired with detail.values after selection changes."],
      ["reorder", "Reports the item, from and to indices, and ordered values."],
    ],
  },
  menus: {
    family: "Menus",
    category: "Containment",
    summary:
      "Menus show a temporary list of choices. Expressive menus add standard and vibrant color, plus context positioning.",
    spec: spec("menus"),
    elements: [
      "m3-menu",
      "m3-menu-item",
      "m3-menu-group",
      "md-menu",
      "md-menu-item",
      "md-sub-menu",
    ],
    examples: [
      {
        title: "Vibrant menu",
        html: `<div style="position:relative">
  <m3-button id="menu-anchor" variant="tonal">Options</m3-button>
  <m3-menu id="expressive-menu" anchor="menu-anchor" vibrant>
    <m3-menu-item>New document</m3-menu-item>
    <m3-menu-item active>Rename</m3-menu-item>
    <m3-menu-item selected>Delete</m3-menu-item>
  </m3-menu>
</div>`,
      },
      {
        title: "Standard menu",
        html: `<div style="position:relative">
  <m3-button id="standard-menu-anchor" data-menu-target="standard-menu" variant="outlined">Standard options</m3-button>
  <m3-menu id="standard-menu" anchor="standard-menu-anchor">
    <m3-menu-item>New document</m3-menu-item>
    <m3-menu-item active>Rename</m3-menu-item>
    <m3-menu-item selected>Delete</m3-menu-item>
  </m3-menu>
</div>`,
      },
      {
        title: "Grouped menu",
        html: `<div style="position:relative">
  <m3-button id="group-menu-anchor" variant="tonal">Grouped</m3-button>
  <m3-menu id="group-menu" anchor="group-menu-anchor">
    <m3-menu-group label="Edit">
      <m3-menu-item>Cut</m3-menu-item>
      <m3-menu-item>Copy</m3-menu-item>
    </m3-menu-group>
    <m3-menu-group label="Share">
      <m3-menu-item>Send</m3-menu-item>
    </m3-menu-group>
  </m3-menu>
</div>`,
      },
    ],
    usage: `<m3-button id="menu-anchor">Options</m3-button>
<m3-menu anchor="menu-anchor" vibrant>
  <m3-menu-item>Rename</m3-menu-item>
</m3-menu>`,
    api: [
      ["anchor", "string", "ID of the anchor element."],
      ["open", "boolean", "Whether the menu is visible."],
      ["vibrant", "boolean", "Uses the vibrant Expressive color style."],
      ["label", "string", "Menu group heading."],
      ["active", "boolean", "Menu item Active state with an 8% layer."],
      ["selected", "boolean", "Selected menu item."],
    ],
    methods: [
      ["showAt(x, y)", "Opens the menu at viewport coordinates."],
      ["bindContext(target, button)", "Connects secondary click, long press, Shift+F10 and an optional overflow button. Returns a cleanup function."],
    ],
  },
  "side-sheets": {
    family: "Side sheets",
    category: "Containment",
    summary:
      "Side sheets show secondary content anchored to the start or end edge of the screen.",
    spec: spec("side-sheets"),
    elements: ["m3-side-sheet"],
    examples: [
      {
        title: "Modal and standard",
        html: `<div class="row">
  <m3-button id="side-trigger">Open side sheet</m3-button>
  <m3-button id="standard-side-trigger" variant="outlined">Standard</m3-button>
</div>
<div style="display:flex;min-height:320px;overflow:hidden;background:var(--md-sys-color-surface-container-low);border-radius:16px">
  <section style="flex:1;min-width:0;padding:24px">
    <h3>Library</h3><p>Browse your saved items.</p>
  </section>
  <m3-side-sheet id="standard-side" label="Filters" divider>
    <p>Adjust your preferences</p>
    <label><m3-checkbox></m3-checkbox> Saved</label>
    <m3-button slot="actions" data-demo-target="standard-side" data-demo-action="close">Apply</m3-button>
  </m3-side-sheet>
</div>
<m3-side-sheet id="side" modal label="Details">
  <p>Supporting details for the current item.</p>
  <m3-button id="side-close">Done</m3-button>
</m3-side-sheet>`,
      },
    ],
    usage: `<m3-side-sheet modal label="Details">
  <p>Supporting details.</p>
</m3-side-sheet>`,
    api: [
      ["modal", "boolean", "Shows a scrim and traps focus."],
      ["placement", "start | end", "Logical edge."],
      ["detached", "boolean", "Adds 16px margins and rounded corners."],
      ["back-button", "boolean", "Displays the back icon and emits a back event."],
      ["divider", "boolean", "Adds a divider at the sheet edge or action area."],
      ["predictive-back-progress", "0–1", "Controls the Android predictive-back transform."],
      ["predictive-back-edge", "left | right", "Physical edge of the active back gesture."],
      ["open", "boolean", "Whether the sheet is visible."],
      ["label", "string", "Accessible name."],
    ],
    methods: [
      ["show()", "Opens the sheet."],
      ["close()", "Closes the sheet."],
    ],
  },
  badges: {
    family: "Badges",
    category: "Communication",
    summary:
      "Badges show a notification, count, or status on an icon or navigation item.",
    spec: spec("badges"),
    elements: ["m3-badge", "md-badge"],
    examples: [
      {
        title: "Small and large badges",
        html: `<div class="row">
  <m3-badge>
    <m3-icon-button label="Notifications" variant="tonal"><m3-icon name="notifications"></m3-icon></m3-icon-button>
  </m3-badge>
  <m3-badge value="3">
    <m3-icon-button label="Inbox" variant="tonal"><m3-icon name="inbox"></m3-icon></m3-icon-button>
  </m3-badge>
  <m3-badge value="1200">
    <m3-icon-button label="Mail" variant="tonal"><m3-icon name="mail"></m3-icon></m3-icon-button>
  </m3-badge>
</div>`,
      },
      {
        title: "Anchors: bare icon, icon button, and RTL",
        html: `<div class="row">
  <m3-badge><m3-icon name="notifications" label="Notifications, new"></m3-icon></m3-badge>
  <m3-badge value="8"><m3-icon name="chat" label="Chat, 8 unread"></m3-icon></m3-badge>
  <m3-badge value="42"><m3-icon-button label="Inbox, 42 unread" variant="standard"><m3-icon name="inbox"></m3-icon></m3-icon-button></m3-badge>
  <span dir="rtl" class="row">
    <m3-badge><m3-icon name="notifications" label="إشعارات"></m3-icon></m3-badge>
    <m3-badge value="128"><m3-icon-button label="البريد" variant="standard"><m3-icon name="mail"></m3-icon></m3-icon-button></m3-badge>
  </span>
</div>`,
      },
    ],
    usage: `<m3-badge value="3">
  <m3-icon-button label="Inbox">
    <m3-icon name="inbox"></m3-icon>
  </m3-icon-button>
</m3-badge>`,
    api: [
      [
        "value",
        "string",
        "Optional count or short label. Counts above 999 show as 999+.",
      ],
    ],
  },
  "loading-indicator": {
    family: "Loading indicator",
    category: "Communication",
    summary:
      "The loading indicator shows short indeterminate waits and is the Expressive replacement for most indeterminate circular progress.",
    spec: spec("loading-indicator"),
    elements: ["m3-loading-indicator"],
    examples: [
      {
        title: "Uncontained and contained",
        html: `<div class="row">
  <m3-loading-indicator label="Loading"></m3-loading-indicator>
  <m3-loading-indicator contained label="Refreshing"></m3-loading-indicator>
</div>`,
      },
    ],
    usage: `<m3-loading-indicator contained label="Loading"></m3-loading-indicator>`,
    api: [
      ["contained", "boolean", "Draws the indicator on a container."],
      ["active", "boolean", "Whether the indicator is animating."],
      ["label", "string", "Accessible name."],
      ["progress", "number", "Optional determinate progress."],
    ],
  },
  "progress-indicators": {
    family: "Progress indicators",
    category: "Communication",
    summary:
      "Progress indicators show the status of a process. Expressive indicators can be wavy, and linear indicators can show a stop.",
    spec: spec("progress-indicators"),
    elements: [
      "m3-linear-progress",
      "m3-circular-progress",
      "md-linear-progress",
      "md-circular-progress",
    ],
    examples: [
      {
        title: "Wavy determinate and indeterminate",
        html: `<div style="display:grid;gap:16px;width:min(100%,420px)">
  <m3-linear-progress value="0.6" wavy label="Upload progress"></m3-linear-progress>
  <div class="row">
    <m3-circular-progress value="0.75" wavy label="Upload progress"></m3-circular-progress>
    <m3-circular-progress indeterminate wavy label="Loading"></m3-circular-progress>
    <md-circular-progress indeterminate aria-label="Loading"></md-circular-progress>
  </div>
</div>`,
      },
    ],
    usage: `<m3-linear-progress value="0.6" wavy label="Upload"></m3-linear-progress>`,
    api: [
      ["value", "number", "Determinate progress from 0 to max."],
      ["indeterminate", "boolean", "Unknown duration."],
      ["wavy", "boolean", "Expressive wavy track."],
      ["thickness", "thin | thick", "Stroke weight."],
      ["stop", "boolean", "Shows the linear stop indicator."],
    ],
  },
  snackbar: {
    family: "Snackbar",
    category: "Communication",
    summary:
      "Snackbars show a short update about an app process, with an optional action.",
    spec: spec("snackbar"),
    elements: ["m3-snackbar"],
    examples: [
      {
        title: "Message with action",
        html: `<md-filled-button id="snack-trigger">Show snackbar</md-filled-button>
<m3-snackbar id="snack" action="Undo" dismissible></m3-snackbar>`,
      },
    ],
    usage: `<m3-snackbar id="notice" action="Undo" dismissible></m3-snackbar>
<script type="module">
  document.querySelector("#notice").show("Changes saved");
</script>`,
    api: [
      ["label-text", "string", "Message text."],
      ["action", "string", "Optional action label."],
      ["timeout-ms", "number", "Auto-dismiss delay."],
      ["dismissible", "boolean", "Shows a close affordance."],
    ],
    methods: [
      ["show(message?)", "Displays the snackbar."],
      ["close(reason?)", "Hides the snackbar."],
    ],
  },
  tooltips: {
    family: "Tooltips",
    category: "Communication",
    summary:
      "Tooltips display a brief label or a richer message when someone hovers or focuses a control.",
    spec: spec("tooltips"),
    elements: ["m3-tooltip"],
    examples: [
      {
        title: "Plain and rich",
        html: `<div class="row">
  <m3-tooltip text="Additional information">
    <md-outlined-button>Hover or focus</md-outlined-button>
  </m3-tooltip>
  <m3-tooltip rich headline="About this component" text="Hover, focus, or press Escape to dismiss.">
    <md-outlined-button>Learn more</md-outlined-button>
  </m3-tooltip>
</div>`,
      },
    ],
    usage: `<m3-tooltip text="Save changes">
  <md-icon-button aria-label="Save"></md-icon-button>
</m3-tooltip>`,
    api: [
      ["text", "string", "Supporting text."],
      ["headline", "string", "Rich tooltip title."],
      ["rich", "boolean", "Uses the rich tooltip layout."],
      ["placement", "top | bottom", "Preferred position."],
    ],
  },
  "app-bars": {
    family: "App bars",
    category: "Navigation",
    summary:
      "Top app bars help people navigate a product. Expressive bars add search, medium flexible, and large flexible variants.",
    spec: spec("app-bars"),
    elements: ["m3-top-app-bar"],
    examples: [
      {
        title: "Small, centered, and search",
        html: `<div style="display:grid;gap:16px;width:100%">
  <m3-top-app-bar>
    <m3-icon-button slot="navigationIcon" variant="standard" label="Back"><m3-icon name="arrow_back"></m3-icon></m3-icon-button>
    <span slot="title">Inbox</span>
    <m3-icon-button slot="actionItems" variant="standard" label="Search"><m3-icon name="search"></m3-icon></m3-icon-button>
  </m3-top-app-bar>
  <m3-top-app-bar center-title>
    <span slot="title">Centered</span>
  </m3-top-app-bar>
  <m3-top-app-bar variant="search">
    <m3-search slot="title" label="Search mail" placeholder="Search mail"></m3-search>
  </m3-top-app-bar>
  <m3-top-app-bar xr>
    <span slot="title">XR inbox</span>
  </m3-top-app-bar>
</div>`,
      },
      {
        title: "Medium and large",
        html: `<div style="display:grid;gap:16px;width:100%">
  <m3-top-app-bar variant="medium">
    <m3-icon-button slot="navigationIcon" variant="standard" label="Back"><m3-icon name="arrow_back"></m3-icon></m3-icon-button>
    <span slot="title">Explore</span>
    <m3-icon-button slot="actionItems" variant="standard" label="Search"><m3-icon name="search"></m3-icon></m3-icon-button>
  </m3-top-app-bar>
  <m3-top-app-bar variant="large">
    <m3-icon-button slot="navigationIcon" variant="standard" label="Back"><m3-icon name="arrow_back"></m3-icon></m3-icon-button>
    <span slot="title">Collections</span>
    <m3-icon-button slot="actionItems" variant="standard" label="Search"><m3-icon name="search"></m3-icon></m3-icon-button>
  </m3-top-app-bar>
</div>`,
      },
    ],
    usage: `<m3-top-app-bar variant="medium-flexible">
  <span slot="title">Library</span>
</m3-top-app-bar>`,
    api: [
      [
        "variant",
        "small | search | medium | medium-flexible | large | large-flexible",
        "App bar layout. Medium is 112dp and large is 120dp.",
      ],
      ["center-title", "boolean", "Centers the title."],
      ["sticky", "boolean", "Pins the bar to the top of the viewport."],
      ["xr", "boolean", "Uses the 72dp XR app bar with 36dp corners."],
    ],
    slots: [
      ["navigationIcon", "Leading navigation control."],
      ["title", "Title or search field."],
      ["subtitle", "Optional subtitle."],
      ["actionItems", "Trailing actions."],
    ],
  },
  "navigation-bar": {
    family: "Navigation bar",
    category: "Navigation",
    summary:
      "Navigation bars switch between top-level views on compact screens. Destinations can stack or sit in a horizontal layout.",
    spec: spec("navigation-bar"),
    elements: [
      "m3-navigation-bar",
      "m3-navigation-tab",
      "md-navigation-bar",
      "md-navigation-tab",
    ],
    examples: [
      {
        title: "Three destinations",
        html: `<m3-navigation-bar adaptive>
  <m3-navigation-tab active label="Home">
    <span slot="active-icon"><m3-icon name="home" filled></m3-icon></span>
    <span slot="inactive-icon"><m3-icon name="home"></m3-icon></span>
  </m3-navigation-tab>
  <m3-navigation-tab label="Saved">
    <span slot="active-icon"><m3-icon name="favorite" filled></m3-icon></span>
    <span slot="inactive-icon"><m3-icon name="favorite"></m3-icon></span>
  </m3-navigation-tab>
  <m3-navigation-tab label="Profile">
    <span slot="active-icon"><m3-icon name="person" filled></m3-icon></span>
    <span slot="inactive-icon"><m3-icon name="person"></m3-icon></span>
  </m3-navigation-tab>
</m3-navigation-bar>`,
      },
      {
        title: "Horizontal items (medium windows)",
        html: `<m3-navigation-bar horizontal>
  <m3-navigation-tab active label="Home">
    <span slot="active-icon"><m3-icon name="home" filled></m3-icon></span>
    <span slot="inactive-icon"><m3-icon name="home"></m3-icon></span>
  </m3-navigation-tab>
  <m3-navigation-tab label="Saved">
    <span slot="active-icon"><m3-icon name="favorite" filled></m3-icon></span>
    <span slot="inactive-icon"><m3-icon name="favorite"></m3-icon></span>
  </m3-navigation-tab>
  <m3-navigation-tab label="Profile">
    <span slot="active-icon"><m3-icon name="person" filled></m3-icon></span>
    <span slot="inactive-icon"><m3-icon name="person"></m3-icon></span>
  </m3-navigation-tab>
</m3-navigation-bar>`,
      },
      {
        title: "Badges",
        html: `<m3-navigation-bar>
  <m3-navigation-tab active label="Inbox" show-badge badge-value="3">
    <span slot="active-icon"><m3-icon name="inbox" filled></m3-icon></span>
    <span slot="inactive-icon"><m3-icon name="inbox"></m3-icon></span>
  </m3-navigation-tab>
  <m3-navigation-tab label="Chat" show-badge>
    <span slot="active-icon"><m3-icon name="chat_bubble" filled></m3-icon></span>
    <span slot="inactive-icon"><m3-icon name="chat_bubble"></m3-icon></span>
  </m3-navigation-tab>
  <m3-navigation-tab label="Meet">
    <span slot="active-icon"><m3-icon name="videocam" filled></m3-icon></span>
    <span slot="inactive-icon"><m3-icon name="videocam"></m3-icon></span>
  </m3-navigation-tab>
  <m3-navigation-tab label="Profile" show-badge badge-value="999+">
    <span slot="active-icon"><m3-icon name="person" filled></m3-icon></span>
    <span slot="inactive-icon"><m3-icon name="person"></m3-icon></span>
  </m3-navigation-tab>
</m3-navigation-bar>`,
      },
    ],
    usage: `<m3-navigation-bar>
  <m3-navigation-tab active label="Home"></m3-navigation-tab>
  <m3-navigation-tab label="Saved"></m3-navigation-tab>
</m3-navigation-bar>`,
    api: [
      ["horizontal", "boolean", "Fixed-width items with icon and label in a row, centered in the bar."],
      ["adaptive", "boolean", "Uses horizontal items in medium windows (600–839dp)."],
      ["hide-inactive-labels", "boolean", "Shows the label on the active destination only."],
      ["active", "boolean", "Marks the current destination."],
      ["label", "string", "Destination label."],
      ["show-badge", "boolean", "Shows a small badge on the icon."],
      ["badge-value", "string", "Turns the badge into a large badge with this text."],
    ],
  },
  "navigation-drawer": {
    family: "Navigation drawer",
    category: "Navigation",
    summary:
      "Navigation drawers switch between views on larger screens. Use a modal drawer when the destination list should overlay content.",
    spec: spec("navigation-drawer"),
    elements: ["md-navigation-drawer", "md-navigation-drawer-modal"],
    examples: [
      {
        title: "Standard drawer",
        html: `<div class="drawer-host">
  <md-navigation-drawer opened aria-label="Mail">
    <m3-list>
      <m3-list-item type="button" selected>
        <span slot="start"><m3-icon name="home"></m3-icon></span>
        Home
      </m3-list-item>
      <m3-list-item type="button">
        <span slot="start"><m3-icon name="favorite"></m3-icon></span>
        Saved
      </m3-list-item>
    </m3-list>
  </md-navigation-drawer>
</div>`,
      },
    ],
    usage: `<md-navigation-drawer opened aria-label="Mail">
  <md-list>
    <md-list-item type="button">Inbox</md-list-item>
  </md-list>
</md-navigation-drawer>`,
    api: [["opened", "boolean", "Whether the drawer is visible."]],
  },
  "navigation-rail": {
    family: "Navigation rail",
    category: "Navigation",
    summary:
      "Navigation rails switch between views on medium screens. The rail can expand, collapse, or open as a modal.",
    spec: spec("navigation-rail"),
    elements: ["m3-navigation-rail", "m3-navigation-item"],
    examples: [
      {
        title: "Collapsed rail",
        html: `<m3-navigation-rail>
  <m3-navigation-item active href="/components/navigation-rail">
    <span slot="icon"><m3-icon name="home"></m3-icon></span>
    Home
  </m3-navigation-item>
  <m3-navigation-item href="/components">
    <span slot="icon"><m3-icon name="search"></m3-icon></span>
    Search
  </m3-navigation-item>
</m3-navigation-rail>`,
      },
      {
        title: "Modal expanded rail",
        html: `<m3-button id="rail-trigger" variant="tonal">Open rail</m3-button>
<m3-navigation-rail id="modal-rail" modal expanded>
  <m3-navigation-item active>
    <span slot="icon"><m3-icon name="home"></m3-icon></span>
    Home
  </m3-navigation-item>
  <m3-navigation-item>
    <span slot="icon"><m3-icon name="favorite"></m3-icon></span>
    Saved
  </m3-navigation-item>
</m3-navigation-rail>`,
      },
    ],
    usage: `<m3-navigation-rail expanded>
  <m3-navigation-item active href="/">
    <span slot="icon"><m3-icon name="home"></m3-icon></span>
    Home
  </m3-navigation-item>
</m3-navigation-rail>`,
    api: [
      ["expanded", "boolean", "Shows labels beside icons."],
      ["modal", "boolean", "Presents the rail in a dialog."],
      ["open", "boolean", "Whether a modal rail is visible."],
      ["adaptive", "boolean", "Adapts with window size."],
    ],
    methods: [
      ["show()", "Opens a modal rail."],
      ["close()", "Closes a modal rail."],
    ],
  },
  tabs: {
    family: "Tabs",
    category: "Navigation",
    summary: "Tabs organize content across related screens or views.",
    spec: spec("tabs"),
    elements: ["m3-tab-panels", "md-tabs", "md-primary-tab", "md-secondary-tab"],
    examples: [
      {
        title: "Primary and secondary",
        html: `<div style="display:grid;gap:16px;width:100%">
  <md-tabs>
    <md-primary-tab>Overview</md-primary-tab>
    <md-primary-tab>Details</md-primary-tab>
  </md-tabs>
  <md-tabs>
    <md-secondary-tab>Photos</md-secondary-tab>
    <md-secondary-tab>Videos</md-secondary-tab>
  </md-tabs>
</div>`,
      },
    ],
    usage: `<m3-tab-panels>
  <md-tabs aria-label="Project">
    <md-primary-tab active>Overview</md-primary-tab>
    <md-primary-tab>Details</md-primary-tab>
  </md-tabs>
  <section>Project summary</section>
  <section>Project details</section>
</m3-tab-panels>`,
    api: [
      ["active", "boolean", "Marks the current tab."],
      ["inline-icon", "boolean", "Places the icon beside the label."],
    ],
  },
  toolbars: {
    family: "Toolbars",
    category: "Navigation",
    summary:
      "Toolbars hold frequently used actions for the current page. This library includes floating, docked, vertical, and bottom app bar layouts.",
    spec: spec("toolbars"),
    elements: ["m3-toolbar", "m3-bottom-app-bar"],
    examples: [
      {
        title: "Floating and docked",
        html: `<div style="display:grid;gap:16px">
  <m3-toolbar floating vibrant>
    <md-icon-button aria-label="Edit"><m3-icon name="edit"></m3-icon></md-icon-button>
    <md-icon-button aria-label="Favorite"><m3-icon name="favorite"></m3-icon></md-icon-button>
    <md-icon-button aria-label="More"><m3-icon name="more_vert"></m3-icon></md-icon-button>
  </m3-toolbar>
  <m3-toolbar docked>
    <md-icon-button aria-label="Share"><m3-icon name="share"></m3-icon></md-icon-button>
    <md-icon-button aria-label="Download"><m3-icon name="download"></m3-icon></md-icon-button>
  </m3-toolbar>
</div>`,
      },
      {
        title: "Bottom app bar",
        html: `<m3-bottom-app-bar>
  <md-icon-button aria-label="Home"><m3-icon name="home"></m3-icon></md-icon-button>
  <md-icon-button aria-label="Search"><m3-icon name="search"></m3-icon></md-icon-button>
  <md-fab slot="fab" label="Create"><span slot="icon"><m3-icon name="add"></m3-icon></span></md-fab>
</m3-bottom-app-bar>`,
      },
    ],
    usage: `<m3-toolbar floating>
  <md-icon-button aria-label="Edit"></md-icon-button>
</m3-toolbar>`,
    api: [
      ["floating", "boolean", "Elevated floating toolbar."],
      ["docked", "boolean", "Full-width docked toolbar."],
      ["vertical", "boolean", "Stacks actions vertically."],
      ["vibrant", "boolean", "Uses the vibrant color style."],
    ],
    slots: [
      ["default", "Toolbar actions."],
      ["fab", "Optional FAB on a bottom app bar or toolbar."],
    ],
  },
};

// Render the reference variants inline as well as the compatibility examples so
// developers can compare size, shape and interaction without opening a dialog.
const example = (title, html) => ({ title, html });
const destinations = () => `
  <m3e-navigation-item value="home" icon="home">Home</m3e-navigation-item>
  <m3e-navigation-item value="saved" icon="favorite">Saved</m3e-navigation-item>
  <m3e-navigation-item value="profile" icon="person">Profile</m3e-navigation-item>`;
const extraExamples = {
  "button-groups": [
    example(
      "Connected sizes and states",
      `<div class="stack compact-stack">
  <m3e-button-group size="xs" variant="connected" selection-mode="single" label="XS"><m3e-button-group-item value="day" selected>Day</m3e-button-group-item><m3e-button-group-item value="week">Week</m3e-button-group-item></m3e-button-group>
  <m3e-button-group size="m" variant="standard" selection-mode="multiple" label="Medium"><m3e-button-group-item value="grid" icon="grid_view" selected>Grid view</m3e-button-group-item><m3e-button-group-item value="list" icon="view_list">List view</m3e-button-group-item></m3e-button-group>
</div>`,
    ),
  ],
  checkbox: [
    example(
      "Expressive checkbox states",
      `<div class="row">
  <m3e-checkbox checked>Selected</m3e-checkbox><m3e-checkbox indeterminate>Mixed</m3e-checkbox>
  <m3e-checkbox invalid>Error</m3e-checkbox><m3e-checkbox disabled checked>Disabled selected</m3e-checkbox>
</div>`,
    ),
  ],
  chips: [
    example(
      "Filter selections and people",
      `<div class="row">
  <m3-filter-chip label="Work" selected><m3-icon slot="icon" name="check"></m3-icon></m3-filter-chip>
  <m3-filter-chip label="Travel" elevated></m3-filter-chip>
  <m3-input-chip label="Alex" person><m3-icon slot="icon" name="person" filled></m3-icon></m3-input-chip>
  <m3-input-chip label="Unavailable" disabled></m3-input-chip>
</div>`,
    ),
  ],
  "date-pickers": [
    example(
      "Calendar and input modes",
      `<m3e-date-picker value="2026-12-23"></m3e-date-picker>`,
    ),
    example(
      "Date range calendar",
      `<m3e-date-range-picker start="2026-12-23" end="2026-12-28"></m3e-date-range-picker>`,
    ),
    example(
      "Docked picker",
      `<m3e-docked-date-picker value="2026-12-23" label="Departure date"></m3e-docked-date-picker>`,
    ),
  ],
  "time-pickers": [
    example(
      "Expressive dial",
      `<m3e-time-picker vibrant hour="10" minute="30" hour-cycle="12" layout="vertical"></m3e-time-picker>`,
    ),
    example(
      "Text input",
      `<m3e-time-input vibrant hour="18" minute="5" hour-cycle="24"></m3e-time-input>`,
    ),
    example(
      "Scroll picker",
      `<m3e-time-scroll vibrant hour="10" minute="30" hour-cycle="12" uncontained></m3e-time-scroll>`,
    ),
  ],
  "scroll-fields": [
    example(
      "Large and finite scroll fields",
      `<div class="row"><m3-scroll-field size="large" label="Distance" min="1" max="100" value="25"></m3-scroll-field><m3-scroll-field size="medium" min="1" max="12" value="6" label="Month"></m3-scroll-field></div>`,
    ),
  ],
  sliders: [
    example(
      "Five sizes",
      `<div class="stack compact-stack slider-samples">${["xs", "s", "m", "l", "xl"].map((size) => `<label><span>${size.toUpperCase()}</span><m3-slider size="${size}" value="45" aria-label="${size} slider"></m3-slider></label>`).join("")}</div>`,
    ),
    example(
      "Discrete and disabled",
      `<div class="stack compact-stack slider-samples"><m3-slider min="0" max="100" step="20" ticks value="40" aria-label="Steps"></m3-slider><m3-slider disabled value="30" aria-label="Disabled volume"></m3-slider></div>`,
    ),
  ],
  "text-fields": [
    example(
      "Populated, error, and disabled",
      `<div class="row"><m3-filled-text-field label="Name" value="Alex"></m3-filled-text-field><m3-outlined-text-field label="Email" error error-text="Enter a valid email" value="alex"></m3-outlined-text-field><m3-filled-text-field label="Unavailable" disabled></m3-filled-text-field></div>`,
    ),
  ],
  search: [
    example(
      "Docked with suggestions",
      `<m3e-search variant="docked" placeholder="Search places" label="Search places"><m3e-search-result value="Coast" icon="history">Coast</m3e-search-result><m3e-search-result value="Garden" icon="park">Garden</m3e-search-result></m3e-search>`,
    ),
    example(
      "Full-screen search",
      `<m3e-search variant="full-screen" placeholder="Find a destination" label="Find a destination"><m3e-search-result value="Lake" icon="landscape">Lake</m3e-search-result><m3e-search-result value="City" icon="location_city">City</m3e-search-result></m3e-search>`,
    ),
  ],
  "bottom-sheets": [
    example(
      "Standard sheet and peek state",
      `<div class="demo-device"><div class="demo-device-content"><m3-icon name="map" size="48"></m3-icon><p>Browse nearby places</p></div><m3e-bottom-sheet value="partially-expanded" peek-height="96" skip-hidden-state label="Nearby"><p>Explore nearby locations.</p><m3-button>View places</m3-button></m3e-bottom-sheet></div>`,
    ),
    example(
      "Modal reference sheet",
      `<m3-button data-demo-target="reference-sheet" data-demo-action="show">Show modal sheet</m3-button><m3e-bottom-sheet id="reference-sheet" variant="modal" label="Share"><p>Choose how you want to share.</p><m3-button data-demo-target="reference-sheet" data-demo-action="hide">Done</m3-button></m3e-bottom-sheet>`,
    ),
  ],
  "progress-indicators": [
    example(
      "Flat and thick linear",
      `<div class="stack compact-stack slider-samples"><m3-linear-progress value=".35" label="Progress"></m3-linear-progress><m3-linear-progress value=".7" thickness="thick" label="Thick progress"></m3-linear-progress><m3-linear-progress indeterminate label="Loading"></m3-linear-progress></div>`,
    ),
    example(
      "Circular variants",
      `<div class="row"><m3-circular-progress value=".35"></m3-circular-progress><m3-circular-progress value=".7" thickness="thick"></m3-circular-progress><m3-circular-progress value=".7" thickness="thick" wavy></m3-circular-progress></div>`,
    ),
  ],
  "app-bars": [
    example(
      "Medium and large flexible",
      `<div class="stack compact-stack full-preview"><m3-top-app-bar variant="medium-flexible"><m3-icon-button slot="navigationIcon" label="Back"><m3-icon name="arrow_back"></m3-icon></m3-icon-button><span slot="title">Explore</span><m3-icon-button slot="actionItems" label="Search"><m3-icon name="search"></m3-icon></m3-icon-button></m3-top-app-bar><m3-top-app-bar variant="large-flexible"><m3-icon-button slot="navigationIcon" label="Back"><m3-icon name="arrow_back"></m3-icon></m3-icon-button><span slot="title">Collections</span><m3-icon-button slot="actionItems" label="Search"><m3-icon name="search"></m3-icon></m3-icon-button></m3-top-app-bar><m3-top-app-bar variant="large-flexible"><span slot="title">Saved</span><span slot="subtitle">12 places</span><m3-icon-button slot="actionItems" label="Search"><m3-icon name="search"></m3-icon></m3-icon-button></m3-top-app-bar></div>`,
    ),
  ],
  "navigation-bar": [
    example(
      "Fixed device widths (412 and 741)",
      `<div style="width:100%;display:flex;flex-direction:column;align-items:center;gap:16px">${[
        ["412", ""],
        ["741", " horizontal"],
      ]
        .map(
          ([width, horizontal]) =>
            `<figure style="margin:0;max-width:100%;overflow-x:auto;display:grid;gap:4px"><m3-navigation-bar${horizontal} aria-label="${width}px navigation" style="width:${width}px">${[
              ["Home", "home", true],
              ["Saved", "favorite"],
              ["Search", "search"],
              ["Profile", "person"],
            ]
              .map(
                ([label, icon, active]) =>
                  `<m3-navigation-tab ${active ? "active " : ""}label="${label}"><span slot="active-icon"><m3-icon name="${icon}" filled></m3-icon></span><span slot="inactive-icon"><m3-icon name="${icon}"></m3-icon></span></m3-navigation-tab>`,
              )
              .join("")}</m3-navigation-bar><figcaption><small>${width}px${horizontal ? " · horizontal items" : " · vertical items"}</small></figcaption></figure>`,
        )
        .join("")}</div>`,
    ),
    example(
      "Short navigation bar — horizontal",
      `<m3e-short-navigation-bar layout="horizontal" selected="home" label="Horizontal navigation">${destinations()}</m3e-short-navigation-bar>`,
    ),
    example(
      "Short navigation bar — vertical",
      `<m3e-short-navigation-bar selected="saved" label="Vertical navigation">${destinations()}</m3e-short-navigation-bar>`,
    ),
  ],
  "navigation-drawer": [
    example(
      "Modal navigation drawer",
      `<m3-button data-demo-target="demo-drawer" data-demo-action="show">Open drawer</m3-button><m3e-navigation-drawer variant="modal" id="demo-drawer" label="Navigation" selected="home">${destinations()}</m3e-navigation-drawer>`,
    ),
  ],
  "navigation-rail": [
    example(
      "Expandable rail",
      `<div class="demo-rail"><m3e-wide-navigation-rail id="expandable-rail" selected="home" label="Expandable navigation"><m3-icon-button label="Toggle rail" data-demo-target="expandable-rail" data-demo-action="toggle"><m3-icon name="menu"></m3-icon></m3-icon-button>${destinations()}</m3e-wide-navigation-rail><div class="demo-device-content"><div class="sample-photo photo-lake"></div><p>Discover places</p></div></div>`,
    ),
  ],
  tabs: [
    example(
      "Scrollable tabs with icons",
      `<m3e-tabs scrollable icon-position="leading" selected="photos" label="Media"><m3e-tab value="photos" icon="photo">Photos</m3e-tab><m3e-tab value="videos" icon="videocam">Videos</m3e-tab><m3e-tab value="albums" icon="photo_album">Albums</m3e-tab><m3e-tab value="favorites" icon="favorite">Favorites</m3e-tab><m3e-tab-panel value="photos">Recent photos</m3e-tab-panel><m3e-tab-panel value="videos">Recent videos</m3e-tab-panel><m3e-tab-panel value="albums">Albums</m3e-tab-panel><m3e-tab-panel value="favorites">Favorites</m3e-tab-panel></m3e-tabs>`,
    ),
  ],
  toolbars: [
    example(
      "Vertical and collapsible toolbars",
      `<div class="row"><m3e-floating-toolbar expanded orientation="vertical" color-style="vibrant" label="Vertical actions"><m3-icon-button label="Copy"><m3-icon name="content_copy"></m3-icon></m3-icon-button><m3-icon-button label="Paste"><m3-icon name="content_paste"></m3-icon></m3-icon-button></m3e-floating-toolbar><m3e-floating-toolbar id="collapsible-toolbar" expanded label="Formatting"><m3-icon-button slot="leading" label="Bold"><m3-icon name="format_bold"></m3-icon></m3-icon-button><m3-icon-button label="Italic"><m3-icon name="format_italic"></m3-icon></m3-icon-button><m3-fab slot="fab" label="Toggle toolbar" data-demo-target="collapsible-toolbar" data-demo-action="expanded"><m3-icon name="edit"></m3-icon></m3-fab></m3e-floating-toolbar></div>`,
    ),
  ],
};
const buttonStateSamples = [
  ["Enabled", "toggle"],
  ["Hovered", 'toggle preview-state="hover"'],
  ["Focused", 'toggle preview-state="focus"'],
  ["Pressed", 'toggle preview-state="pressed"'],
  ["Disabled", "toggle disabled"],
]
  .map(
    ([state, attributes]) =>
      `<div class="state-cell" inert><m3-button ${attributes}>Label</m3-button><small>${state}</small></div>`,
  )
  .join("");
extraExamples.buttons = [
  example(
    "Interaction states",
    `<div class="state-comparison" role="group" aria-label="Filled toggle button states">${buttonStateSamples}<div class="state-cell"><m3-button toggle selected>Label</m3-button><small>Selected (live toggle)</small></div></div>`,
  ),
];
extraExamples["icon-buttons"] = [
  example(
    "Keyboard focus: outer and inset rings",
    `<div class="state-comparison" role="group" aria-label="Icon button focus treatments">${["filled", "tonal", "outlined", "standard"].map((color) => `<div class="state-cell" inert><div class="row"><m3-icon-button variant="${color}" preview-state="focus" label="${color} focused"><m3-icon name="settings"></m3-icon></m3-icon-button><m3-icon-button variant="${color}" preview-state="focus" focus-ring="inset" label="${color} inset focus"><m3-icon name="settings"></m3-icon></m3-icon-button></div><small>${color}: outer · inset</small></div>`).join("")}</div>`,
  ),
  example(
    "Shape and color states",
    `<div class="state-comparison">${["filled", "tonal", "outlined", "standard"].map((color) => `<div class="state-cell"><m3-icon-button toggle variant="${color}" label="${color} option"><m3-icon name="favorite"></m3-icon></m3-icon-button><m3-icon-button toggle selected variant="${color}" label="${color} selected"><m3-icon name="favorite" filled></m3-icon></m3-icon-button><small>${color}</small></div>`).join("")}</div>`,
  ),
];
extraExamples.checkbox = [
  example("Compose-derived checkmark motion", `<div class="row"><label><m3-checkbox checked></m3-checkbox> Selected</label><label><m3-checkbox></m3-checkbox> Unselected</label><label><m3-checkbox indeterminate></m3-checkbox> Mixed</label><label><m3-checkbox checked disabled></m3-checkbox> Disabled</label></div>`),
  example("Error", `<div class="row" role="group" aria-label="Required consent"><label><m3-checkbox error aria-invalid="true"></m3-checkbox> Unselected</label><label><m3-checkbox error checked aria-invalid="true"></m3-checkbox> Selected</label><label><m3-checkbox error indeterminate aria-invalid="true"></m3-checkbox> Mixed</label></div>`),
];
extraExamples["radio-button"] = [
  example("Compose-derived dot motion", `<div class="row"><label><m3-radio name="native-plan" checked></m3-radio> Standard</label><label><m3-radio name="native-plan"></m3-radio> Express</label><label><m3-radio name="native-plan" disabled></m3-radio> Disabled</label></div>`),
  example("Disabled states", `<div class="row" role="radiogroup" aria-label="Unavailable plans"><label><m3-radio name="disabled-plan" checked disabled></m3-radio> Disabled selected</label><label><m3-radio name="disabled-plan" disabled></m3-radio> Disabled unselected</label></div>`),
];
extraExamples.switch = [
  example("Compose-derived thumb motion", `<div class="row"><label><m3-switch selected></m3-switch> On</label><label><m3-switch></m3-switch> Off</label><label><m3-switch icons selected></m3-switch> Icons</label><label><m3-switch disabled></m3-switch> Disabled</label></div>`),
];
extraExamples["floating-action-button"] = [
  example(
    "Container transform",
    `<div style="position:relative;width:min(100%,420px);height:280px;background:var(--md-sys-color-surface-container);border-radius:24px;padding:24px"><strong>Notes</strong><p>Capture your ideas</p><m3-fab id="compose-transform" appear transform-target="compose-surface" label="Compose note" style="position:absolute;inset-inline-end:16px;inset-block-end:16px"><m3-icon name="edit"></m3-icon></m3-fab><section id="compose-surface" hidden style="position:absolute;inset:0;padding:24px;border-radius:24px;background:var(--md-sys-color-surface-container-high);box-sizing:border-box"><div class="row"><m3-icon-button label="Close note" onclick="document.getElementById('compose-transform').restore()"><m3-icon name="close"></m3-icon></m3-icon-button><strong>New note</strong></div><m3-filled-text-field label="Title" style="width:100%;margin-block:12px"></m3-filled-text-field><m3-button onclick="document.getElementById('compose-transform').restore()">Done</m3-button></section></div>`,
  ),
];
extraExamples["extended-fab"] = [
  example(
    "Collapse on scroll",
    `<div class="demo-scroll-box" id="fab-scroll-demo"><div class="demo-scroll-content"><m3-filled-card class="example-card"><div class="sample-photo photo-coast"></div><strong>Coastal holidays</strong></m3-filled-card><m3-filled-card class="example-card"><div class="sample-photo photo-lake"></div><strong>Mountain retreats</strong></m3-filled-card></div><div class="demo-sticky"><m3-extended-fab scroll-collapse scroll-target="fab-scroll-demo"><m3-icon name="edit" slot="icon"></m3-icon>Compose</m3-extended-fab></div></div>`,
  ),
  example(
    "Collapsed and expanded",
    `<div class="row"><m3-extended-fab collapsed label="Compose"><m3-icon name="edit" slot="icon"></m3-icon>Compose</m3-extended-fab><m3-extended-fab><m3-icon slot="icon" name="edit"></m3-icon>Compose</m3-extended-fab></div>`,
  ),
];
extraExamples["carousel"] = [
  example(
    "Uncontained multi-aspect and show all",
    `<m3-carousel variant="uncontained-multi-aspect" show-all item-width="144" item-spacing="8" aria-label="Different image ratios"><div class="sample-photo photo-coast" aspect-ratio="16/9"></div><div class="sample-photo photo-garden" aspect-ratio="1/1"></div><div class="sample-photo photo-lake" aspect-ratio="4/3"></div><div class="sample-photo photo-city" aspect-ratio="3/4"></div></m3-carousel>`,
  ),
];
extraExamples["bottom-sheets"] = [
  ...(extraExamples["bottom-sheets"] || []),
  example("Controlled predictive-back preview", `<div class="row"><m3-button onclick="document.getElementById('predictive-sheet').show()">Show sheet</m3-button><m3-bottom-sheet id="predictive-sheet" expanded><h3>Preview predictive back</h3><p>Adjust the gesture progress to see the native sheet scaling.</p><m3-slider value="0" oninput="document.getElementById('predictive-sheet').predictiveBackProgress=Number(this.value)/100"></m3-slider><m3-button onclick="document.getElementById('predictive-sheet').predictiveBackProgress=0;document.getElementById('predictive-sheet').close()">Close</m3-button></m3-bottom-sheet></div>`),
];
extraExamples["side-sheets"] = [
  example(
    "Detached sheet with back and divider",
    `<m3-button data-demo-target="detached-sheet" data-demo-action="show">Open detached sheet</m3-button><m3-side-sheet modal detached back-button divider id="detached-sheet" label="Filters"><p>Choose your preferences</p><m3-button slot="actions" data-demo-target="detached-sheet" data-demo-action="close">Apply</m3-button></m3-side-sheet>`,
  ),
];
extraExamples["segmented-buttons"] = [
  example(
    "Expressive connected replacement",
    `<m3e-button-group variant="connected" selection-mode="single" label="View"><m3e-button-group-item value="day" selected>Day</m3e-button-group-item><m3e-button-group-item value="week">Week</m3e-button-group-item><m3e-button-group-item value="month">Month</m3e-button-group-item></m3e-button-group>`,
  ),
];
extraExamples["fab-menu"] = [
  example(
    "Compose-derived spring choreography",
    `<div style="display:flex;align-items:flex-end;justify-content:flex-end;min-height:280px;width:min(100%,360px)"><m3e-fab-menu label="Share" icon="share"><m3e-fab-menu-item icon="mail" value="mail">Email</m3e-fab-menu-item><m3e-fab-menu-item icon="link" value="link">Copy link</m3e-fab-menu-item><m3e-fab-menu-item icon="download" value="download">Download</m3e-fab-menu-item></m3e-fab-menu></div>`,
  ),
];
extraExamples["snackbar"] = [
  example(
    "Multiline message and queued notifications",
    `<div class="row"><m3-button data-demo-target="long-snack" data-demo-action="show">Show long message</m3-button><m3-snackbar id="long-snack" multiline action-on-new-line dismissible action="Undo" label-text="Your selection has been archived and can be restored from your activity history."></m3-snackbar><m3-button onclick="document.getElementById('queue-snack').showSnackbar({message:'Changes saved',actionLabel:'Undo'})">Queue message</m3-button><m3e-snackbar-host id="queue-snack"></m3e-snackbar-host></div>`,
  ),
];
extraExamples["button-groups"].push(
  example(
    "Overflow menu",
    `<div style="width:min(100%,320px)"><m3e-button-group overflow selection-mode="multiple" label="Formatting"><m3e-button-group-item value="bold" icon="format_bold">Bold</m3e-button-group-item><m3e-button-group-item value="italic" icon="format_italic">Italic</m3e-button-group-item><m3e-button-group-item value="underline" icon="format_underlined">Underline</m3e-button-group-item><m3e-button-group-item value="align" icon="format_align_left">Align</m3e-button-group-item></m3e-button-group></div>`,
  ),
);
extraExamples["app-bars"].push(
  example(
    "Flexible bar collapses in a scroll container",
    `<div class="demo-scroll-box" id="appbar-scroll"><m3-top-app-bar variant="large-flexible" sticky scroll-behavior="exit-until-collapsed" scroll-target="appbar-scroll"><span slot="title">Explore places</span><span slot="subtitle">Curated collections</span></m3-top-app-bar><div class="demo-scroll-content"><m3-filled-card class="example-card"><div class="sample-photo photo-city"></div>Lisbon</m3-filled-card><m3-filled-card class="example-card"><div class="sample-photo photo-lake"></div>Lake</m3-filled-card></div></div>`,
  ),
);
extraExamples.lists = [
  example(
    "Expandable and swipe-to-reveal items",
    `<m3-list segmented>
  <m3-list-item type="button" expandable><m3-icon slot="start" name="folder"></m3-icon>Travel plans<div slot="expanded-content" style="padding:16px"><m3-list-item type="button">Departure details</m3-list-item><m3-list-item type="button">Accommodation</m3-list-item></div></m3-list-item>
  <m3-list-item type="button" swipeable><m3-icon slot="start" name="mail"></m3-icon>New message<m3-button slot="reveal-actions" variant="tonal">Archive</m3-button></m3-list-item>
</m3-list>`,
  ),
];
extraExamples.toolbars.push(
  example(
    "Compact toolbar with overflow",
    `<m3-toolbar docked overflow style="width:min(100%,300px)"><m3-icon-button label="Edit"><m3-icon name="edit"></m3-icon></m3-icon-button><m3-icon-button label="Share"><m3-icon name="share"></m3-icon></m3-icon-button><m3-icon-button label="Favorite"><m3-icon name="favorite"></m3-icon></m3-icon-button><m3-icon-button label="Archive"><m3-icon name="archive"></m3-icon></m3-icon-button><m3-icon-button label="Delete"><m3-icon name="delete"></m3-icon></m3-icon-button></m3-toolbar>`,
  ),
);
for (const [slug, entries] of Object.entries(extraExamples))
  pages[slug].examples.push(...entries);
for (const category of categories)
  for (const slug of category.slugs) pages[slug].category = category.title;

export const extras = [
  {
    slug: "icons",
    family: "Icons",
    summary:
      "Material Symbols Rounded icons with fill, weight, grade, and optical size.",
    elements: ["m3-icon"],
  },
  {
    slug: "banner",
    family: "Banner",
    summary: "A first-release banner pattern for inline status and actions.",
    elements: ["m3-banner"],
  },
  {
    slug: "autocomplete",
    family: "Autocomplete",
    summary: "A first-release suggestion field built on the shared input core.",
    elements: ["m3-autocomplete"],
  },
  {
    slug: "data-table",
    family: "Data table",
    summary: "A simple table container for structured rows and columns.",
    elements: ["m3-data-table"],
  },
  {
    slug: "avatar",
    family: "Avatar",
    summary: "Generic 40dp avatar, monogram, and check styles from the kit.",
    elements: ["m3-avatar"],
  },
  {
    slug: "keyboard",
    family: "Keyboard",
    summary: "On-screen keyboards for alphanumeric, keypad, numeric, and base layouts.",
    elements: ["m3-keyboard"],
  },
];

export const extraPages = {
  icons: {
    family: "Icons",
    category: "Foundations",
    summary:
      "Material Symbols Rounded icons ship with the theme. Use icon names, with optional fill, weight, grade, and optical size.",
    spec: "https://fonts.google.com/icons",
    elements: ["m3-icon"],
    examples: [
      {
        title: "Fill and size",
        html: `<div class="row">
  <m3-icon name="favorite"></m3-icon>
  <m3-icon name="favorite" filled></m3-icon>
  <m3-icon name="settings" size="32"></m3-icon>
  <m3-icon name="home" weight="700"></m3-icon>
</div>`,
      },
      {
        title: "Weight, grade, and optical size",
        html: `<div class="row">
  <m3-icon name="star" weight="200"></m3-icon>
  <m3-icon name="star" weight="400"></m3-icon>
  <m3-icon name="star" weight="700"></m3-icon>
  <m3-icon name="star" grade="-25"></m3-icon>
  <m3-icon name="star" grade="200"></m3-icon>
  <m3-icon name="star" size="20"></m3-icon>
  <m3-icon name="star" size="48"></m3-icon>
</div>`,
      },
      {
        title: "Meaningful and directional icons",
        html: `<div class="row">
  <m3-icon name="warning" label="Warning"></m3-icon>
  <span dir="ltr"><m3-icon name="arrow_forward" flip-rtl></m3-icon></span>
  <span dir="rtl"><m3-icon name="arrow_forward" flip-rtl></m3-icon></span>
</div>`,
      },
    ],
    usage: `<m3-icon name="favorite" filled size="24"></m3-icon>`,
    api: [
      ["name", "string", "Material Symbols ligature name."],
      ["filled", "boolean", "Uses the filled axis."],
      ["size", "number", "Icon size in pixels. Optical size follows it (20–48) unless set."],
      ["weight", "number", "Variable font weight."],
      ["grade", "number", "Variable font grade."],
      ["optical-size", "number", "Overrides the optical size axis."],
      ["label", "string", "Accessible name for a standalone meaningful icon. Without it the glyph is hidden."],
      ["flip-rtl", "boolean", "Mirrors directional icons in right-to-left layouts."],
    ],
  },
  banner: {
    family: "Banner",
    category: "Additional patterns",
    summary:
      "Banners communicate a persistent inline message. They are not a current Material 3 catalog family.",
    spec: "",
    elements: ["m3-banner"],
    examples: [
      {
        title: "Inline message",
        html: `<m3-banner>Changes are ready to review.<md-text-button slot="actions">Review</md-text-button></m3-banner>`,
      },
    ],
    usage: `<m3-banner>
  Changes are ready to review.
  <md-text-button slot="actions">Review</md-text-button>
</m3-banner>`,
    api: [
      [
        "No public attributes",
        "",
        "Compose the banner with default, icon, and actions slots.",
      ],
    ],
    slots: [
      ["default", "Message."],
      ["icon", "Optional leading icon."],
      ["actions", "Action buttons."],
    ],
  },
  autocomplete: {
    family: "Autocomplete",
    category: "Additional patterns",
    summary:
      "Autocomplete suggests values as someone types. It is a first-release pattern, separate from Material search. Suggestions use the browser's native datalist popup, so its styling and keyboard behavior vary by browser; use m3-search-view for a Material-styled results list.",
    spec: "",
    elements: ["m3-autocomplete"],
    examples: [
      {
        title: "City suggestions",
        html: `<m3-autocomplete id="autocomplete" label="City" placeholder="Try London"></m3-autocomplete>`,
      },
    ],
    usage: `<m3-autocomplete label="City" placeholder="Try London"></m3-autocomplete>`,
    api: [
      ["label", "string", "Field label."],
      ["options", "string[]", "Suggestion list."],
      ["value", "string", "Current value."],
    ],
  },
  "data-table": {
    family: "Data table",
    category: "Additional patterns",
    summary:
      "Data tables present structured rows. Material 3 does not currently publish a data table component.",
    spec: "",
    elements: ["m3-data-table"],
    examples: [
      {
        title: "Simple table",
        html: `<m3-data-table>
  <table>
    <thead><tr><th>Component</th><th>Type</th></tr></thead>
    <tbody>
      <tr><td>Card</td><td>Container</td></tr>
      <tr><td>Button</td><td>Action</td></tr>
    </tbody>
  </table>
</m3-data-table>`,
      },
    ],
    usage: `<m3-data-table>
  <table>...</table>
</m3-data-table>`,
    api: [
      ["No public attributes", "", "Slot a native table into the container."],
    ],
  },
  avatar: {
    family: "Avatar",
    category: "Additional patterns",
    summary:
      "Avatars identify a person or account. The kit publishes 40dp avatar, monogram, and check styles.",
    spec: "",
    elements: ["m3-avatar"],
    examples: [
      {
        title: "Avatar styles",
        html: `<div class="row">
  <m3-avatar variant="avatar" label="Alex" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Crect width='40' height='40' fill='%23a8c7fa'/%3E%3Ccircle cx='20' cy='16' r='7' fill='%23041e49'/%3E%3Cpath d='M6 40c2-9 8-13 14-13s12 4 14 13z' fill='%23041e49'/%3E%3C/svg%3E"></m3-avatar>
  <m3-avatar variant="avatar" label="Sam" monogram="S"></m3-avatar>
  <m3-avatar variant="monogram" label="Alex" monogram="A"></m3-avatar>
  <m3-avatar variant="check" label="Alex, selected" monogram="A"></m3-avatar>
</div>`,
      },
    ],
    usage: `<m3-avatar variant="monogram" label="Alex" monogram="A"></m3-avatar>`,
    api: [
      ["variant", "avatar | monogram | check", "Kit avatar style."],
      ["src", "string", "Image source for the avatar style."],
      ["label", "string", "Accessible name."],
      ["monogram", "string", "Initials shown when no image is set."],
    ],
  },
  keyboard: {
    family: "Keyboard",
    category: "Additional patterns",
    summary:
      "On-screen keyboards cover base, alphanumeric, keypad, and numeric layouts in portrait, landscape, and floating forms.",
    spec: "",
    elements: ["m3-keyboard"],
    examples: [
      {
        title: "Keyboard layouts",
        html: `<div class="stack compact-stack">
  <m3-keyboard type="alphanumeric"></m3-keyboard>
  <m3-keyboard type="keypad" floating></m3-keyboard>
</div>`,
      },
      {
        title: "Landscape and numeric",
        html: `<div class="stack compact-stack">
  <m3-keyboard type="alphanumeric" orientation="landscape"></m3-keyboard>
  <m3-keyboard type="numeric"></m3-keyboard>
</div>`,
      },
    ],
    usage: `<m3-keyboard type="alphanumeric" orientation="portrait"></m3-keyboard>`,
    api: [
      ["type", "base | alphanumeric | keypad | numeric", "Key layout."],
      ["orientation", "portrait | landscape", "Keyboard width."],
      ["floating", "boolean", "Elevated floating keyboard."],
      ["shift", "off | on | locked", "Shift state. Double-press Shift to lock."],
    ],
    events: [["input", "Fired with detail.key when a key is pressed."]],
  },
};

export function pageBySlug(slug) {
  return pages[slug] || extraPages[slug] || null;
}

export function allLibraryPages() {
  return [
    ...categories.flatMap((category) =>
      category.slugs.map((slug) => ({ slug, ...pages[slug] })),
    ),
    ...extras.map((item) => ({ ...item, ...extraPages[item.slug] })),
  ];
}
