import { LitElement, css, html, nothing } from "lit";
import { classMap } from "lit/directives/class-map.js";
import { register, emit } from "./shared.js";
import { MdDialog } from "@material/web/dialog/dialog.js";
import { MdList } from "@material/web/list/list.js";
import { MdListItem } from "@material/web/list/list-item.js";
import { MdMenu } from "@material/web/menu/menu.js";
import { MdMenuItem } from "@material/web/menu/menu-item.js";
import { MdFilledTextField } from "@material/web/textfield/filled-text-field.js";
import { MdFilledField } from "@material/web/field/filled-field.js";
import { literal } from "lit/static-html.js";
import { MdFilterChip } from "@material/web/chips/filter-chip.js";
import { MdInputChip } from "@material/web/chips/input-chip.js";
import { MdAssistChip } from "@material/web/chips/assist-chip.js";
import { MdSuggestionChip } from "@material/web/chips/suggestion-chip.js";
import { MdNavigationBar } from "@material/web/labs/navigationbar/navigation-bar.js";
import { MdNavigationTab } from "@material/web/labs/navigationtab/navigation-tab.js";
import { MdFilledCard } from "@material/web/labs/card/filled-card.js";
import { MdOutlinedCard } from "@material/web/labs/card/outlined-card.js";
import { MdElevatedCard } from "@material/web/labs/card/elevated-card.js";
import { MdDivider } from "@material/web/divider/divider.js";
import { MdBadge } from "@material/web/labs/badge/badge.js";
import "./icon.js";
import "./actions.js";

