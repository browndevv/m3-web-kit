// Small, inert compositions of the actual library components. These follow the
// same theme as the surrounding documentation, including dynamic color.
const icon = (name, size = 20) =>
  `<m3-icon name="${name}" size="${size}"></m3-icon>`;
const button = (label, variant = "filled") =>
  `<m3-button size="xs" variant="${variant}">${label}</m3-button>`;
const iconButton = (name, variant = "standard") =>
  `<m3-icon-button size="s" label="${name}" variant="${variant}">${icon(name)}</m3-icon-button>`;
const group = (content, extra = "") =>
  `<div class="thumb-group ${extra}">${content}</div>`;
const screen = (content, extra = "") =>
  `<div class="thumb-screen ${extra}">${content}</div>`;
const image = (name = "coast") =>
  `<div class="sample-photo photo-${name}"></div>`;
const hero = (content) => `<div class="thumbnail-surface">${content}</div>`;
const navItems = [
  ["home", "Home"],
  ["favorite", "Saved"],
  ["person", "Profile"],
]
  .map(
    ([name, label], i) =>
      `<m3e-navigation-item value="${name}" icon="${name}">${label}</m3e-navigation-item>`,
  )
  .join("");

export const previewMarkup = {
  "button-groups": group(
    `
    <m3-button-group size="xs" selection="single" required><m3-button size="xs" toggle selected>Day</m3-button><m3-button size="xs" toggle>Week</m3-button></m3-button-group>
    <m3-button-group connected size="xs" selection="multiple"><m3-icon-button size="xs" toggle selected label="Bold">${icon("format_bold")}</m3-icon-button><m3-icon-button size="xs" toggle label="Italic">${icon("format_italic")}</m3-icon-button><m3-icon-button size="xs" toggle label="Underline">${icon("format_underlined")}</m3-icon-button></m3-button-group>`,
    "thumb-stack",
  ),
  buttons: group(
    `${button("Filled")}${button("Tonal", "tonal")}${button("Outlined", "outlined")}`,
    "thumb-wrap",
  ),
  "extended-fab": group(
    `<m3-extended-fab size="s">${icon("edit", 24).replace("<m3-icon", '<m3-icon slot="icon"')}Compose</m3-extended-fab>`,
  ),
  "fab-menu": screen(
    `<div class="thumb-fab-menu"><span>${icon("mail", 24)}Email</span><span>${icon("link", 24)}Copy link</span><span class="thumb-fab-menu-close">${icon("close", 20)}</span></div>`,
    "thumb-fab-screen",
  ),
  "floating-action-button": group(
    `<m3-fab size="s">${icon("add", 24)}</m3-fab><m3-fab size="m" variant="tertiary-container">${icon("edit", 28)}</m3-fab>`,
  ),
  "icon-buttons": group(
    `${iconButton("favorite", "filled")}${iconButton("bookmark", "tonal")}${iconButton("share", "outlined")}`,
  ),
  "segmented-buttons": group(
    '<md-outlined-segmented-button-set><md-outlined-segmented-button label="Day" selected></md-outlined-segmented-button><md-outlined-segmented-button label="Week"></md-outlined-segmented-button></md-outlined-segmented-button-set>',
  ),
  "split-button": group(
    '<m3-split-button size="s">Create<md-menu-item slot="menu">New file</md-menu-item></m3-split-button>',
  ),
  checkbox: group(
    "<m3-checkbox></m3-checkbox><m3-checkbox checked></m3-checkbox><m3-checkbox indeterminate></m3-checkbox>",
  ),
  chips: group(
    '<m3-filter-chip label="Music" selected></m3-filter-chip><m3-filter-chip label="Travel"></m3-filter-chip><m3-input-chip label="Nature"></m3-input-chip>',
    "thumb-wrap",
  ),
  "radio-button": group(
    '<m3-radio name="preview-radio"></m3-radio><m3-radio name="preview-radio" checked></m3-radio><m3-radio disabled></m3-radio>',
  ),
  sliders: group(
    '<div class="thumb-slider"><m3-slider value="60" aria-label="Value"></m3-slider><m3-slider range value-start="25" value-end="70" start-label="Start" end-label="End"></m3-slider></div>',
  ),
  switch: group(
    "<m3-switch></m3-switch><m3-switch selected icons></m3-switch>",
  ),
  "date-pickers": group(
    '<div class="thumb-scale thumb-date"><m3e-date-picker value="2026-12-23"></m3e-date-picker></div>',
  ),
  "scroll-fields": group(
    '<m3-scroll-field value="12" min="1" max="24" loop size="small" label="Hours"></m3-scroll-field>',
    "thumb-wheel",
  ),
  search: group(
    '<div class="thumb-search"><m3-search placeholder="Search"></m3-search></div>',
  ),
  "text-fields": group(
    '<m3-filled-text-field label="Name" value="Alex"></m3-filled-text-field><m3-outlined-text-field label="Email"></m3-outlined-text-field>',
    "thumb-stack thumb-fields",
  ),
  "time-pickers": group(
    '<div class="thumb-scale thumb-time"><m3e-time-picker vibrant hour="10" minute="30" hour-cycle="12" layout="vertical"></m3e-time-picker></div>',
  ),
  "bottom-sheets": screen(
    `<div class="thumb-screen-top">${icon("menu")} Details</div><div class="thumb-sheet"><span class="thumb-handle"></span><strong>Save to collection</strong><m3-divider></m3-divider>${icon("bookmark")} ${button("Save")}</div>`,
  ),
  cards: group(
    `<div class="m3e-card thumb-card">${image("coast")}<span>Weekend trip</span></div><div class="m3e-card m3e-card--outlined thumb-card">${image("lake")}<span>Explore</span></div>`,
  ),
  carousel: screen(
    `<div class="thumb-carousel">${image("coast")}${image("lake")}${image("garden")}</div><div class="thumb-dots"><i></i><i></i><i></i></div>`,
  ),
  dialogs: hero(
    `<div class="thumb-dialog">${icon("delete", 22)}<strong>Delete draft?</strong><small>This action is permanent.</small><div>${button("Cancel", "text")}${button("Delete", "text")}</div></div>`,
  ),
  divider: group(
    '<div class="thumb-divider"><span>Today</span><m3-divider></m3-divider><span>Yesterday</span><m3-divider></m3-divider></div>',
  ),
  lists: group(
    '<m3e-list label="Places" selection-mode="single"><div class="m3e-list-item" data-value="one" aria-selected="true"><span class="m3e-list-item__content"><span class="m3e-list-item__headline">Favorites</span></span></div><div class="m3e-list-item" data-value="two"><span class="m3e-list-item__content"><span class="m3e-list-item__headline">Recently added</span></span></div></m3e-list>',
    "thumb-list",
  ),
  menus: group(
    `<div class="thumb-menu m3e-card">${["edit", "content_copy", "delete"].map((n, i) => `<div>${icon(n, 18)}<span>${["Edit", "Duplicate", "Delete"][i]}</span></div>`).join("")}</div>`,
  ),
  "side-sheets": screen(
    `<div class="thumb-screen-top">${icon("menu")}</div><div class="thumb-side"><strong>Details</strong>${icon("close", 16)}<m3-divider></m3-divider><small>Filters</small>${button("Apply")}</div>`,
  ),
  badges: group(
    `<span class="m3e-badged-box">${icon("notifications", 32)}<span class="m3e-badge"></span></span><span class="m3e-badged-box">${icon("mail", 32)}<span class="m3e-badge m3e-badge--large">8</span></span>`,
  ),
  "loading-indicator": group(
    "<m3-loading-indicator></m3-loading-indicator><m3-loading-indicator contained></m3-loading-indicator>",
  ),
  "progress-indicators": group(
    '<m3-linear-progress value=".64" wavy style="width:150px"></m3-linear-progress><m3-circular-progress value=".68" wavy></m3-circular-progress>',
    "thumb-stack",
  ),
  snackbar: screen(
    '<div class="thumb-screen-top"><m3-icon name="check_circle" size="30"></m3-icon></div><div class="thumb-snackbar"><span>Message sent</span><m3-icon name="close" size="16"></m3-icon></div>',
  ),
  tooltips: group(
    `<div class="thumb-tooltip"><div class="m3e-tooltip thumb-tooltip-bubble" role="tooltip">Add to favorites</div>${iconButton("favorite", "tonal")}</div>`,
  ),
  "app-bars": screen(
    `<div class="thumb-bar">${icon("menu")}<strong>Explore</strong>${icon("search")}</div>${image("garden")}`,
  ),
  "navigation-bar": screen(
    `<div class="thumb-screen-top">${image("lake")}</div><m3e-short-navigation-bar selected="home" label="Preview">${navItems}</m3e-short-navigation-bar>`,
    "thumb-navigation",
  ),
  "navigation-drawer": screen(
    `<div class="thumb-drawer"><strong>Mail</strong><span class="selected">${icon("inbox", 18)} Inbox</span><span>${icon("send", 18)} Sent</span><span>${icon("drafts", 18)} Drafts</span></div><div class="thumb-drawer-body">${image("coast")}</div>`,
  ),
  "navigation-rail": screen(
    `<m3e-wide-navigation-rail selected="home" label="Preview">${navItems}</m3e-wide-navigation-rail><div class="thumb-drawer-body">${image("garden")}</div>`,
    "thumb-rail",
  ),
  tabs: group(
    '<m3e-tabs label="Preview" selected="home"><m3e-tab value="home" icon="home">Home</m3e-tab><m3e-tab value="saved" icon="favorite">Saved</m3e-tab></m3e-tabs>',
    "thumb-tabs",
  ),
  toolbars: group(
    `<m3e-floating-toolbar expanded label="Edit">${iconButton("format_bold")}${iconButton("format_italic", "tonal")}${iconButton("format_underlined")}</m3e-floating-toolbar>`,
  ),
  icons: group(
    `${icon("favorite", 32)}${icon("auto_awesome", 36)}${icon("add_circle", 40)}`,
  ),
  banner: hero(
    `<div class="thumb-dialog">${icon("info", 24)}<strong>Connection restored</strong>${button("Dismiss", "text")}</div>`,
  ),
  autocomplete: group(
    '<div class="thumb-autocomplete"><m3-filled-text-field label="City" value="Lon"></m3-filled-text-field><div><span>London</span><span>Long Beach</span></div></div>',
  ),
  "data-table": group(
    "<m3-data-table><table><thead><tr><th>Item</th><th>Qty</th></tr></thead><tbody><tr><td>Notes</td><td>3</td></tr><tr><td>Events</td><td>2</td></tr></tbody></table></m3-data-table>",
    "thumb-table",
  ),
  avatar: group(
    '<m3-avatar variant="monogram" monogram="A" label="Alex"></m3-avatar><m3-avatar variant="check" monogram="S" label="Sam"></m3-avatar>',
  ),
  keyboard: group(
    '<m3-keyboard type="keypad" style="width:220px"></m3-keyboard>',
  ),
};
