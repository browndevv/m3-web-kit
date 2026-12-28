export * from "@material/web/all.js";
export * from "@material/web/labs/badge/badge.js";
export * from "@material/web/labs/card/elevated-card.js";
export * from "@material/web/labs/card/filled-card.js";
export * from "@material/web/labs/card/outlined-card.js";
export * from "@material/web/labs/navigationbar/navigation-bar.js";
export * from "@material/web/labs/navigationtab/navigation-tab.js";
export * from "@material/web/labs/navigationdrawer/navigation-drawer.js";
export * from "@material/web/labs/navigationdrawer/navigation-drawer-modal.js";
export * from "@material/web/labs/segmentedbutton/outlined-segmented-button.js";
export * from "@material/web/labs/segmentedbuttonset/outlined-segmented-button-set.js";
import { LitElement } from "lit";
import { MdCheckbox } from "@material/web/checkbox/checkbox.js";
import { MdRadio } from "@material/web/radio/radio.js";
import { MdSwitch } from "@material/web/switch/switch.js";
export class M3Checkbox extends MdCheckbox {
  error: boolean;
}
export class M3Radio extends MdRadio {}
export class M3Switch extends MdSwitch {}

import { MdDialog } from "@material/web/dialog/dialog.js";
import { M3eSlider } from "@kyralabs/m3e-elements/slider.js";
import type { Strategy } from "@kyralabs/m3e-motion";
import { MdList } from "@material/web/list/list.js";
import { MdListItem } from "@material/web/list/list-item.js";
import { MdMenu } from "@material/web/menu/menu.js";
import { MdMenuItem } from "@material/web/menu/menu-item.js";
import { MdFilledTextField } from "@material/web/textfield/filled-text-field.js";
import { MdOutlinedTextField } from "@material/web/textfield/outlined-text-field.js";
import { MdFilterChip } from "@material/web/chips/filter-chip.js";
import { MdInputChip } from "@material/web/chips/input-chip.js";
import { MdAssistChip } from "@material/web/chips/assist-chip.js";
import { MdSuggestionChip } from "@material/web/chips/suggestion-chip.js";
import { MdNavigationBar } from "@material/web/labs/navigationbar/navigation-bar.js";
import { MdNavigationTab } from "@material/web/labs/navigationtab/navigation-tab.js";
import type { MaterialShapeName } from "material-shapes-ts";
export {
  MaterialShapes,
  Morph,
  morphToPath,
  roundedPolygonToPath,
} from "material-shapes-ts";
export class M3TopAppBar extends LitElement {
  sticky: boolean;
  scrollBehavior: "pinned" | "enter-always" | "exit-until-collapsed";
  scrollTarget?: string;
  collapsed: boolean;
  variant:
    | "small"
    | "medium"
    | "large"
    | "search"
    | "medium-flexible"
    | "large-flexible";
  xr: boolean;
  centerTitle: boolean;
  scrolled: boolean;
}
export class M3BottomAppBar extends LitElement {
  sticky: boolean;
}
export class M3Toolbar extends LitElement {
  docked: boolean;
  floating: boolean;
  expanded: boolean;
  xr: boolean;
  scrollBehavior: "none" | "collapse" | "exit-always";
  scrollTarget?: string;
  overflow: boolean;
}
export class M3NavigationRail extends LitElement {
  expanded: boolean;
  modal: boolean;
  open: boolean;
  adaptive: boolean;
  xr: boolean;
  label: string;
  show(): void;
  close(): void;
}
export class M3NavigationItem extends LitElement {
  href?: string;
  active: boolean;
}
export class M3Snackbar extends LitElement {
  multiline: boolean;
  actionOnNewLine: boolean;
  open: boolean;
  labelText: string;
  /** Auto-dismiss delay. Defaults to 5000, or 10000 with an action; 0 keeps it open. */
  timeoutMs?: number;
  action?: string;
  dismissible: boolean;
  show(message?: string): void;
  close(reason?: string): void;
}
export class M3BottomSheet extends LitElement {
  open: boolean;
  label: string;
  standard: boolean;
  expanded: boolean;
  draggable: boolean;
  predictiveBackProgress: number;
  show(): void;
  close(): void;
}
export class M3Tooltip extends LitElement {
  text: string;
  headline: string;
  rich: boolean;
  placement: "top" | "bottom";
}
export class M3Banner extends LitElement {}
export class M3Input extends LitElement {
  value: string;
  label: string;
  name?: string;
  disabled: boolean;
  required: boolean;
  min?: string;
  max?: string;
  placeholder?: string;
  options: string[];
  readonly form: HTMLFormElement | null;
  readonly validity: ValidityState;
  checkValidity(): boolean;
  reportValidity(): boolean;
}
export class M3Search extends M3Input {
  showAvatar: boolean;
}
export class M3Autocomplete extends M3Input {}
export class M3DatePicker extends M3Input {
  variant:
    | "calendar"
    | "docked"
    | "modal"
    | "input"
    | "modal-input"
    | "full-screen";
  open: boolean;
  inline: boolean;
  range: boolean;
  endValue: string;
  endName: string;
  show(): void;
  close(): void;
}
export class M3TimePicker extends M3Input {
  variant: "dial" | "scroll" | "input";
  orientation: "vertical" | "horizontal";
  format: 12 | 24;
  open: boolean;
  inline: boolean;
  show(): void;
  close(): void;
}
export class M3Carousel extends LitElement {
  variant:
    | "multi-browse"
    | "hero"
    | "centered-hero"
    | "uncontained"
    | "uncontained-multi-aspect"
    | "full-screen";
  alignment: "start" | "center";
  itemWidth?: number;
  itemSpacing?: number;
  contentPadding?: number;
  readonly currentItem: number;
  readonly keylineStrategy: Strategy | null;
  vertical: boolean;
  pagination: boolean;
  showAll: boolean;
  allVisible: boolean;
  scrollItems(direction: number): void;
  goTo(index: number, animate?: boolean): void;
}
export class M3SplitButton extends LitElement {
  label: string;
  disabled: boolean;
  size: ButtonSize;
  variant: "filled" | "tonal" | "outlined" | "elevated";
}
export class M3DataTable extends LitElement {}
export class M3ButtonGroup extends LitElement {
  overflow: boolean;
  connected: boolean;
  selection: "none" | "single" | "multiple";
  required: boolean;
  label: string;
  size: ButtonSize;
  shape: "round" | "square";
}
export class M3FabMenu extends LitElement {
  size: "s" | "m" | "l" | "medium" | "large";
  open: boolean;
  label: string;
  variant: "primary" | "secondary" | "tertiary";
  close(): void;
}
export class M3LoadingIndicator extends LitElement {
  label: string;
  contained: boolean;
  active: boolean;
  progress?: number;
}
export type ButtonSize = "xs" | "s" | "m" | "l" | "xl";
export class M3Button extends LitElement {
  previewState?: "hover" | "focus" | "pressed";
  variant: "filled" | "tonal" | "outlined" | "elevated" | "text" | "standard" | "primary" | "secondary" | "tertiary" | "surface" | "primary-container" | "secondary-container" | "tertiary-container";
  size: ButtonSize;
  shape: "round" | "square";
  toggle: boolean;
  selected: boolean;
  disabled: boolean;
  type: "button" | "submit" | "reset";
  name?: string;
  value: string;
  label: string;
}
export class M3IconButton extends M3Button {
  width: "narrow" | "default" | "wide";
}
export class M3Fab extends M3Button {
  extended: boolean;
  collapsed: boolean;
  scrollCollapse: boolean;
  scrollTarget?: string;
  appear: boolean;
  transformTarget?: string;
  transformTo(target: HTMLElement): Promise<void>;
  restore(): Promise<void>;
}
export class M3ExtendedFab extends M3Fab {}
export class M3Progress extends LitElement {
  value: number;
  max: number;
  variant: "linear" | "circular";
  indeterminate: boolean;
  wavy: boolean;
  label: string;
  size: string;
  thickness: "thin" | "thick";
  stop: boolean;
  amplitude?: number;
  wavelength?: number;
  waveSpeed?: number;
}
export class M3LinearProgress extends M3Progress {}
export class M3CircularProgress extends M3Progress {}
export class M3Slider extends M3eSlider {
  centered: boolean;
  orientation: "horizontal" | "vertical";
  size: ButtonSize;
  valueStart?: number | null;
  valueEnd?: number | null;
  nameStart?: string;
  nameEnd?: string;
  ticks: boolean;
  labeled: boolean;
  readonly form: HTMLFormElement | null;
  readonly validity: ValidityState | undefined;
  checkValidity(): boolean;
  reportValidity(): boolean;
}
export class M3SideSheet extends LitElement {
  predictiveBackProgress: number;
  predictiveBackEdge: "left" | "right";
  detached: boolean;
  backButton: boolean;
  divider: boolean;
  open: boolean;
  modal: boolean;
  placement: "start" | "end";
  label: string;
  show(): void;
  close(): void;
}
export class M3SearchView extends LitElement {
  open: boolean;
  value: string;
  label: string;
  placeholder: string;
  fullScreen: boolean;
  showAvatar: boolean;
  suggestions: string[];
  show(): void;
  close(): void;
  submit(value?: string): void;
}
export class M3ScrollField extends LitElement {
  label: string;
  name?: string;
  value: string;
  options: string[];
  min: number;
  max: number;
  step: number;
  loop: boolean;
  disabled: boolean;
  required: boolean;
  size: "small" | "medium" | "large";
  textMode: boolean;
  sizing: "hug" | "fill";
  readonly form: HTMLFormElement | null;
  readonly validity: ValidityState;
  checkValidity(): boolean;
  reportValidity(): boolean;
  select(value: string): void;
  changeBy(delta: number): void;
}
export class M3TextFieldGroup extends LitElement {
  horizontal: boolean;
}
export class M3List extends MdList {
  selection: "none" | "single" | "multiple";
  segmented: boolean;
  draggable: boolean;
  readonly listItems: M3ListItem[];
  moveItem(item: M3ListItem, direction: -1 | 1): boolean;
}
export class M3ListItem extends MdListItem {
  expandable: boolean;
  expanded: boolean;
  swipeable: boolean;
  revealed: boolean;
  swipeState: "default" | "initiate" | "action" | "revealed";
  dragged: boolean;
  alignment: "middle" | "top";
  toggleExpanded(): void;
  toggleReveal(): void;
  selected: boolean;
  value: string;
}
export class M3Menu extends MdMenu {
  vibrant: boolean;
  contextTarget: HTMLElement | null;
  bindContext(target: HTMLElement, button?: HTMLElement): () => void;
  showAt(x: number, y: number): void;
}
export class M3MenuItem extends MdMenuItem {
  active: boolean;
}
export class M3MenuGroup extends LitElement {
  label: string;
}
export class M3FilledTextField extends MdFilledTextField {}
export class M3OutlinedTextField extends MdFilledTextField {}
export class M3FilterChip extends MdFilterChip {
  dragged: boolean;
}
export class M3InputChip extends MdInputChip {
  person: boolean;
  dragged: boolean;
}
export class M3AssistChip extends MdAssistChip {
  dragged: boolean;
}
export class M3SuggestionChip extends MdSuggestionChip {
  dragged: boolean;
}
export class M3NavigationBar extends MdNavigationBar {
  adaptive: boolean;
  horizontal: boolean;
  xr: boolean;
}
declare const DialogBase: new () => Omit<MdDialog, "type">;
export class M3Dialog extends DialogBase {
  fullScreen: boolean;
  type: "basic" | "list" | "scrollable-list";
  xr: boolean;
}
export class M3FilledCard extends LitElement {
  orientation: "horizontal" | "vertical";
  interactive: boolean;
  disabled: boolean;
}
export class M3OutlinedCard extends M3FilledCard {}
export class M3ElevatedCard extends M3FilledCard {}
export class M3Divider extends LitElement {
  inset: boolean;
  insetStart: boolean;
  insetEnd: boolean;
  middle: boolean;
  vertical: boolean;
  subhead: string;
}
export class M3Badge extends LitElement {
  value: string;
}
export class M3NavigationTab extends MdNavigationTab {}
export class M3AdaptiveLayout extends LitElement {
  pane?: "main" | "support";
  readonly expanded: boolean;
  showMain(): void;
  showSupport(): void;
}
export class M3TabPanels extends HTMLElement {
  sync(): void;
}
export class M3ChipGroup extends LitElement {
  layout: "scroll" | "wrap";
  type: "filter" | "input";
  label: string;
}
export class M3SegmentedButtonSet extends LitElement {
  density: "0" | "-1" | "-2" | "-3";
}
export class M3Avatar extends LitElement {
  variant: "avatar" | "monogram" | "check";
  src: string;
  label: string;
  monogram: string;
}
export class M3Keyboard extends LitElement {
  type: "base" | "alphanumeric" | "keypad" | "numeric";
  orientation: "portrait" | "landscape";
  floating: boolean;
}
export type KitShapeName = MaterialShapeName | "Hexagon";
export class M3Shape extends LitElement {
  shape: KitShapeName;
  morphTo: KitShapeName | "";
  progress: number;
}
export const shapeNames: readonly KitShapeName[];
export function shapePath(name: KitShapeName): string;
export function morphShapePath(
  from: KitShapeName,
  to: KitShapeName,
  progress: number,
): string;
export type ColorSchemeVariant =
  | "expressive"
  | "tonal-spot"
  | "vibrant"
  | "fidelity"
  | "content"
  | "monochrome"
  | "neutral"
  | "rainbow"
  | "fruit-salad";