export class M3List extends MdList {
  static properties = {
    selection: { type: String },
    segmented: { type: Boolean, reflect: true },
    draggable: { type: Boolean, reflect: true },
  };
  static styles = [
    MdList.styles,
    css`
      :host {
        --md-list-container-color: transparent;
      }
      .announcement {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        clip-path: inset(50%);
      }
      ::slotted([data-drop-before]) {
        box-shadow: inset 0 3px var(--md-sys-color-primary, #6750a4);
      }
      ::slotted([data-drop-after]) {
        box-shadow: inset 0 -3px var(--md-sys-color-primary, #6750a4);
      }
      :host([segmented]) {
        border-radius: 16px;
        overflow: hidden;
      }
      :host([segmented]) ::slotted(*) {
        margin-block-end: 2px;
        --m3-list-item-radius: 4px;
      }
      :host([segmented]) ::slotted(:first-child) {
        --m3-list-item-radius: 16px 16px 4px 4px;
      }
      :host([segmented]) ::slotted(:last-child) {
        --m3-list-item-radius: 4px 4px 16px 16px;
      }
    `,
  ];
  constructor() {
    super();
    this.selection = "none";
    this.segmented = false;
    this.draggable = false;
    this.addEventListener("click", (event) => this.selectItem(event));
    this.addEventListener("keydown", (event) => this.handleShortcut(event), { capture: true });
    this.addEventListener("dragleave", (event) => {
      if (!this.contains(event.relatedTarget)) this.clearDropTarget();
    });
    this.addEventListener("dragstart", (event) => this.startDrag(event));
    this.addEventListener("dragover", (event) => this.allowDrop(event));
    this.addEventListener("drop", (event) => this.dropItem(event));
    this.addEventListener("dragend", () => this.endDrag());
  }
  render() {
    return html`${super.render()}<span class="announcement" role="status"></span>`;
  }
  get listItems() {
    return [...this.children].filter(item => item instanceof M3ListItem);
  }
  handleShortcut(event) {
    if (event.defaultPrevented || event.isComposing) return;
    const item = event.target.closest?.("m3-list-item");
    if (!item || item.parentElement !== this || item.disabled) return;
    if (event.composedPath().some(node => node !== item &&
      node.matches?.("input, textarea, [contenteditable], m3-icon-button, md-checkbox"))) return;
    if (this.selection === "multiple" && (event.ctrlKey || event.metaKey) &&
        !event.altKey && event.key.toLowerCase() === "a") {
      event.preventDefault();
      for (const entry of this.listItems) if (!entry.disabled) entry.selected = true;
      this.emitSelection();
    } else if (this.draggable && event.altKey && !event.ctrlKey && !event.metaKey &&
        ["ArrowUp", "ArrowDown"].includes(event.key)) {
      event.preventDefault();
      event.stopImmediatePropagation();
      this.moveItem(item, event.key === "ArrowUp" ? -1 : 1);
    }
  }
  moveItem(item, direction) {
    const items = this.listItems;
    const from = items.indexOf(item);
    const to = from + direction;
    if (!this.draggable || from < 0 || item.disabled || ![1, -1].includes(direction) ||
        !items[to] || items[to].disabled) return false;
    this.reorderItem(item, items[to]);
    return true;
  }
  reorderItem(item, target) {
    const items = this.listItems;
    const from = items.indexOf(item);
    const to = items.indexOf(target);
    if (from < 0 || to < 0 || from === to || target.disabled) return;
    if (from < to) target.after(item);
    else target.before(item);
    item.focus();
    const label = item.querySelector('[slot="headline"]')?.textContent.trim() || item.value;
    this.renderRoot.querySelector(".announcement").textContent =
      `${label} moved to position ${to + 1} of ${items.length}`;
    emit(this, "reorder", {
      from, to, item,
      values: this.listItems.map(entry => entry.value || entry.textContent.trim()),
    });
  }
  startDrag(event) {
    if (!this.draggable) return;
    const item = event.target.closest?.("m3-list-item");
    if (!item || item.disabled || item.parentElement !== this) return;
    this.dragItem = item;
    item.dragged = true;
    event.dataTransfer?.setData("text/plain", item.value || item.textContent.trim());
  }
  allowDrop(event) {
    if (!this.draggable || !this.dragItem) return;
    const target = event.target.closest?.("m3-list-item");
    if (!target || target.parentElement !== this || target.disabled || target === this.dragItem) {
      this.clearDropTarget();
      return;
    }
    event.preventDefault();
    if (this.dropTarget === target) return;
    this.clearDropTarget();
    this.dropTarget = target;
    const after = this.listItems.indexOf(this.dragItem) < this.listItems.indexOf(target);
    target.setAttribute(after ? "data-drop-after" : "data-drop-before", "");
  }
  clearDropTarget() {
    this.dropTarget?.removeAttribute("data-drop-before");
    this.dropTarget?.removeAttribute("data-drop-after");
    this.dropTarget = null;
  }
  dropItem(event) {
    if (!this.draggable || !this.dragItem) return;
    event.preventDefault();
    const target = event.target.closest?.("m3-list-item");
    if (target) this.reorderItem(this.dragItem, target);
    this.endDrag();
  }
  endDrag() {
    this.clearDropTarget();
    if (this.dragItem) this.dragItem.dragged = false;
    this.dragItem = null;
  }
  updated(changed) {
    super.updated?.(changed);
    if (changed.has("draggable")) for (const item of this.listItems) item.syncDraggable();
    if (this.getAttribute("role") === "listbox") this.removeAttribute("role");
    if (this.hasAttribute("aria-multiselectable"))
      this.removeAttribute("aria-multiselectable");
    if (
      !this.hasAttribute("aria-label") &&
      !this.hasAttribute("aria-labelledby")
    ) {
      const label =
        this.getAttribute("label") ||
        (["single", "multiple"].includes(this.selection)
          ? "Selectable list"
          : "");
      if (label) this.setAttribute("aria-label", label);
    }
  }
  selectItem(event) {
    if (!["single", "multiple"].includes(this.selection)) return;
    const items = Array.from(this.children).filter(
      (item) => item instanceof M3ListItem,
    );
    const target = event.composedPath().find((node) => items.includes(node));
    if (
      !target ||
      target.disabled ||
      event
        .composedPath()
        .some((node) =>
          ["md-checkbox", "md-radio", "md-switch", "md-icon-button"].includes(
            node.localName,
          ),
        )
    )
      return;
    const anchor = items.indexOf(this.selectionAnchor);
    if (this.selection === "multiple" && event.shiftKey && anchor >= 0) {
      const index = items.indexOf(target);
      const range = items.slice(Math.min(anchor, index), Math.max(anchor, index) + 1);
      for (const item of items) {
        if (!item.disabled) item.selected = range.includes(item) ||
          ((event.metaKey || event.ctrlKey) && item.selected);
      }
    } else {
      const selected = !target.selected;
      if (this.selection === "single")
        for (const item of items) item.selected = false;
      target.selected = selected;
      this.selectionAnchor = target;
    }
    this.emitSelection();
  }
  emitSelection() {
    emit(this, "change", {
      values: this.listItems
        .filter((item) => item.selected)
        .map((item) => item.value || item.textContent.trim()),
    });
  }
}
register("m3-list", M3List);
export class M3ListItem extends MdListItem {
  static properties = {
    selected: { type: Boolean, reflect: true },
    value: { type: String },
    expandable: { type: Boolean, reflect: true },
    expanded: { type: Boolean, reflect: true },
    swipeable: { type: Boolean, reflect: true },
    revealed: { type: Boolean, reflect: true },
    swipeState: { type: String, attribute: "swipe-state", reflect: true },
    dragged: { type: Boolean, reflect: true },
    alignment: { type: String, reflect: true },
  };
  static styles = [
    MdListItem.styles,
    css`
      :host {
        --md-list-item-one-line-container-height: 80px;
        --md-list-item-two-line-container-height: 100px;
        --md-list-item-three-line-container-height: 100px;
        --md-list-item-leading-space: 16px;
        --md-list-item-trailing-space: 16px;
        position: relative;
        border-radius: var(--m3-list-item-radius, 4px);
        overflow: hidden;
        background: var(--md-sys-color-surface, #fef7ff);
        transition:
          background-color 150ms,
          border-radius 180ms;
      }
      :host([alignment="top"]) {
        --md-list-item-one-line-container-height: 100px;
        align-items: start;
      }
      :host([selected]) {
        background: var(--md-sys-color-secondary-container, #e8def8);
        --md-list-item-label-text-color: var(
          --md-sys-color-on-secondary-container,
          #1d192b
        );
        border-radius: 16px;
      }
      :host([dragged]) {
        opacity: 0.84;
        min-height: 76px;
        --md-list-item-one-line-container-height: 76px;
        background: var(--md-sys-color-surface-container, #f3edf7);
        box-shadow: var(--m3e-sys-elevation-level3-shadow, 0 4px 8px #0003);
      }
      :host([dragged][alignment="top"]) {
        min-height: 96px;
        --md-list-item-one-line-container-height: 96px;
        --md-list-item-two-line-container-height: 96px;
      }
      :host([dragged])::after {
        content: "";
        position: absolute;
        inset: 0;
        border-radius: inherit;
        background: var(--md-sys-color-on-surface, #1d1b20);
        opacity: 0.16;
        pointer-events: none;
        z-index: 2;
      }
      :host([expandable]),
      :host([swipeable]) {
        display: flex;
        flex-direction: column;
        width: 100%;
        --md-list-item-one-line-container-height: 52px;
        --md-list-item-two-line-container-height: 52px;
      }
      .row-shell {
        position: relative;
        overflow: hidden;
        width: 100%;
      }
      .row-content {
        position: relative;
        z-index: 1;
        display: flex;
        align-items: center;
        width: 100%;
        background: var(--md-sys-color-surface);
        touch-action: pan-y;
        translate: var(--_swipe-offset, 0px) 0;
        transition: translate
          var(--m3e-sys-motion-spring-default-spatial-duration, 350ms)
          var(--m3e-sys-motion-spring-default-spatial-easing, ease);
      }
      :host([swipe-state="initiate"]) .row-content,
      :host([swipe-state="action"]) .row-content {
        transition: none;
      }
      .row-content .list-item {
        flex: 1;
        min-width: 0;
      }
      .reveal-actions {
        position: absolute;
        inset: 0 0 0 auto;
        display: flex;
        align-items: center;
        gap: 4px;
        padding-inline: 8px;
        background: var(--md-sys-color-secondary-container);
      }
      .reveal-actions[hidden] {
        display: none;
      }
      :host([swipe-state="action"]) .reveal-actions {
        background: var(--md-sys-color-tertiary-container, #ffd8e4);
      }
      :host([revealed]:not([swipe-state="initiate"]):not([swipe-state="action"]))
        .row-content {
        translate: calc(-1 * var(--_reveal-width, 112px)) 0;
      }
      :host(:dir(rtl)[revealed]:not([swipe-state="initiate"]):not([swipe-state="action"]))
        .row-content {
        translate: var(--_reveal-width, 112px) 0;
      }
      .expand-panel {
        display: grid;
        grid-template-rows: 0fr;
        transition: grid-template-rows
          var(--m3e-sys-motion-spring-default-spatial-duration, 350ms)
          var(--m3e-sys-motion-spring-default-spatial-easing, ease);
      }
      .expand-panel > div {
        overflow: hidden;
      }
      :host([expanded]) .expand-panel {
        grid-template-rows: 1fr;
      }
      .expand-control {
        display: flex;
        flex: none;
        min-block-size: 48px;
        align-items: center;
        justify-content: flex-end;
        margin-inline-start: auto;
        padding-inline: 4px;
      }
      @media (prefers-reduced-motion: reduce) {
        :host, .row-content,
        .expand-panel {
          transition: none;
        }
      }
      .list-item {
        border-radius: inherit;
        overflow: hidden;
      }
    `,
  ];
  constructor() {
    super();
    this.selected = false;
    this.value = "";
    this.expandable = false;
    this.expanded = false;
    this.swipeable = false;
    this.revealed = false;
    this.swipeState = "default";
    this.dragged = false;
    this.alignment = "middle";
  }
  connectedCallback() {
    super.connectedCallback();
    this.syncOptionRole();
    this.syncDraggable();
  }
  focus(options) {
    this.renderRoot?.querySelector("#item")?.focus(options);
  }
  syncDraggable() {
    const list = this.parentElement;
    this.draggable = Boolean(list?.draggable && !this.disabled);
    const control = this.renderRoot?.querySelector("#item");
    if (this.draggable) control?.setAttribute("aria-keyshortcuts", "Alt+ArrowUp Alt+ArrowDown");
    else control?.removeAttribute("aria-keyshortcuts");
  }
  toggleExpanded() {
    this.expanded = !this.expanded;
    emit(this, "expanded-change", { expanded: this.expanded });
  }
  revealWidth() {
    const actions = this.renderRoot.querySelector(".reveal-actions");
    const width = actions?.offsetWidth || 112;
    this.style.setProperty("--_reveal-width", `${width}px`);
    return width;
  }
  swipeDirection() {
    return getComputedStyle(this).direction === "rtl" ? -1 : 1;
  }
  setSwipeOffset(offset) {
    this.style.setProperty("--_swipe-offset", `${offset}px`);
  }
  clearSwipeDrag() {
    this.swipeStart = null;
    this.swipePointer = null;
    this.swipeDelta = 0;
    this.style.removeProperty("--_swipe-offset");
  }
  syncSwipeState() {
    this.swipeState = this.revealed ? "revealed" : "default";
  }
  toggleReveal() {
    this.revealed = !this.revealed;
    if (this.revealed) this.revealWidth();
    this.clearSwipeDrag();
    this.syncSwipeState();
    emit(this, "reveal-change", { revealed: this.revealed });
  }
  onSwipeDown = (event) => {
    if (!this.swipeable || this.disabled) return;
    if (
      event
        .composedPath()
        .some(
          (node) =>
            node instanceof Element &&
            node.matches(
              "m3-icon-button, m3-button, a[href], .reveal-actions, .expand-control",
            ),
        )
    )
      return;
    this.swipeStart = event.clientX;
    this.swipePointer = event.pointerId;
    this.swipeDelta = this.revealed ? -this.revealWidth() : 0;
    this.revealWidth();
    event.currentTarget.setPointerCapture?.(event.pointerId);
  };
  onSwipeMove = (event) => {
    if (!this.swipeable || this.swipePointer !== event.pointerId) return;
    if (!Number.isFinite(this.swipeStart)) return;
    const width = this.revealWidth();
    const raw = (event.clientX - this.swipeStart) * this.swipeDirection();
    const origin = this.revealed ? -width : 0;
    const next = Math.min(0, Math.max(-width, origin + raw));
    this.swipeDelta = next;
    this.setSwipeOffset(next);
    const progress = Math.abs(next) / width;
    this.swipeState =
      progress >= 0.5
        ? "action"
        : progress > 0.04
          ? "initiate"
          : this.revealed
            ? "revealed"
            : "default";
    if (Math.abs(raw) > 6) event.preventDefault();
  };
  onSwipeUp = (event) => {
    if (!this.swipeable || this.swipePointer !== event.pointerId) return;
    const width = this.revealWidth();
    const raw = Number.isFinite(this.swipeStart)
      ? (event.clientX - this.swipeStart) * this.swipeDirection()
      : 0;
    if (Math.abs(raw) <= 6) {
      this.clearSwipeDrag();
      this.syncSwipeState();
      return;
    }
    const offset = Number.isFinite(this.swipeDelta)
      ? this.swipeDelta
      : this.revealed
        ? -width
        : 0;
    const shouldReveal = Math.abs(offset) >= Math.max(48, width * 0.5);
    const changed = this.revealed !== shouldReveal;
    this.revealed = shouldReveal;
    this.clearSwipeDrag();
    this.syncSwipeState();
    if (changed) emit(this, "reveal-change", { revealed: this.revealed });
  };
  render() {
    if (!this.expandable && !this.swipeable) return super.render();
    return html`<div class="row-shell">
      ${this.swipeable
        ? html`<div class="reveal-actions">
            <slot name="reveal-actions"></slot>
          </div>`
        : ""}
      <div
        class="row-content"
        @pointerdown=${this.onSwipeDown}
        @pointermove=${this.onSwipeMove}
        @pointerup=${this.onSwipeUp}
        @pointercancel=${this.onSwipeUp}
      >
        ${super.render()}
        <div class="expand-control">
          ${this.expandable
            ? html`<m3-icon-button
                variant="standard"
                label=${this.expanded ? "Collapse" : "Expand"}
                aria-expanded=${String(this.expanded)}
                @click=${(event) => {
                  event.stopPropagation();
                  this.toggleExpanded();
                }}
                ><m3-icon
                  name=${this.expanded ? "expand_less" : "expand_more"}
                ></m3-icon
              ></m3-icon-button>`
            : ""}
          ${this.swipeable
            ? html`<m3-icon-button
                variant="standard"
                label="More actions"
                aria-expanded=${String(this.revealed)}
                @click=${(event) => {
                  event.stopPropagation();
                  this.toggleReveal();
                }}
                ><m3-icon name="more_horiz"></m3-icon
              ></m3-icon-button>`
            : ""}
        </div>
      </div>
      ${this.expandable
        ? html`<div class="expand-panel" ?inert=${!this.expanded}>
            <div><slot name="expanded-content"></slot></div>
          </div>`
        : ""}
    </div>`;
  }
  updated(changed) {
    super.updated?.(changed);
    this.syncOptionRole();
    this.syncDraggable();
    if (this.swipeable && (changed.has("revealed") || changed.has("swipeable")))
      this.syncSwipeState();
  }
  syncOptionRole() {
    const item = this.renderRoot?.querySelector("#item");
    if (this.getAttribute("role") === "option") this.removeAttribute("role");
    item?.setAttribute("role", "listitem");
    item?.removeAttribute("aria-selected");
    if (item && this.type !== "text")
      item.setAttribute("tabindex", this.disabled ? "-1" : "0");
    if (this.selected) item?.setAttribute("aria-current", "true");
    else item?.removeAttribute("aria-current");
  }
  willUpdate(changed) {
    if (changed.has("selected")) this.ariaSelected = "";
    super.willUpdate(changed);
  }
}
register("m3-list-item", M3ListItem);
let nextMenuId = 0;
export class M3Menu extends MdMenu {
  static properties = {
    ...MdMenu.properties,
    vibrant: { type: Boolean, reflect: true },
  };
  constructor() {
    super();
    this.vibrant = false;
    this.contextBindings = new Set();
    this.contextTarget = null;
    this.addEventListener("closing", () => { this.closing = true; });
    this.addEventListener("closed", () => {
      this.closing = false;
      this.removeContextAnchor();
      const pending = this.pendingContext;
      this.pendingContext = null;
      if (pending && this.isConnected) queueMicrotask(() => this.showAt(...pending));
    });
    this.addEventListener("slotchange", () => this.flattenGroups());
  }
  connectedCallback() {
    super.connectedCallback();
    this.flattenGroups();
  }
  firstUpdated(changed) {
    super.firstUpdated?.(changed);
    this.flattenGroups();
  }
  flattenGroups() {
    for (const group of [...this.children]) {
      if (group.localName !== "m3-menu-group") continue;
      const items = [...group.children];
      if (items.length) group.after(...items);
    }
  }
  /** Bind a context target and an optional overflow button. Returns a disposer. */
  bindContext(target, button) {
    const controller = new AbortController();
    const { signal } = controller;
    const trigger = button || target;
    if (!this.id) this.id = "m3-menu-" + ++nextMenuId;
    trigger.setAttribute("aria-haspopup", "menu");
    trigger.setAttribute("aria-controls", this.id);
    const sync = () => trigger.setAttribute("aria-expanded", String(this.open && this.contextTarget === target));
    sync();
    this.addEventListener("opening", sync, { signal });
    this.addEventListener("closed", sync, { signal });
    const open = (source, point) => {
      if (target.disabled || source.disabled) return;
      this.contextTarget = target;
      source.focus({ preventScroll: true });
      const rect = source.getBoundingClientRect();
      this.showAt(point?.clientX ?? rect.left, point?.clientY ?? rect.bottom);
    };
    let timer;
    let start;
    let held = false;
    const cancel = () => clearTimeout(timer);
    target.addEventListener("contextmenu", event => {
      event.preventDefault();
      cancel();
      if (!held) open(target, event.clientX || event.clientY ? event : null);
    }, { signal });
    target.addEventListener("keydown", event => {
      if (event.key !== "ContextMenu" && !(event.shiftKey && event.key === "F10")) return;
      event.preventDefault();
      open(event.composedPath().includes(button) ? button : target);
    }, { signal });
    target.addEventListener("pointerdown", event => {
      cancel();
      held = false;
      if (event.pointerType !== "touch" || event.composedPath().includes(button)) return;
      start = event;
      timer = setTimeout(() => {
        held = true;
        open(target, start);
      }, 500);
    }, { signal });
    target.addEventListener("pointermove", event => {
      if (start && Math.hypot(event.clientX - start.clientX, event.clientY - start.clientY) > 10) cancel();
    }, { signal });
    for (const type of ["pointerup", "pointercancel", "pointerleave"])
      target.addEventListener(type, cancel, { signal });
    target.addEventListener("touchend", event => {
      if (held && event.cancelable) event.preventDefault();
    }, { signal, passive: false });
    target.addEventListener("click", event => {
      if (!held || !event.detail) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      held = false;
    }, { signal, capture: true });
    button?.addEventListener("click", event => {
      event.stopPropagation();
      open(button);
    }, { signal });
    signal.addEventListener("abort", () => {
      cancel();
      for (const name of ["aria-haspopup", "aria-controls", "aria-expanded"])
        trigger.removeAttribute(name);
      this.contextBindings.delete(controller);
    });
    this.contextBindings.add(controller);
    return () => controller.abort();
  }
  showAt(x, y) {
    if (this.closing) {
      this.pendingContext = [x, y];
      return;
    }
    this.removeContextAnchor();
    const anchor = this.ownerDocument.createElement("span");
    Object.assign(anchor.style, {
      position: "fixed",
      left: `${x}px`,
      top: `${y}px`,
      width: "1px",
      height: "1px",
      pointerEvents: "none",
    });
    anchor.setAttribute("aria-hidden", "true");
    this.ownerDocument.body.append(anchor);
    this.contextAnchor = anchor;
    this.anchor = "";
    this.anchorElement = anchor;
    this.positioning = "fixed";
    this.open = true;
  }
  removeContextAnchor() {
    if (this.contextAnchor) {
      this.contextAnchor.remove();
      this.contextAnchor = null;
      this.anchorElement = null;
    }
  }
  disconnectedCallback() {
    this.removeContextAnchor();
    for (const binding of this.contextBindings) binding.abort();
    this.contextTarget = null;
    this.pendingContext = null;
    this.closing = false;
    super.disconnectedCallback();
  }
  static styles = [
    MdMenu.styles,
    css`
      :host {
        --md-menu-container-max-width: 280px;
        --md-menu-container-shape: 16px;
        --md-menu-container-color: var(
          --md-sys-color-surface-container-low,
          #f7f2fa
        );
      }
      :host([vibrant]) {
        --md-menu-container-color: var(
          --md-sys-color-tertiary-container,
          #ffd8e4
        );
        --md-menu-item-label-text-color: var(
          --md-sys-color-on-tertiary-container,
          #31111d
        );
      }
      ::slotted(m3-menu-item) {
        margin: 2px 4px;
        border-radius: 12px;
      }
    `,
  ];
}
register("m3-menu", M3Menu);
export class M3MenuItem extends MdMenuItem {
  static properties = {
    ...(MdMenuItem.properties || {}),
    active: { type: Boolean, reflect: true },
  };
  constructor() {
    super();
    this.active = false;
  }
  static styles = [
    MdMenuItem.styles,
    css`
      :host {
        position: relative;
        border-radius: 12px;
        overflow: hidden;
        --md-menu-item-one-line-container-height: 48px;
      }
      :host([active])::after {
        content: "";
        position: absolute;
        inset: 0;
        border-radius: inherit;
        background: var(--md-sys-color-on-surface, #1d1b20);
        opacity: 0.08;
        pointer-events: none;
        z-index: 1;
      }
      :host([selected]),
      :host([aria-checked="true"]) {
        background: var(--md-sys-color-tertiary-container, #ffd8e4);
        border-radius: 24px;
        --md-menu-item-label-text-color: var(
          --md-sys-color-on-tertiary-container,
          #31111d
        );
      }
      .list-item {
        border-radius: inherit;
        overflow: hidden;
      }
    `,
  ];
}
register("m3-menu-item", M3MenuItem);
export class M3MenuGroup extends LitElement {
  static properties = {
    label: { type: String },
  };
  static styles = css`
    :host {
      display: block;
    }
    .label {
      padding: 12px 16px 4px;
      color: var(--md-sys-color-on-surface-variant, #49454f);
      font-size: 12px;
      font-weight: 500;
      line-height: 16px;
    }
    :host(:not(:first-child)) {
      border-block-start: 1px solid
        var(--md-sys-color-outline-variant, #cac4d0);
      margin-block-start: 4px;
    }
  `;
  constructor() {
    super();
    this.label = "";
  }
  connectedCallback() {
    super.connectedCallback();
    this.releaseItems();
  }
  releaseItems() {
    if (this.parentElement?.localName !== "m3-menu") return;
    const items = [...this.children];
    if (items.length) this.after(...items);
  }
  render() {
    return html`${this.label
      ? html`<div class="label">${this.label}</div>`
      : ""}<slot></slot>`;
  }
}
register("m3-menu-group", M3MenuGroup);
// The 2026 Expressive text fields keep the floating label inside the rounded container.
// Reuse Material Web's native field/form behavior while replacing the baseline notch/indicator.
class M3FilledFieldCore extends MdFilledField {
  static styles = [
    MdFilledField.styles,
    css`
      .active-indicator {
        display: none;
      }
      .supporting-text {
        padding-top: 2px;
        min-height: 12px;
        line-height: 12px;
      }
    `,
  ];
}
class M3OutlinedFieldCore extends M3FilledFieldCore {
  static styles = [
    M3FilledFieldCore.styles,
    css`
      .background {
        background: transparent !important;
      }
      .container-overflow::after {
        content: "";
        position: absolute;
        inset: 0;
        border-radius: inherit;
        box-shadow: inset 0 0 0 1px var(--md-sys-color-outline-variant, #cac4d0);
        pointer-events: none;
      }
      .field:hover:not(.disabled) .container-overflow::after {
        box-shadow: inset 0 0 0 1px var(--md-sys-color-on-surface, #1d1b20);
      }
      .field.focused .container-overflow::after {
        box-shadow: inset 0 0 0 2px var(--md-sys-color-primary, #6750a4);
      }
      .field.error .container-overflow::after {
        box-shadow: inset 0 0 0 1px var(--md-sys-color-error, #b3261e);
      }
      .field.error.focused .container-overflow::after {
        box-shadow: inset 0 0 0 2px var(--md-sys-color-error, #b3261e);
      }
      .field.disabled .container-overflow::after {
        opacity: 0.12;
      }
      @media (forced-colors: active) {
        .container-overflow::after {
          border: 1px solid CanvasText;
          box-shadow: none;
        }
        .field.focused .container-overflow::after {
          border: 2px solid Highlight;
        }
      }
    `,
  ];
}
register("m3-filled-field-core", M3FilledFieldCore);
register("m3-outlined-field-core", M3OutlinedFieldCore);
export class M3FilledTextField extends MdFilledTextField {
  static styles = [
    MdFilledTextField.styles,
    css`
      :host {
        --_m3-shape: var(--m3-text-field-shape, 12px);
        --md-filled-text-field-container-shape-start-start: var(
          --m3-text-field-shape-start-start,
          var(--_m3-shape)
        );
        --md-filled-text-field-container-shape-start-end: var(
          --m3-text-field-shape-start-end,
          var(--_m3-shape)
        );
        --md-filled-text-field-container-shape-end-end: var(
          --m3-text-field-shape-end-end,
          var(--_m3-shape)
        );
        --md-filled-text-field-container-shape-end-start: var(
          --m3-text-field-shape-end-start,
          var(--_m3-shape)
        );
        --md-filled-text-field-container-color: var(
          --md-sys-color-surface-container,
          #f3edf7
        );
        --md-filled-text-field-active-indicator-height: 0px;
        --md-filled-text-field-focus-active-indicator-height: 0px;
        --md-filled-text-field-focus-label-text-color: var(
          --md-sys-color-on-surface-variant,
          #49454f
        );
        --md-filled-text-field-supporting-text-leading-space: 16px;
      }
    `,
  ];
  constructor() {
    super();
    this.fieldTag = literal`m3-filled-field-core`;
  }
}
export class M3OutlinedTextField extends MdFilledTextField {
  static styles = [
    MdFilledTextField.styles,
    css`
      :host {
        --_m3-shape: var(
          --m3-text-field-shape,
          var(--md-outlined-text-field-container-shape, 4px)
        );
        --md-filled-text-field-container-shape-start-start: var(
          --m3-text-field-shape-start-start,
          var(--_m3-shape)
        );
        --md-filled-text-field-container-shape-start-end: var(
          --m3-text-field-shape-start-end,
          var(--_m3-shape)
        );
        --md-filled-text-field-container-shape-end-end: var(
          --m3-text-field-shape-end-end,
          var(--_m3-shape)
        );
        --md-filled-text-field-container-shape-end-start: var(
          --m3-text-field-shape-end-start,
          var(--_m3-shape)
        );
        --md-filled-text-field-container-color: transparent;
        --md-filled-text-field-active-indicator-height: 0px;
        --md-filled-text-field-focus-active-indicator-height: 0px;
        --md-filled-text-field-focus-label-text-color: var(
          --md-sys-color-on-surface-variant,
          #49454f
        );
      }
    `,
  ];
  constructor() {
    super();
    this.fieldTag = literal`m3-outlined-field-core`;
  }
}
register("m3-filled-text-field", M3FilledTextField);
register("m3-outlined-text-field", M3OutlinedTextField);
const chipDragged = {
  dragged: { type: Boolean, reflect: true },
};
export class M3FilterChip extends MdFilterChip {
  static properties = {
    ...MdFilterChip.properties,
    ...chipDragged,
  };
  constructor() {
    super();
    this.dragged = false;
  }
  static styles = [
    MdFilterChip.styles,
    css`
      :host {
        --md-filter-chip-container-shape: 8px;
        --md-filter-chip-icon-label-space: 4px;
        --md-filter-chip-with-leading-icon-leading-space: 4px;
        --md-filter-chip-with-trailing-icon-trailing-space: 4px;
        --md-filter-chip-outline-color: var(
          --md-sys-color-outline-variant,
          #cac4d0
        );
        --md-filter-chip-selected-container-color: var(
          --md-sys-color-secondary-container,
          #e8def8
        );
        --md-filter-chip-leading-icon-color: var(
          --md-sys-color-on-surface-variant,
          #49454f
        );
        --md-filter-chip-hover-leading-icon-color: var(
          --md-sys-color-on-surface-variant,
          #49454f
        );
        --md-filter-chip-focus-leading-icon-color: var(
          --md-sys-color-on-surface-variant,
          #49454f
        );
        --md-filter-chip-pressed-leading-icon-color: var(
          --md-sys-color-on-surface-variant,
          #49454f
        );
      }
      :host([selected]) {
        --md-filter-chip-container-shape: 8px;
      }
      :host([dragged]) {
        position: relative;
        box-shadow: var(--m3e-sys-elevation-level2-shadow, 0 2px 6px #0002);
      }
      :host([dragged])::after {
        content: "";
        position: absolute;
        inset: 0;
        border-radius: inherit;
        background: var(--md-sys-color-on-surface, #1d1b20);
        opacity: 0.16;
        pointer-events: none;
        z-index: 2;
      }
      :host([data-trailing-icon]) .primary.action {
        padding-inline-end: var(--md-filter-chip-with-trailing-icon-trailing-space, 4px);
      }
      .decorative-trailing {
        display: none;
      }
      :host([data-trailing-icon]) .decorative-trailing {
        display: inline-flex;
        align-self: center;
        align-items: center;
        margin-inline-start: var(--md-filter-chip-icon-label-space, 4px);
        color: var(--md-sys-color-on-surface-variant);
        --m3-icon-size: 18px;
      }
      :host([disabled]) .decorative-trailing {
        opacity: 0.38;
      }
    `,
  ];
  renderPrimaryContent() {
    return html`${super.renderPrimaryContent()}<span class="decorative-trailing" aria-hidden="true">
      <slot name="trailing-icon" @slotchange=${event => this.toggleAttribute("data-trailing-icon", event.target.assignedElements().length > 0)}></slot>
    </span>`;
  }
}
export class M3InputChip extends MdInputChip {
  static properties = {
    ...MdInputChip.properties,
    ...chipDragged,
  };
  static styles = [
    MdInputChip.styles,
    css`
      :host {
        --md-input-chip-container-shape: 12px;
        --md-input-chip-icon-label-space: 4px;
        --md-input-chip-with-leading-icon-leading-space: 4px;
        --md-input-chip-with-trailing-icon-trailing-space: 4px;
        --md-input-chip-outline-color: var(
          --md-sys-color-outline-variant,
          #cac4d0
        );
      }
      :host([avatar]),
      :host([person]) {
        --md-input-chip-container-shape: 12px;
      }
      :host([dragged]) {
        position: relative;
        box-shadow: var(--m3e-sys-elevation-level2-shadow, 0 2px 6px #0002);
      }
      :host([dragged])::after {
        content: "";
        position: absolute;
        inset: 0;
        border-radius: inherit;
        background: var(--md-sys-color-on-surface, #1d1b20);
        opacity: 0.16;
        pointer-events: none;
        z-index: 2;
      }
    `,
  ];
  constructor() {
    super();
    this.dragged = false;
  }
  connectedCallback() {
    super.connectedCallback();
    this.addEventListener("keydown", this.removeOnDelete);
  }
  disconnectedCallback() {
    this.removeEventListener("keydown", this.removeOnDelete);
    super.disconnectedCallback();
  }
  removeOnDelete = (event) => {
    if (event.key !== "Backspace" && event.key !== "Delete") return;
    if (this.disabled) return;
    event.preventDefault();
    this.remove();
    emit(this, "remove", {});
  };
}
export class M3AssistChip extends MdAssistChip {
  static properties = {
    ...MdAssistChip.properties,
    ...chipDragged,
  };
  constructor() {
    super();
    this.dragged = false;
  }
  static styles = [
    MdAssistChip.styles,
    css`
      :host {
        --md-assist-chip-container-shape: 8px;
      }
      :host([dragged]) {
        position: relative;
        box-shadow: var(--m3e-sys-elevation-level2-shadow, 0 2px 6px #0002);
      }
      :host([dragged])::after {
        content: "";
        position: absolute;
        inset: 0;
        border-radius: inherit;
        background: var(--md-sys-color-on-surface, #1d1b20);
        opacity: 0.16;
        pointer-events: none;
        z-index: 2;
      }
    `,
  ];
}
export class M3SuggestionChip extends MdSuggestionChip {
  static properties = {
    ...MdSuggestionChip.properties,
    ...chipDragged,
  };
  constructor() {
    super();
    this.dragged = false;
  }
  static styles = [
    MdSuggestionChip.styles,
    css`
      :host {
        --md-suggestion-chip-container-shape: 8px;
      }
      :host([dragged]) {
        position: relative;
        box-shadow: var(--m3e-sys-elevation-level2-shadow, 0 2px 6px #0002);
      }
      :host([dragged])::after {
        content: "";
        position: absolute;
        inset: 0;
        border-radius: inherit;
        background: var(--md-sys-color-on-surface, #1d1b20);
        opacity: 0.16;
        pointer-events: none;
        z-index: 2;
      }
    `,
  ];
}
register("m3-filter-chip", M3FilterChip);
register("m3-input-chip", M3InputChip);
register("m3-assist-chip", M3AssistChip);
register("m3-suggestion-chip", M3SuggestionChip);
export class M3NavigationBar extends MdNavigationBar {
  static properties = {
    ...MdNavigationBar.properties,
    xr: { type: Boolean, reflect: true },
  };
  constructor() {
    super();
    this.xr = false;
  }
  static styles = [
    MdNavigationBar.styles,
    css`
      :host {
        --md-navigation-bar-container-height: 64px;
        --md-navigation-bar-container-elevation: 0;
        --md-navigation-bar-container-color: var(
          --md-sys-color-surface-container,
          #f3edf7
        );
      }
      :host([xr]) {
        border-radius: 36px;
        overflow: hidden;
        --md-navigation-bar-container-height: 72px;
      }
      :host([horizontal]) .md3-navigation-bar__tabs-slot-container {
        display: grid;
        grid-auto-flow: column;
        grid-auto-columns: 1fr;
        width: max-content;
        margin-inline: auto;
      }
      :host([horizontal]) ::slotted(*) {
        --m3-nav-item-direction: row;
        --m3-nav-item-height: 40px;
        --m3-nav-item-padding: 0 16px;
        --m3-nav-item-icon-box: 24px;
        --m3-nav-item-indicator-start: 0;
        --m3-nav-item-indicator-width: 100%;
        --m3-nav-item-indicator-height: 100%;
        --m3-nav-item-inline-padding: 12px;
      }
      @media (min-width: 600px) and (max-width: 839px) {
        :host([adaptive]) .md3-navigation-bar__tabs-slot-container {
          display: grid;
          grid-auto-flow: column;
          grid-auto-columns: 1fr;
          width: max-content;
          margin-inline: auto;
        }
        :host([adaptive]) ::slotted(*) {
          --m3-nav-item-direction: row;
          --m3-nav-item-height: 40px;
          --m3-nav-item-padding: 0 16px;
          --m3-nav-item-icon-box: 24px;
          --m3-nav-item-indicator-start: 0;
          --m3-nav-item-indicator-width: 100%;
          --m3-nav-item-indicator-height: 100%;
          --m3-nav-item-inline-padding: 12px;
        }
      }
    `,
  ];
}
export class M3NavigationTab extends MdNavigationTab {
  static styles = css`
    :host {
      display: flex;
      flex: 1 1 0;
      min-width: 0;
      -webkit-tap-highlight-color: transparent;
    }
    .md3-navigation-tab {
      display: flex;
      align-items: center;
      justify-content: center;
      box-sizing: border-box;
      width: 100%;
      height: 100%;
      min-width: 48px;
      min-height: 48px;
      margin: 0;
      padding: 0 var(--m3-nav-item-inline-padding, 0);
      border: 0;
      background: none;
      outline: none;
      cursor: pointer;
      color: inherit;
      font-family: var(
        --md-sys-typescale-label-medium-font,
        var(--md-ref-typeface-plain, inherit)
      );
      font-size: var(--md-sys-typescale-label-medium-size, 12px);
      line-height: var(--md-sys-typescale-label-medium-line-height, 16px);
      font-weight: var(--md-sys-typescale-label-medium-weight, 500);
      letter-spacing: var(--md-sys-typescale-label-medium-tracking, 0.5px);
      text-transform: inherit;
      -webkit-appearance: none;
      appearance: none;
    }
    .item {
      position: relative;
      display: flex;
      flex-direction: var(--m3-nav-item-direction, column);
      align-items: center;
      gap: 4px;
      box-sizing: border-box;
      height: var(--m3-nav-item-height, auto);
      padding: var(--m3-nav-item-padding, 0);
    }
    .indicator {
      position: absolute;
      inset-block-start: 0;
      inset-inline-start: var(--m3-nav-item-indicator-start, calc(50% - 28px));
      width: var(--m3-nav-item-indicator-width, 56px);
      height: var(--m3-nav-item-indicator-height, 32px);
      border-radius: var(--md-sys-shape-corner-full, 9999px);
      --md-focus-ring-shape: var(--md-sys-shape-corner-full, 9999px);
      --md-ripple-hover-color: var(
        --md-sys-color-on-secondary-container,
        #4a4458
      );
      --md-ripple-pressed-color: var(
        --md-sys-color-on-secondary-container,
        #4a4458
      );
      --md-ripple-hover-opacity: 0.08;
      --md-ripple-pressed-opacity: 0.1;
    }
    .indicator::before,
    .indicator::after {
      content: "";
      position: absolute;
      inset: 0;
      border-radius: inherit;
    }
    .indicator::before {
      background: var(--md-sys-color-secondary-container, #e8def8);
      opacity: 0;
      transform: scaleX(0.5);
      transition:
        opacity 100ms linear,
        transform 300ms cubic-bezier(0.2, 0, 0, 1);
    }
    .md3-navigation-tab--active .indicator::before {
      opacity: 1;
      transform: none;
    }
    .indicator::after {
      background: var(--md-sys-color-on-secondary-container, #4a4458);
      opacity: 0;
    }
    .md3-navigation-tab:focus-visible .indicator::after {
      opacity: 0.1;
    }
    .icon-box {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      flex: none;
      width: var(--m3-nav-item-icon-box, 56px);
      height: var(--m3-nav-item-icon-box, 32px);
    }
    .glyph {
      position: relative;
      display: flex;
      width: 24px;
      height: 24px;
    }
    md-badge {
      position: absolute;
      inset-block-start: -4px;
      inset-inline-start: 12px;
    }
    md-badge:not([value=""]) {
      inset-block-start: -3px;
      inset-inline-start: 10px;
    }
    .icon {
      position: relative;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 24px;
      height: 24px;
      font-size: 24px;
      fill: currentColor;
      color: var(--md-sys-color-on-surface-variant, #49454f);
    }
    .icon--active,
    .md3-navigation-tab--active .icon:not(.icon--active) {
      display: none;
    }
    .md3-navigation-tab--active .icon--active {
      display: inline-flex;
      color: var(--md-sys-color-on-secondary-container, #4a4458);
    }
    .label {
      position: relative;
      white-space: nowrap;
      color: var(--md-sys-color-on-surface-variant, #49454f);
    }
    .md3-navigation-tab--active .label {
      color: var(--md-sys-color-secondary, #625b71);
    }
    .md3-navigation-tab--hide-inactive-label:not(.md3-navigation-tab--active)
      .label {
      display: none;
    }
    .md3-navigation-tab:disabled {
      cursor: default;
      opacity: 0.38;
    }
    @media (prefers-reduced-motion: reduce) {
      .indicator::before {
        transition: none;
      }
    }
    @media (forced-colors: active) {
      .md3-navigation-tab--active .indicator::before {
        outline: 2px solid CanvasText;
      }
    }
  `;
  render() {
    const { ariaLabel } = this;
    return html`<button
      id="button"
      class="md3-navigation-tab ${classMap(this.getRenderClasses())}"
      role="tab"
      aria-selected="${this.active}"
      aria-label=${ariaLabel || nothing}
      tabindex="${this.active ? 0 : -1}"
      ?disabled=${this.disabled}
      @click="${this.handleClick}"
    >
      <span class="item">
        <span class="indicator" part="indicator">
          <md-ripple for="button" ?disabled=${this.disabled}></md-ripple>
          <md-focus-ring for="button" part="focus-ring"></md-focus-ring>
        </span>
        <span class="icon-box" aria-hidden="true">
          <span class="glyph">
            <span class="icon"><slot name="inactive-icon"></slot></span>
            <span class="icon icon--active"
              ><slot name="active-icon"></slot
            ></span>
            ${this.showBadge
              ? html`<md-badge value=${this.badgeValue || ""}></md-badge>`
              : nothing}
          </span>
        </span>
        ${this.label
          ? html`<span class="label" aria-hidden=${ariaLabel ? "true" : "false"}
              >${this.label}</span
            >`
          : nothing}
      </span>
    </button>`;
  }
}
register("m3-navigation-bar", M3NavigationBar);
register("m3-navigation-tab", M3NavigationTab);
export class M3Dialog extends MdDialog {
  static properties = {
    fullScreen: { type: Boolean, attribute: "full-screen", reflect: true },
    type: { type: String, reflect: true },
    xr: { type: Boolean, reflect: true },
  };
  constructor() {
    super();
    this.fullScreen = false;
    this.type = "basic";
    this.xr = false;
  }
  updated(changed) {
    super.updated?.(changed);
    this.syncClose();
  }
  syncClose() {
    const headline = this.renderRoot?.querySelector(".headline");
    if (!headline) return;
    let close = headline.querySelector(".m3-dialog-close");
    if (!this.fullScreen) {
      close?.remove();
      return;
    }
    if (close) return;
    close = this.ownerDocument.createElement("button");
    close.className = "m3-dialog-close";
    close.type = "button";
    close.setAttribute("aria-label", "Close");
    const icon = this.ownerDocument.createElement("m3-icon");
    icon.name = "close";
    close.append(icon);
    close.addEventListener("click", () => this.close());
    headline.append(close);
  }
  static styles = [
    MdDialog.styles,
    css`
      :host([type="list"]),
      :host([type="scrollable-list"]) {
        --md-dialog-container-shape: 28px;
        min-inline-size: min(312px, calc(100vw - 32px));
        max-inline-size: min(312px, calc(100vw - 32px));
      }
      :host([type="list"]) {
        min-block-size: 434px;
      }
      :host([type="scrollable-list"]) {
        min-block-size: 474px;
      }
      :host([type="list"]) ::slotted([slot="content"]),
      :host([type="scrollable-list"]) ::slotted([slot="content"]) {
        padding-inline: 0;
      }
      :host([type="scrollable-list"]) .scroller,
      :host([type="scrollable-list"]) .content {
        overflow: auto;
        max-block-size: 360px;
      }
      :host([xr]) {
        --md-dialog-container-shape: 36px;
      }
      :host([full-screen]) {
        --md-dialog-container-shape: 0;
        --md-dialog-container-color: var(
          --md-sys-color-surface-container-high,
          #ece6f0
        );
        max-width: 100%;
        max-height: 100%;
        width: 100vw;
        height: 100dvh;
        margin: 0;
      }
      :host([full-screen]) dialog {
        inset: 0;
        width: 100vw;
        height: 100dvh;
        max-width: 100%;
        max-height: 100%;
      }
      :host([full-screen]) .header,
      :host([full-screen]) .headline {
        min-height: 56px;
        height: 56px;
      }
      :host([full-screen]) .headline {
        display: flex;
        flex-direction: row;
        align-items: center;
        gap: 8px;
        padding-inline: 8px 4px;
      }
      :host([full-screen]) .headline h2 {
        flex: 1;
        min-height: 56px;
      }
      :host([full-screen]) ::slotted([slot="headline"]) {
        padding: 0 8px 0 16px;
        min-height: 56px;
        align-items: center;
      }
      .m3-dialog-close {
        display: grid;
        place-items: center;
        width: 48px;
        height: 48px;
        margin-inline-start: auto;
        border: 0;
        border-radius: 50%;
        background: transparent;
        color: inherit;
        cursor: pointer;
      }
      :host([full-screen]) .container {
        border-radius: 0;
      }
      @media (min-width: 600px) {
        :host([full-screen]) {
          width: min(560px, calc(100vw - 48px));
          height: min(560px, calc(100dvh - 48px));
          margin: auto;
          --md-dialog-container-shape: 28px;
        }
        :host([full-screen]) dialog {
          width: min(560px, calc(100vw - 48px));
          height: min(560px, calc(100dvh - 48px));
          max-width: 560px;
        }
        :host([full-screen]) .container {
          border-radius: 28px;
        }
      }
    `,
  ];
}
register("m3-dialog", M3Dialog);

