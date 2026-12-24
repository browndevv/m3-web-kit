// Concise adaptation of the Material component guidance for the web examples.
export const componentGuidance = {
  "button-groups": [
    "Use a connected group for related choices and a standard group when adjacent buttons should expand during a press.",
    "Give the group a descriptive name. Keep single and multiple selection modes distinct.",
  ],
  buttons: [
    "Choose the color style by action priority, and keep labels short. Use toggle buttons for a persistent choice.",
    "Keep the interactive target at least 48 by 48 CSS pixels, including extra-small buttons. Expose selected state with aria-pressed.",
  ],
  "extended-fab": [
    "Use an extended FAB when an icon alone cannot convey the main action.",
    "Keep its label visible and meaningful, including when the layout or theme changes.",
  ],
  "fab-menu": [
    "Use the menu for two to six related actions from one primary FAB.",
    "Move focus to the menu on open, support keyboard navigation and Escape, and return focus to the opener.",
  ],
  "floating-action-button": [
    "Reserve the FAB for the primary action of the current screen.",
    "Supply an accessible name for the icon action and keep it reachable by keyboard.",
  ],
  "icon-buttons": [
    "Use a familiar Material symbol for compact actions. Use toggle states for persistent selection.",
    "Provide an accessible label and a 48 by 48 CSS pixel interactive target.",
  ],
  "segmented-buttons": [
    "Group mutually related choices or view modes. Connected button groups are the preferred Expressive alternative.",
    "Use a labelled group and expose which options are selected.",
  ],
  "split-button": [
    "Place the primary action in the leading button and related alternatives in the trailing menu.",
    "The menu and primary action need separate keyboard targets and names. Escape closes the menu.",
  ],
  "date-pickers": [
    "Use docked pickers for larger screens and modal calendars for focused choices. Provide a typed entry option for distant dates.",
    "Support calendar keyboard navigation, communicate invalid dates, and allow cancellation before committing.",
  ],
  "time-pickers": [
    "Offer dial, text input, or scroll modes according to the task. Use the user's preferred hour cycle.",
    "Label hour and minute separately and expose AM/PM as a single-choice group.",
  ],
  "scroll-fields": [
    "Use finite ranges for quantities and looping ranges for repeating units. Let people type a value when scrolling would be inefficient.",
    "Expose the current value and allowed range as a spinbutton, and support arrow keys and direct entry.",
  ],
  "loading-indicator": [
    "Use the morphing indicator during short operations when completion progress is unknown.",
    "Provide a meaningful accessible label; respect reduced-motion preferences.",
  ],
  "progress-indicators": [
    "Use determinate progress when the amount of completed work can be measured. A flat or wavy configuration can use the same value.",
    "Expose progress as a labelled progressbar with an appropriate range.",
  ],
  "navigation-bar": [
    "Use a short bar for a small number of top-level destinations on compact screens.",
    "Mark the current destination and give icons visible labels or accessible names.",
  ],
  "navigation-drawer": [
    "Use a standard drawer for persistent navigation and a modal drawer when the drawer covers content. Expanded rails are recommended for Expressive layouts.",
    "The modal variant must trap focus and support Escape; return focus when it closes.",
  ],
  "navigation-rail": [
    "Use collapsed or expanded rails for top-level destinations on wider screens.",
    "Maintain selection when changing width, and keep each destination reachable by keyboard.",
  ],
  "bottom-sheets": [
    "Place related secondary content in a sheet; use modal sheets when the user must complete or dismiss the flow.",
    "Provide a clear dismissal or expansion control and keep keyboard focus within a modal sheet.",
  ],
  "side-sheets": [
    "Use the standard variant for context alongside the primary content, or modal to overlay it.",
    "Include a close action and preserve focus when closing.",
  ],
  "app-bars": [
    "Use small bars for utilities and flexible bars for larger titles, optional supporting text and scroll behaviors.",
    "Name navigation and action icons and keep titles meaningful when the bar collapses.",
  ],
  badges: [
    "Use badges for concise notifications or status alongside another component.",
    "Give an icon or navigation destination a meaningful name that incorporates the relevant status.",
  ],
  cards: [
    "Group content related to a single topic. Choose filled, outlined, or elevated styles according to surrounding surfaces.",
    "Interactive cards need a distinct keyboard action and a visible focus state.",
  ],
  carousel: [
    "Show multiple items for browsing, or use hero and full-screen layouts when one item needs emphasis.",
    "Support keyboard navigation and keep the focal item discoverable when resizing.",
  ],
  checkbox: [
    "Use checkboxes for independent selections, including a mixed state when a parent represents several choices.",
    "Associate each checkbox with a label and expose checked, mixed, disabled and error states.",
  ],
  chips: [
    "Use filter chips for selections and input chips for information that can be removed. Extra-small buttons cover most single-action use cases.",
    "Give chip removal an independent target and allow keyboard deletion.",
  ],
  dialogs: [
    "Use basic dialogs for a focused decision, and full-screen dialogs for more complex tasks.",
    "Name the dialog, move focus inside, trap focus for modal dialogs, and return it after dismissal.",
  ],
  divider: [
    "Use dividers to separate related groups when spacing alone is insufficient.",
    "A decorative divider should not create an unnecessary tab stop.",
  ],
  lists: [
    "Use standard or segmented lists to present related information with consistent leading and trailing content.",
    "Use the appropriate selection mode and keyboard navigation for interactive lists.",
  ],
  menus: [
    "Use standard or vibrant menus for a short list of related actions or choices.",
    "Support arrow-key navigation, Escape, disabled items, and focus restoration to the trigger.",
  ],
  "radio-button": [
    "Use radio buttons when exactly one option may be chosen from a set.",
    "Label each choice and use a common radio-group name.",
  ],
  search: [
    "Use a compact search field or an expanded results view based on the available space.",
    "Label the input, expose expanded results, and support arrow keys, selection, and Escape.",
  ],
  sliders: [
    "Use a single slider for a value, a range slider for boundaries, or a centered slider for signed values.",
    "Label every handle, expose numeric values, and support keyboard stepping.",
  ],
  snackbar: [
    "Use a brief message for the result of an operation; add an action when undo or recovery is useful.",
    "Announce messages politely and pause dismissal while a user interacts with them.",
  ],
  switch: [
    "Use switches for binary settings that take effect immediately.",
    "Expose a clear name and checked state; let the whole target respond to a keyboard press.",
  ],
  tabs: [
    "Use primary tabs for main content groups and secondary tabs for subdivisions.",
    "Keep tabs and their associated panels labelled, expose selection, and support keyboard navigation.",
  ],
  "text-fields": [
    "Use filled and outlined fields consistently, with labels inside the Expressive container and supporting text for guidance or errors.",
    "Associate a meaningful label and error description with the actual input, and preserve native form behavior.",
  ],
  toolbars: [
    "Group frequently used actions in a docked or floating toolbar; collapse or hide secondary actions where appropriate.",
    "Keep a descriptive toolbar label and use directional keyboard navigation between its controls.",
  ],
  tooltips: [
    "Use plain tooltips for short labels and rich tooltips for supporting information.",
    "Show informative tooltips on hover and keyboard focus. Escape should dismiss them.",
  ],
};
