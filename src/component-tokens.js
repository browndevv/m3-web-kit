import * as upstream from "@kyralabs/m3e-tokens/components";
import {
  baselineColors,
  elevation,
  motion,
  shape,
  space,
  state,
  typeface,
  typescale,
  windowBreakpoints,
} from "@kyralabs/m3e-tokens";

export const referenceSystemTokens = Object.freeze({
  baselineColors,
  elevation,
  motion,
  shape,
  space,
  state,
  typeface,
  typescale,
  windowBreakpoints,
});

// The source packages expose typed values generated from the pinned Compose token files.
// These names map all 37 catalog families to their constituent token groups.
const groups = {
  "button-groups": [
    "buttonGroupDefaults",
    "buttonGroupSmallTokens",
    "connectedButtonGroupSmallTokens",
  ],
  buttons: [
    "buttonDefaults",
    "buttonXSmallTokens",
    "buttonSmallTokens",
    "buttonMediumTokens",
    "buttonLargeTokens",
    "buttonXLargeTokens",
    "filledButtonTokens",
    "tonalButtonTokens",
    "outlinedButtonTokens",
    "elevatedButtonTokens",
    "textButtonTokens",
  ],
  "extended-fab": [
    "floatingActionButtonDefaults",
    "extendedFabSmallTokens",
    "extendedFabMediumTokens",
    "extendedFabLargeTokens",
    "extendedFabPrimaryTokens",
  ],
  "fab-menu": ["floatingActionButtonMenuDefaults", "fabMenuBaselineTokens"],
  "floating-action-button": [
    "floatingActionButtonDefaults",
    "fabBaselineTokens",
    "fabMediumTokens",
    "fabLargeTokens",
    "fabPrimaryContainerTokens",
    "fabSecondaryContainerTokens",
  ],
  "icon-buttons": [
    "xSmallIconButtonTokens",
    "smallIconButtonTokens",
    "mediumIconButtonTokens",
    "largeIconButtonTokens",
    "xLargeIconButtonTokens",
    "standardIconButtonTokens",
    "filledIconButtonTokens",
    "filledTonalIconButtonTokens",
    "outlinedIconButtonTokens",
  ],
  "segmented-buttons": [
    "segmentedButtonDefaults",
    "outlinedSegmentedButtonTokens",
    "connectedButtonGroupSmallTokens",
  ],
  "split-button": [
    "splitButtonDefaults",
    "splitButtonXSmallTokens",
    "splitButtonSmallTokens",
    "splitButtonMediumTokens",
    "splitButtonLargeTokens",
    "splitButtonXLargeTokens",
  ],
  "date-pickers": [
    "datePickerDefaults",
    "datePickerModalTokens",
    "dateInputModalTokens",
  ],
  "time-pickers": ["timePickerDefaults", "timePickerTokens", "timeInputTokens"],
  "loading-indicator": ["loadingIndicator", "loadingIndicatorTokens"],
  "progress-indicators": [
    "progressIndicatorDefaults",
    "progressIndicatorTokens",
    "linearProgressIndicatorTokens",
    "circularProgressIndicatorTokens",
  ],
  "navigation-bar": [
    "navigationBarTokens",
    "navigationBarHorizontalItemTokens",
    "navigationBarVerticalItemTokens",
    "navigationDefaults",
  ],
  "navigation-drawer": ["navigationDrawerDefaults", "navigationDrawerTokens"],
  "navigation-rail": [
    "navigationRailCollapsedTokens",
    "navigationRailExpandedTokens",
    "navigationRailColorTokens",
    "navigationRailHorizontalItemTokens",
    "navigationRailVerticalItemTokens",
  ],
  "bottom-sheets": [
    "bottomSheetDefaults",
    "sheetBottomTokens",
    "dragHandleTokens",
  ],
  "side-sheets": ["sideSheetDefaults"],
  "app-bars": [
    "appBar",
    "appBarTokens",
    "appBarSmallTokens",
    "appBarMediumFlexibleTokens",
    "appBarLargeFlexibleTokens",
  ],
  badges: ["badgeTokens", "badgeDefaults"],
  cards: ["filledCardTokens", "elevatedCardTokens", "outlinedCardTokens"],
  carousel: ["carouselDefaults"],
  checkbox: ["checkboxDefaults", "checkboxTokens"],
  chips: [
    "chipsTokens",
    "filterChipTokens",
    "filterChipDefaults",
    "inputChipTokens",
    "assistChipTokens",
    "suggestionChipTokens",
  ],
  dialogs: ["dialogTokens", "alertDialogDefaults", "scrimTokens"],
  divider: ["dividerTokens"],
  lists: ["listTokens", "expandedListTokens", "listItemDefaults"],
  menus: [
    "menuDefaults",
    "menuTokens",
    "standardMenuTokens",
    "vibrantMenuTokens",
    "segmentedMenuTokens",
  ],
  "radio-button": ["radioButtonDefaults", "radioButtonTokens"],
  "scroll-fields": [],
  search: ["searchBarDefaults", "searchBarTokens", "searchViewTokens"],
  sliders: ["sliderDefaults", "sliderTokens"],
  snackbar: ["snackbarDefaults", "snackbarTokens"],
  switch: ["switchDefaults", "switchTokens"],
  tabs: [
    "tabsDefaults",
    "primaryNavigationTabTokens",
    "secondaryNavigationTabTokens",
  ],
  "text-fields": [
    "textFieldDefaults",
    "filledTextFieldTokens",
    "outlinedTextFieldTokens",
  ],
  toolbars: [
    "floatingToolbarDefaults",
    "floatingToolbarTokens",
    "dockedToolbarDefaults",
    "dockedToolbarTokens",
  ],
  tooltips: ["tooltipDefaults", "plainTooltipTokens", "richTooltipTokens"],
};

// December 2026 updates beyond the reference implementation's October token pin.
export const latestExpressiveTokens = Object.freeze({
  scrollField: Object.freeze({
    containerHeight: 200,
    containerMinHeight: 120,
    smallMinWidth: 100,
    mediumMinWidth: 120,
    mediumGuidelineMinWidth: 144,
    largeMinWidth: 186,
    cornerRadius: 16,
    selectedTextSize: 57,
    selectedLineHeight: 64,
    unselectedTextSize: 45,
    unselectedLineHeight: 52,
    itemGap: 16,
    composeItemSlotHeight: 52,
    composeDefaultHeight: 120,
    activeOutlineWidth: 2,
  }),
  chip: Object.freeze({
    containerHeight: 32,
    unselectedShape: 12,
    selectedShape: "full",
    peopleShape: "full",
    iconLabelSpace: 4,
    paddingWithIcon: 4,
    minimumInteractiveTarget: 48,
  }),
  textField: Object.freeze({
    minimumHeight: 56,
    cornerRadius: 16,
    filledIndicatorHeight: 0,
    outlinedOutlineWidth: 1,
    outlinedFocusedOutlineWidth: 2,
    labelPosition: "inside",
  }),
});
export const componentTokenCatalog = Object.freeze(
  Object.fromEntries(
    Object.entries(groups).map(([slug, names]) => {
      const tokens = Object.fromEntries(
        names.map((name) => [name, upstream[name]]),
      );
      if (slug === "scroll-fields")
        tokens.expressive = latestExpressiveTokens.scrollField;
      if (slug === "chips") tokens.expressive = latestExpressiveTokens.chip;
      if (slug === "text-fields")
        tokens.expressive = latestExpressiveTokens.textField;
      return [slug, Object.freeze(tokens)];
    }),
  ),
);