const cardStates = css`
  :host {
    padding: 16px;
    overflow: hidden;
    outline: none;
    color: var(--md-sys-color-on-surface);
    --_base-elevation: 0;
    --_hover-elevation: 1;
    --_drag-elevation: 3;
  }
  ::slotted(img),
  ::slotted(picture),
  ::slotted(video),
  ::slotted([slot="media"]),
  ::slotted(.media),
  ::slotted(.sample-photo) {
    display: block;
    box-sizing: border-box;
    inline-size: calc(100% + 32px);
    max-inline-size: none;
    margin-inline: -16px;
  }
  ::slotted(img:first-child),
  ::slotted(picture:first-child),
  ::slotted(video:first-child),
  ::slotted([slot="media"]:first-child),
  ::slotted(.media:first-child),
  ::slotted(.sample-photo:first-child) {
    margin-block-start: -16px;
  }
  ::slotted(img:last-child),
  ::slotted(picture:last-child),
  ::slotted(video:last-child),
  ::slotted([slot="media"]:last-child),
  ::slotted(.media:last-child),
  ::slotted(.sample-photo:last-child) {
    margin-block-end: -16px;
  }
  :host([orientation="horizontal"]) {
    flex-direction: row;
    align-items: stretch;
    padding: 0;
    min-block-size: 80px;
  }
  :host([orientation="horizontal"]) ::slotted(:is(img, picture, video, [slot="media"], .media, .sample-photo)) {
    flex: none;
    inline-size: 80px;
    block-size: auto;
    min-block-size: 80px;
    margin: 0;
    border-radius: 0;
    object-fit: cover;
  }
  :host([orientation="horizontal"]) ::slotted(:not(img, picture, video, [slot="media"], .media, .sample-photo)) {
    flex: 1;
    min-inline-size: 0;
    padding: 16px;
    align-self: center;
  }
  :host([interactive]:not([disabled])) {
    cursor: pointer;
  }
  :host([interactive]) .background::after {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
    background: var(--md-sys-color-on-surface);
    opacity: 0;
    pointer-events: none;
    transition: opacity var(--m3e-sys-motion-spring-fast-effects-duration)
      var(--m3e-sys-motion-spring-fast-effects-easing);
  }
  :host([interactive]:not([disabled]):hover) {
    --_container-elevation: var(--_hover-elevation);
  }
  :host([interactive]:not([disabled]):hover) .background::after {
    opacity: 0.08;
  }
  :host([interactive]:not([disabled]):focus-visible),
  :host([interactive]:not([disabled]):active) {
    --_container-elevation: var(--_base-elevation);
  }
  :host([interactive][focus-indication="layer"]:not([disabled]):focus-visible) .background::after,
  :host([interactive]:not([disabled]):active) .background::after {
    opacity: 0.1;
  }
  :host([interactive]:not([disabled])[dragged]) {
    --_container-elevation: var(--_drag-elevation);
  }
  :host([interactive]:not([disabled])[dragged]) .background::after {
    opacity: 0.16;
  }
  :host([interactive]:not([disabled]):not([focus-indication="layer"]):focus-visible) .background::before {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
    box-shadow: inset 0 0 0 2px var(--md-sys-color-secondary),
      inset 0 0 0 4px var(--md-sys-color-surface-container-lowest);
    pointer-events: none;
  }
  :host([disabled]) {
    color: color-mix(in srgb, var(--md-sys-color-on-surface) 38%, transparent);
    pointer-events: none;
  }
  @media (prefers-reduced-motion: reduce) {
    .background::after { transition: none; }
  }
`;

