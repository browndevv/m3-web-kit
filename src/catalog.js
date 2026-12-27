import { referenceCatalog } from "./reference-catalog.js";

/** Component families listed in the Material 3 public catalog (including scroll fields). */
export const componentCatalog = Object.freeze(
  [
    {
      family: "Button groups",
      slug: "button-groups",
      elements: ["m3-button-group"],
    },
    {
      family: "Buttons",
      slug: "buttons",
      elements: [
        "m3-button",
        "md-filled-button",
        "md-filled-tonal-button",
        "md-elevated-button",
        "md-outlined-button",
        "md-text-button",
      ],
    },
    {
      family: "Extended FABs",
      slug: "extended-fab",
      elements: ["m3-extended-fab"],
    },
    { family: "FAB menu", slug: "fab-menu", elements: ["m3-fab-menu"] },
    {
      family: "Floating action buttons",
      slug: "floating-action-button",
      elements: ["m3-fab", "md-fab"],
    },
    {
      family: "Icon buttons",
      slug: "icon-buttons",
      elements: [
        "m3-icon-button",
        "md-icon-button",
        "md-filled-icon-button",
        "md-filled-tonal-icon-button",
        "md-outlined-icon-button",
      ],
    },
    {
      family: "Segmented buttons",
      slug: "segmented-buttons",
      elements: [
        "m3-segmented-button-set",
        "md-outlined-segmented-button-set",
        "md-outlined-segmented-button",
      ],
    },
    {
      family: "Split buttons",
      slug: "split-button",
      elements: ["m3-split-button"],
    },
    {
      family: "Date pickers",
      slug: "date-pickers",
      elements: ["m3-date-picker"],
    },
    {
      family: "Time pickers",
      slug: "time-pickers",
      elements: ["m3-time-picker"],
    },
    {
      family: "Loading indicator",
      slug: "loading-indicator",
      elements: ["m3-loading-indicator"],
    },
    {
      family: "Progress indicators",
      slug: "progress-indicators",
      elements: [
        "m3-linear-progress",
        "m3-circular-progress",
        "md-linear-progress",
        "md-circular-progress",
      ],
    },
    {
      family: "Navigation bar",
      slug: "navigation-bar",
      elements: [
        "m3-navigation-bar",
        "m3-navigation-tab",
        "md-navigation-bar",
        "md-navigation-tab",
      ],
    },
    {
      family: "Navigation drawer",
      slug: "navigation-drawer",
      elements: ["md-navigation-drawer", "md-navigation-drawer-modal"],
    },
    {
      family: "Navigation rail",
      slug: "navigation-rail",
      elements: ["m3-navigation-rail", "m3-navigation-item"],
    },
    {
      family: "Bottom sheets",
      slug: "bottom-sheets",
      elements: ["m3-bottom-sheet"],
    },
    { family: "Side sheets", slug: "side-sheets", elements: ["m3-side-sheet"] },
    { family: "App bars", slug: "app-bars", elements: ["m3-top-app-bar"] },
    { family: "Badges", slug: "badges", elements: ["m3-badge", "md-badge"] },
    {
      family: "Cards",
      slug: "cards",
      elements: [
        "m3-filled-card",
        "m3-outlined-card",
        "m3-elevated-card",
        "md-filled-card",
        "md-outlined-card",
        "md-elevated-card",
      ],
    },
    { family: "Carousel", slug: "carousel", elements: ["m3-carousel"] },
    { family: "Checkboxes", slug: "checkbox", elements: ["m3-checkbox", "md-checkbox"] },
    {
      family: "Chips",
      slug: "chips",
      elements: [
        "m3-assist-chip",
        "m3-filter-chip",
        "m3-input-chip",
        "m3-suggestion-chip",
        "m3-chip-group",
        "md-chip-set",
      ],
    },
    {
      family: "Dialogs",
      slug: "dialogs",
      elements: ["m3-dialog", "md-dialog"],
    },
    { family: "Divider", slug: "divider", elements: ["m3-divider", "md-divider"] },
    {
      family: "Lists",
      slug: "lists",
      elements: ["m3-list", "m3-list-item", "md-list", "md-list-item"],
    },
    {
      family: "Menus",
      slug: "menus",
      elements: [
        "m3-menu",
        "m3-menu-item",
        "m3-menu-group",
        "md-menu",
        "md-menu-item",
        "md-sub-menu",
      ],
    },
    { family: "Radio button", slug: "radio-button", elements: ["m3-radio", "md-radio"] },
    {
      family: "Scroll fields",
      slug: "scroll-fields",
      url: "https://m3.material.io/blog/2026-wrapped",
      elements: ["m3-scroll-field"],
    },
    {
      family: "Search",
      slug: "search",
      elements: ["m3-search", "m3-search-view"],
    },
    {
      family: "Sliders",
      slug: "sliders",
      elements: ["m3-slider", "md-slider"],
    },
    { family: "Snackbar", slug: "snackbar", elements: ["m3-snackbar"] },
    { family: "Switches", slug: "switch", elements: ["m3-switch", "md-switch"] },
    {
      family: "Tabs",
      slug: "tabs",
      elements: ["m3-tab-panels", "md-tabs", "md-primary-tab", "md-secondary-tab"],
    },
    {
      family: "Text fields",
      slug: "text-fields",
      elements: [
        "m3-filled-text-field",
        "m3-outlined-text-field",
        "m3-text-field-group",
        "md-filled-text-field",
        "md-outlined-text-field",
      ],
    },
    {
      family: "Toolbars",
      slug: "toolbars",
      elements: ["m3-toolbar", "m3-bottom-app-bar"],
    },
    { family: "Tooltips", slug: "tooltips", elements: ["m3-tooltip"] },
  ].map((component) => ({
    ...component,
    reference: referenceCatalog[component.slug],
  })),
);
