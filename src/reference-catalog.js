/** Compose-derived components or native CSS contracts for every catalog family.
 * Each reference entry inherits the exact published token layer through theme.css. */
const entries = [
  [
    "button-groups",
    ["m3e-button-group", "m3e-button-group-item"],
    ["m3e-button-group"],
  ],
  ["buttons", [], ["m3e-button"]],
  ["extended-fab", [], ["m3e-extended-fab"]],
  ["fab-menu", ["m3e-fab-menu", "m3e-fab-menu-item"], ["m3e-fab-menu"]],
  ["floating-action-button", [], ["m3e-fab"]],
  ["icon-buttons", ["m3e-icon"], ["m3e-icon-button"]],
  [
    "segmented-buttons",
    ["m3e-button-group", "m3e-button-group-item"],
    ["m3e-segmented-button"],
  ],
  ["split-button", ["m3e-split-button"], ["m3e-split-button"]],
  [
    "date-pickers",
    ["m3e-date-picker", "m3e-date-range-picker", "m3e-docked-date-picker"],
    ["m3e-date-picker", "m3e-date-picker-dialog", "m3e-docked-date-picker"],
  ],
  [
    "time-pickers",
    ["m3e-time-picker", "m3e-time-input", "m3e-time-scroll"],
    ["m3e-time-picker", "m3e-time-input", "m3e-time-scroll"],
  ],
  ["loading-indicator", ["m3e-loading-indicator"], ["m3e-loading-indicator"]],
  [
    "progress-indicators",
    ["m3e-linear-progress", "m3e-circular-progress"],
    ["m3e-linear-progress", "m3e-circular-progress"],
  ],
  [
    "navigation-bar",
    ["m3e-short-navigation-bar", "m3e-navigation-item"],
    ["m3e-short-navigation-bar"],
  ],
  [
    "navigation-drawer",
    ["m3e-navigation-drawer", "m3e-navigation-item"],
    ["m3e-navigation-drawer"],
  ],
  [
    "navigation-rail",
    [
      "m3e-wide-navigation-rail",
      "m3e-modal-wide-navigation-rail",
      "m3e-navigation-item",
    ],
    ["m3e-wide-navigation-rail", "m3e-modal-wide-navigation-rail"],
  ],
  ["bottom-sheets", ["m3e-bottom-sheet"], ["m3e-bottom-sheet"]],
  ["side-sheets", ["m3e-side-sheet"], ["m3e-side-sheet"]],
  ["app-bars", [], ["m3e-top-app-bar"]],
  ["badges", [], ["m3e-badge", "m3e-badged-box"]],
  ["cards", [], ["m3e-card"]],
  [
    "carousel",
    ["m3e-carousel", "m3e-carousel-item", "m3-carousel"],
    ["m3e-carousel"],
  ],
  ["checkbox", ["m3e-checkbox"], ["m3e-checkbox"]],
  [
    "chips",
    ["m3-filter-chip", "m3-input-chip", "m3e-chip-set"],
    [
      "m3e-assist-chip",
      "m3e-filter-chip",
      "m3e-input-chip",
      "m3e-suggestion-chip",
    ],
  ],
  ["dialogs", ["m3e-dialog"], ["m3e-dialog"]],
  ["divider", [], ["m3e-divider"]],
  ["lists", ["m3e-list"], ["m3e-list", "m3e-list-item"]],
  ["menus", ["m3e-menu", "m3e-menu-item", "m3e-menu-group"], ["m3e-menu"]],
  ["radio-button", [], ["m3e-radio-button", "m3e-radio-group"]],
  ["scroll-fields", ["m3-scroll-field"], []],
  ["search", ["m3e-search", "m3e-search-result"], ["m3e-search"]],
  ["sliders", ["m3e-slider", "m3-slider"], ["m3e-slider"]],
  ["snackbar", ["m3e-snackbar-host"], ["m3e-snackbar", "m3e-snackbar-host"]],
  ["switch", [], ["m3e-switch"]],
  ["tabs", ["m3e-tabs", "m3e-tab", "m3e-tab-panel"], ["m3e-tabs", "m3e-tab"]],
  [
    "text-fields",
    [
      "m3-filled-text-field",
      "m3-outlined-text-field",
      "m3-text-field-group",
      "m3e-text-field",
    ],
    ["m3e-text-field"],
  ],
  [
    "toolbars",
    ["m3e-floating-toolbar", "m3e-docked-toolbar"],
    ["m3e-floating-toolbar", "m3e-docked-toolbar"],
  ],
  ["tooltips", ["m3e-tooltip"], ["m3e-tooltip"]],
];
export const referenceCatalog = Object.freeze(
  Object.fromEntries(
    entries.map(([slug, elements, classes]) => [
      slug,
      Object.freeze({
        elements: Object.freeze(elements),
        classes: Object.freeze(classes),
      }),
    ]),
  ),
);