function syncCard(card) {
  if (!card.interactive) {
    if (card.tabIndex === 0) card.removeAttribute("tabindex");
    return;
  }
  card.tabIndex = card.disabled ? -1 : 0;
  if (!card.hasAttribute("role")) card.setAttribute("role", "button");
  if (card.disabled) card.setAttribute("aria-disabled", "true");
  else card.removeAttribute("aria-disabled");
}

function bindCard(card) {
  card.addEventListener("keydown", (event) => {
    if (!card.interactive || card.disabled) return;
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    card.click();
  });
}

export class M3FilledCard extends MdFilledCard {
  static properties = {
    interactive: { type: Boolean, reflect: true },
    disabled: { type: Boolean, reflect: true },
  };
  static styles = [
    MdFilledCard.styles,
    cardStates,
    css`
      :host([disabled]) {
        --_container-color: color-mix(in srgb,
          var(--md-sys-color-surface-variant) 38%,
          var(--md-filled-card-container-color, var(--md-sys-color-surface-container-highest)));
      }
    `,
  ];
  constructor() {
    super();
    this.interactive = false;
    this.disabled = false;
    bindCard(this);
  }
  updated() {
    syncCard(this);
  }
}
export class M3OutlinedCard extends MdOutlinedCard {
  static properties = {
    interactive: { type: Boolean, reflect: true },
    disabled: { type: Boolean, reflect: true },
  };
  static styles = [
    MdOutlinedCard.styles,
    cardStates,
    css`
      :host([disabled]) {
        --_outline-color: color-mix(in srgb, var(--md-sys-color-outline) 12%, transparent);
      }
    `,
  ];
  constructor() {
    super();
    this.interactive = false;
    this.disabled = false;
    bindCard(this);
  }
  updated() {
    syncCard(this);
  }
}
export class M3ElevatedCard extends MdElevatedCard {
  static properties = {
    interactive: { type: Boolean, reflect: true },
    disabled: { type: Boolean, reflect: true },
  };
  static styles = [
    MdElevatedCard.styles,
    cardStates,
    css`
      :host {
        --_base-elevation: 1;
        --_hover-elevation: 2;
        --_drag-elevation: 4;
      }
      :host([disabled]) {
        --_container-color: var(--md-sys-color-surface);
      }
    `,
  ];
  constructor() {
    super();
    this.interactive = false;
    this.disabled = false;
    bindCard(this);
  }
  updated() {
    syncCard(this);
  }
}
register("m3-filled-card", M3FilledCard);
register("m3-outlined-card", M3OutlinedCard);
register("m3-elevated-card", M3ElevatedCard);