export interface ThemeOptions {
  dark?: boolean;
  variant?: ColorSchemeVariant;
  contrast?: number;
}
export function createTheme(
  seed?: string | number,
  options?: ThemeOptions,
): Record<string, string>;
export function applyTheme(
  target: HTMLElement,
  seed?: string | number,
  options?: ThemeOptions,
): Record<string, string>;
export type MotionPreset = Record<
  "fast" | "default" | "slow",
  Record<"spatial" | "effects", [number, number]>
>;
export const motionSchemes: Record<"expressive" | "standard", MotionPreset>;
export function desktopMotion(size: number, distance: number): { duration: number; easing: string };
export function spring(
  stiffness?: number,
  damping?: number,
): { duration: number; easing: string; response: (progress: number) => number };
export const componentCatalog: readonly {
  family: string;
  slug: string;
  url?: string;
  reference: {
    readonly elements: readonly string[];
    readonly classes: readonly string[];
  };
  elements: readonly string[];
}[];
declare global {
  interface HTMLElementTagNameMap {
    "m3-button": M3Button;
    "m3-icon-button": M3IconButton;
    "m3-checkbox": M3Checkbox;
    "m3-radio": M3Radio;
    "m3-switch": M3Switch;
    "m3-fab": M3Fab;
    "m3-extended-fab": M3ExtendedFab;
    "m3-progress": M3Progress;
    "m3-linear-progress": M3LinearProgress;
    "m3-circular-progress": M3CircularProgress;
    "m3-slider": M3Slider;
    "m3-side-sheet": M3SideSheet;
    "m3-search-view": M3SearchView;
    "m3-scroll-field": M3ScrollField;
    "m3-text-field-group": M3TextFieldGroup;
    "m3-list": M3List;
    "m3-list-item": M3ListItem;
    "m3-menu": M3Menu;
    "m3-menu-item": M3MenuItem;
    "m3-menu-group": M3MenuGroup;
    "m3-chip-group": M3ChipGroup;
    "m3-segmented-button-set": M3SegmentedButtonSet;
    "m3-avatar": M3Avatar;
    "m3-keyboard": M3Keyboard;
    "m3-filled-text-field": M3FilledTextField;
    "m3-outlined-text-field": M3OutlinedTextField;
    "m3-filter-chip": M3FilterChip;
    "m3-input-chip": M3InputChip;
    "m3-assist-chip": M3AssistChip;
    "m3-suggestion-chip": M3SuggestionChip;
    "m3-navigation-bar": M3NavigationBar;
    "m3-navigation-tab": M3NavigationTab;
    "m3-shape": M3Shape;
    "m3-dialog": M3Dialog;
    "m3-filled-card": M3FilledCard;
    "m3-outlined-card": M3OutlinedCard;
    "m3-elevated-card": M3ElevatedCard;
    "m3-divider": M3Divider;
    "m3-badge": M3Badge;
    "m3-adaptive-layout": M3AdaptiveLayout;
    "m3-tab-panels": M3TabPanels;
    "m3-button-group": M3ButtonGroup;
    "m3-fab-menu": M3FabMenu;
    "m3-loading-indicator": M3LoadingIndicator;
    "m3-top-app-bar": M3TopAppBar;
    "m3-bottom-app-bar": M3BottomAppBar;
    "m3-toolbar": M3Toolbar;
    "m3-navigation-rail": M3NavigationRail;
    "m3-navigation-item": M3NavigationItem;
    "m3-snackbar": M3Snackbar;
    "m3-bottom-sheet": M3BottomSheet;
    "m3-tooltip": M3Tooltip;
    "m3-banner": M3Banner;
    "m3-search": M3Search;
    "m3-autocomplete": M3Autocomplete;
    "m3-date-picker": M3DatePicker;
    "m3-time-picker": M3TimePicker;
    "m3-carousel": M3Carousel;
    "m3-split-button": M3SplitButton;
    "m3-data-table": M3DataTable;
  }
}

export * from "./icon.js";
export * from "./reference.js";