export class M3Divider extends MdDivider {
  static properties = {
    vertical: { type: Boolean, reflect: true },
    middle: { type: Boolean, reflect: true },
    subhead: { type: String },
  };
  constructor() {
    super();
    this.vertical = false;
    this.middle = false;
    this.subhead = "";
  }
  updated(changed) {
    super.updated?.(changed);
    this.toggleAttribute("has-subhead", Boolean(this.subhead));
  }
  render() {
    return this.subhead
      ? html`<span class="subhead">${this.subhead}</span>`
      : "";
  }
  static styles = [
    MdDivider.styles,
    css`
      :host {
        margin-block: 8px;
      }
      :host([has-subhead]) {
        display: flex;
        flex-direction: column;
        align-items: stretch;
        gap: 4px;
        height: auto;
        min-height: 25px;
        color: var(--md-sys-color-on-surface-variant, #49454f);
      }
      :host([has-subhead])::before {
        order: 2;
        height: var(--md-divider-thickness, 1px);
      }
      .subhead {
        padding-inline: 16px;
        font-size: 14px;
        line-height: 20px;
        font-weight: 500;
      }
      :host([inset]) {
        padding-inline-start: 16px;
        padding-inline-end: 0;
      }
      :host([middle]),
      :host([inset][inset-end]) {
        padding-inline: 16px;
      }
      :host([vertical]) {
        display: inline-flex;
        width: var(--md-divider-thickness, 1px);
        height: 100%;
        min-height: 24px;
        margin-block: 0;
        margin-inline: 8px;
      }
      :host([vertical][inset]) {
        padding-inline: 0;
        padding-block-start: 16px;
        padding-block-end: 0;
      }
    `,
  ];
}
register("m3-divider", M3Divider);

export class M3Badge extends LitElement {
  static properties = {
    value: { type: String },
  };
  static styles = css`
    :host {
      --_anchor: var(--m3-badge-anchor-size, 24px);
      display: inline-flex;
      position: relative;
    }
    .badge {
      position: absolute;
      inset-block-start: calc(50% - var(--_anchor) / 2);
      inset-inline-start: calc(50% + var(--_anchor) / 2 - 6px);
      width: 6px;
      height: 6px;
      border-radius: 999px;
      background: var(--md-sys-color-error);
      pointer-events: none;
    }
    .badge[data-content] {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      inset-inline-start: calc(50% + var(--_anchor) / 2 - 12px);
      inset-block-start: calc(50% - var(--_anchor) / 2 - 2px);
      box-sizing: border-box;
      height: 16px;
      width: max-content;
      min-width: 16px;
      padding-inline: 4px;
      color: var(--md-sys-color-on-error);
      font-family: var(--md-ref-typeface-plain);
      font-size: 11px;
      line-height: 16px;
      font-weight: 500;
    }
  `;
  constructor() {
    super();
    this.value = "";
  }
  get displayValue() {
    const raw = String(this.value ?? "").trim();
    if (!raw) return "";
    const numeric = Number(raw);
    if (Number.isFinite(numeric) && numeric > 999) return "999+";
    return raw.length > 4 ? raw.slice(0, 4) : raw;
  }
  render() {
    return html`<slot></slot>
      <span class="badge" ?data-content=${Boolean(this.displayValue)} aria-hidden=${!this.displayValue}>${this.displayValue}</span>`;
  }
}
register("m3-badge", M3Badge);
