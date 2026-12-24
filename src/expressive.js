import { LitElement, html, css, unsafeCSS } from "lit";
import { base, register, emit } from "./shared.js";
import { buttonSizes, M3Button } from "./actions.js";
import {
  buttonGroupWidths,
  buttonGroupVisibleCount,
  SpringAnimatable,
  fabMenuItemVisible,
} from "@kyralabs/m3e-motion";
import { attachRipple } from "@kyralabs/m3e-elements/base.js";
import "@material/web/fab/fab.js";
import "@material/web/menu/menu.js";
import "@material/web/menu/menu-item.js";
import "@kyralabs/m3e-elements/loading-indicator.js";
import { loadingStyles } from "./generated/reference-styles.js";
import "./icon.js";

export class M3ButtonGroup extends LitElement {
  static properties = {
    connected: { type: Boolean, reflect: true },
    selection: { type: String },
    required: { type: Boolean },
    label: { type: String },
    size: { type: String, reflect: true },
    shape: { type: String, reflect: true },
    overflow: { type: Boolean, reflect: true },
    overflowItems: { state: true },
  };
  static styles = [
    base,
    buttonSizes,
    css`
      :host {
        display: inline-flex;
        max-inline-size: 100%;
        --_group-gap: var(--m3e-comp-button-group-small-between-space, 12px);
        --_inner: var(
          --m3e-comp-connected-button-group-small-inner-corner-corner-size,
          8px
        );
        --_pressed: var(
          --m3e-comp-connected-button-group-small-inner-corner-corner-size-pressed,
          4px
        );
        --_outer: calc(var(--m3-button-height) / 2);
      }
      :host([size="xs"]) {
        --_group-gap: var(--m3e-comp-button-group-x-small-between-space, 18px);
        --_inner: var(
          --m3e-comp-connected-button-group-x-small-inner-corner-corner-size,
          8px
        );
        --_pressed: var(
          --m3e-comp-connected-button-group-x-small-inner-corner-corner-size-pressed,
          4px
        );
      }
      :host([size="m"]) {
        --_group-gap: var(--m3e-comp-button-group-medium-between-space, 8px);
      }
      :host([size="l"]) {
        --_group-gap: var(--m3e-comp-button-group-large-between-space, 8px);
        --_inner: var(
          --m3e-comp-connected-button-group-large-inner-corner-corner-size,
          16px
        );
        --_pressed: var(
          --m3e-comp-connected-button-group-large-inner-corner-corner-size-pressed,
          12px
        );
      }
      :host([size="xl"]) {
        --_group-gap: var(--m3e-comp-button-group-x-large-between-space, 8px);
        --_inner: var(
          --m3e-comp-connected-button-group-x-large-inner-corner-corner-size,
          20px
        );
        --_pressed: var(
          --m3e-comp-connected-button-group-x-large-inner-corner-corner-size-pressed,
          16px
        );
      }
      :host([shape="square"]) {
        --_outer: var(--_inner);
      }
      :host([overflow]) {
        display: flex;
        width: 100%;
      }
      :host([overflow]) .group {
        width: 100%;
      }
      ::slotted([data-group-overflow]) {
        display: none !important;
      }
      .group {
        display: flex;
        align-items: center;
        gap: var(--_group-gap);
        flex-wrap: nowrap;
        max-inline-size: 100%;
      }
      :host([connected]) .group {
        display: grid;
        grid-auto-flow: column;
        grid-auto-columns: 1fr;
        max-inline-size: 100%;
        gap: var(--m3e-comp-connected-button-group-small-between-space, 2px);
      }
      :host([connected]) ::slotted(*) {
        --_start: var(--_inner);
        --_end: var(--_inner);
        --m3-button-radius: var(--_start) var(--_end) var(--_end) var(--_start);
      }
      :host([connected]) ::slotted(:first-child) {
        --_start: var(--_outer);
      }
      :host([connected]) ::slotted(:last-child) {
        --_end: var(--_outer);
      }
      :host([connected]) ::slotted([aria-pressed="true"]),
      :host([connected]) ::slotted([selected]) {
        --_start: calc(var(--m3-button-height) / 2);
        --_end: calc(var(--m3-button-height) / 2);
      }
      :host([connected]) ::slotted(:active),
      :host([connected]) ::slotted([data-pressed]) {
        --_start: var(--_pressed);
        --_end: var(--_pressed);
      }
      :host([connected]) ::slotted(:first-child:active),
      :host([connected]) ::slotted(:first-child[data-pressed]) {
        --_start: var(--_outer);
      }
      :host([connected]) ::slotted(:last-child:active),
      :host([connected]) ::slotted(:last-child[data-pressed]) {
        --_end: var(--_outer);
      }
      :host([connected]) ::slotted(button) {
        border-radius: var(--m3-button-radius);
        inline-size: 100%;
      }
      :host([connected]) ::slotted(m3-button),
      :host([connected]) ::slotted(m3-icon-button) {
        --m3-group-button-inline-size: 100%;
        min-inline-size: 0;
      }
      :host(:dir(rtl)[connected]) ::slotted(*) {
        --m3-button-radius: var(--_end) var(--_start) var(--_start) var(--_end);
      }
    `,
  ];
  constructor() {
    super();
    this.selection = "none";
    this.required = false;
    this.label = "Button group";
    this.size = "s";
    this.shape = "round";
    this.overflow = false;
    this.overflowItems = [];
  }
  connectedCallback() {
    super.connectedCallback();
    this.groupAbort = new AbortController();
    this.rippleButtons = new WeakSet();
    const signal = this.groupAbort.signal;
    const release = () => this.animatePress(-1);
    for (const event of ["pointerup", "pointercancel", "keyup"])
      this.ownerDocument.addEventListener(event, release, { signal });
    this.updateComplete.then(() => {
      if (!this.isConnected) return;
      this.groupObserver = new ResizeObserver(() => this.measureOverflow());
      this.groupObserver.observe(this);
      this.measureOverflow();
    });
  }
  disconnectedCallback() {
    this.groupAbort?.abort();
    this.groupObserver?.disconnect();
    this.buttons.forEach((button) =>
      button.removeAttribute("data-group-overflow"),
    );
    this.clearPress();
    super.disconnectedCallback();
  }
  get buttons() {
    return Array.from(this.children).filter(
      (element) =>
        element instanceof HTMLButtonElement ||
        element instanceof M3Button ||
        element.localName === "m3-icon-button",
    );
  }
  isPressed(button) {
    return button instanceof M3Button
      ? button.selected
      : button.getAttribute("aria-pressed") === "true";
  }
  setPressed(button, pressed) {
    if (button instanceof M3Button) {
      button.toggle = true;
      button.selected = pressed;
    } else {
      button.setAttribute("aria-pressed", String(pressed));
    }
  }
  updated(changed) {
    this.syncButtons();
    if (
      changed.has("overflow") ||
      changed.has("size") ||
      changed.has("connected")
    )
      this.updateComplete.then(() => this.measureOverflow());
  }
  measureOverflow() {
    const buttons = this.buttons.filter((button) => !button.hidden);
    buttons.forEach((button) => button.removeAttribute("data-group-overflow"));
    let hidden = [];
    if (this.overflow && buttons.length) {
      const room = this.clientWidth;
      const group = this.renderRoot.querySelector(".group");
      const gap = parseFloat(getComputedStyle(group).gap) || 0;
      const widths = buttons.map(
        (button) => button.getBoundingClientRect().width,
      );
      const more = 48;
      const count = buttonGroupVisibleCount(widths, gap, room, more);
      hidden = buttons.slice(count);
      hidden.forEach((button) =>
        button.setAttribute("data-group-overflow", ""),
      );
    }
    if (
      hidden.length !== this.overflowItems.length ||
      hidden.some((button, index) => button !== this.overflowItems[index])
    )
      this.overflowItems = hidden;
  }
  clickOverflow(button) {
    const inner = button.shadowRoot?.querySelector("button");
    if (inner) inner.click();
    else button.click();
  }
  syncButtons() {
    const buttons = this.buttons;
    for (const button of buttons) {
      if (button instanceof M3Button) {
        button.size = this.size;
        button.shape = this.shape;
        button.toggleAttribute("data-group-connected", Boolean(this.connected));
      } else {
        button.classList.add("m3e-button");
        if (
          !Array.from(button.classList).some((name) =>
            /^m3e-button--(filled|tonal|outlined|elevated|text)$/.test(name),
          )
        )
          button.classList.add("m3e-button--tonal");
        for (const size of ["xs", "s", "m", "l", "xl"])
          button.classList.toggle(
            `m3e-button--size-${size}`,
            size === this.size,
          );
        button.classList.toggle("m3e-button--square", this.shape === "square");
        if (this.rippleButtons && !this.rippleButtons.has(button)) {
          this.rippleButtons.add(button);
          attachRipple(button, this.groupAbort.signal);
        }
      }
    }
    if (!["single", "multiple"].includes(this.selection)) return;
    let selected = buttons.filter((button) => this.isPressed(button));
    if (this.selection === "single") selected = selected.slice(0, 1);
    if (this.required && !selected.length)
      selected = buttons.filter((button) => !button.disabled).slice(0, 1);
    for (const button of buttons)
      this.setPressed(button, selected.includes(button));
  }
  handleClick(event) {
    const button = event
      .composedPath()
      .find((node) => this.buttons.includes(node));
    if (
      !button ||
      button instanceof M3Button ||
      button.disabled ||
      !["single", "multiple"].includes(this.selection)
    )
      return;
    const selected = this.buttons.filter((item) => this.isPressed(item));
    const pressed = selected.includes(button);
    if (pressed && this.required && selected.length === 1) return;
    if (this.selection === "single")
      for (const item of selected) this.setPressed(item, false);
    this.setPressed(button, !pressed);
    this.selectionChanged();
  }
  handleToggle(event) {
    const button = event
      .composedPath()
      .find((node) => this.buttons.includes(node));
    if (
      !(button instanceof M3Button) ||
      !["single", "multiple"].includes(this.selection)
    )
      return;
    event.stopPropagation();
    if (button.selected && this.selection === "single") {
      for (const item of this.buttons)
        if (item !== button) this.setPressed(item, false);
    } else if (
      this.required &&
      !this.buttons.some((item) => this.isPressed(item))
    ) {
      this.setPressed(button, true);
      return;
    }
    this.selectionChanged();
  }
  clearPress() {
    cancelAnimationFrame(this.pressFrame);
    this.pressItems?.forEach(({ button, inlineSize, minInlineSize }) => {
      button.style.inlineSize = inlineSize;
      button.style.minInlineSize = minInlineSize;
      button.style.removeProperty("--m3-group-button-inline-size");
      button.removeAttribute("data-group-sizing");
    });
    this.pressItems = null;
    this.pressSpring = null;
  }
  handleKeydown(event) {
    const buttons = this.buttons.filter(
      (button) =>
        !button.disabled &&
        !button.hidden &&
        !button.hasAttribute("data-group-overflow"),
    );
    const current = buttons.findIndex((button) =>
      event.composedPath().includes(button),
    );
    const rtl = getComputedStyle(this).direction === "rtl";
    const delta =
      event.key === "ArrowRight"
        ? rtl
          ? -1
          : 1
        : event.key === "ArrowLeft"
          ? rtl
            ? 1
            : -1
          : 0;
    if (current >= 0 && (delta || ["Home", "End"].includes(event.key))) {
      event.preventDefault();
      const index =
        event.key === "Home"
          ? 0
          : event.key === "End"
            ? buttons.length - 1
            : (current + delta + buttons.length) % buttons.length;
      buttons[index].focus();
      return;
    }
    this.press(event);
  }
  press(event) {
    if (
      this.connected ||
      this.overflow ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    if (event.type === "keydown" && !["Enter", " "].includes(event.key)) return;
    const index = this.buttons.findIndex((button) =>
      event.composedPath().includes(button),
    );
    if (index < 0 || this.buttons[index].disabled) return;
    this.animatePress(index);
  }
  animatePress(index) {
    if (index < 0 && !this.pressItems) return;
    if (index >= 0) {
      this.clearPress();
      const items = this.buttons.filter(
        (button) =>
          !button.hidden && !button.hasAttribute("data-group-overflow"),
      );
      if (
        new Set(
          items.map((button) => Math.round(button.getBoundingClientRect().top)),
        ).size > 1
      )
        return;
      this.pressItems = items.map((button) => ({
        button,
        width: button.getBoundingClientRect().width,
        compressionLimit: parseFloat(
          getComputedStyle(
            button instanceof M3Button
              ? button.shadowRoot.querySelector("button")
              : button,
          ).paddingInlineEnd,
        ),
        inlineSize: button.style.inlineSize,
        minInlineSize: button.style.minInlineSize,
      }));
      this.pressIndex = index;
      this.pressSpring = new SpringAnimatable(0, 0.001);
    }
    cancelAnimationFrame(this.pressFrame);
    const spring = this.pressSpring;
    const settings = { stiffness: 800, dampingRatio: 0.6 };
    spring.animateTo(index < 0 ? 0 : 1, settings, performance.now());
    const tick = (time) => {
      const value = spring.sample(time);
      const widths = buttonGroupWidths(
        this.pressItems,
        this.pressItems.map((_, i) => (i === this.pressIndex ? value : 0)),
        0.15,
      );
      this.pressItems.forEach(({ button }, i) => {
        button.style.inlineSize = `${widths[i]}px`;
        button.style.minInlineSize = "0";
        if (button instanceof M3Button) {
          button.setAttribute("data-group-sizing", "");
          button.style.setProperty("--m3-group-button-inline-size", "100%");
        }
      });
      if (spring.isRunning) this.pressFrame = requestAnimationFrame(tick);
      else if (index < 0) this.clearPress();
    };
    this.pressFrame = requestAnimationFrame(tick);
  }
  selectionChanged() {
    emit(this, "change", {
      values: this.buttons
        .filter((item) => this.isPressed(item))
        .map((item) => item.value || item.textContent.trim()),
    });
  }
  render() {
    return html`<div
      class="group"
      role="group"
      aria-label=${this.label}
      @click=${this.handleClick}
      @pointerdown=${this.press}
      @keydown=${this.handleKeydown}
      @change=${this.handleToggle}
    >
      <slot
        @slotchange=${() => {
          this.syncButtons();
          this.measureOverflow();
        }}
      ></slot>
      ${this.overflowItems.length
        ? html`<m3-icon-button
              id="group-more"
              variant="filled"
              label="More options"
              @click=${() =>
                (this.renderRoot.querySelector("md-menu").open = true)}
              ><m3-icon name="more_vert"></m3-icon></m3-icon-button
            ><md-menu anchor="group-more"
              >${this.overflowItems.map(
                (button) =>
                  html`<md-menu-item
                    @click=${() => this.clickOverflow(button)}
                    ?disabled=${button.disabled}
                    >${button.label ||
                    button.textContent.trim() ||
                    button.value ||
                    "Action"}</md-menu-item
                  >`,
              )}</md-menu
            >`
        : ""}
    </div>`;
  }
}
register("m3-button-group", M3ButtonGroup);

export class M3FabMenu extends LitElement {
  static properties = {
    open: { type: Boolean, reflect: true },
    menuVisible: { state: true },
    label: { type: String },
    variant: { type: String, reflect: true },
    size: { type: String, reflect: true },
  };
  static styles = [
    base,
    css`
      :host {
        display: inline-block;
        position: relative;
      }
      .actions {
        position: absolute;
        inset-block-end: calc(100% + var(--m3e-comp-fab-menu-baseline-close-button-between-space, 8px));
        inset-inline-end: 0;
        z-index: 5;
        width: max-content;
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        gap: var(--m3e-comp-fab-menu-baseline-list-item-between-space, 4px);
      }
      :host {
        margin: 0 16px 16px;
        --_toggle-size: 56px;
        --_toggle-radius: 16px;
        --_toggle-icon: 24px;
        --_menu-container: var(--md-sys-color-primary-container);
        --_menu-content: var(--md-sys-color-on-primary-container);
        --_menu-checked: var(--md-sys-color-primary);
        --_menu-checked-content: var(--md-sys-color-on-primary);
        --_menu-progress: 0;
      }
      :host([size="m"]), :host([size="medium"]) {
        --_toggle-size: 80px;
        --_toggle-radius: 20px;
        --_toggle-icon: 28px;
      }
      :host([size="l"]), :host([size="large"]) {
        --_toggle-size: 96px;
        --_toggle-radius: 28px;
        --_toggle-icon: 36px;
      }
      :host([variant="secondary"]) {
        --_menu-container: var(--md-sys-color-secondary-container);
        --_menu-content: var(--md-sys-color-on-secondary-container);
        --_menu-checked: var(--md-sys-color-secondary);
        --_menu-checked-content: var(--md-sys-color-on-secondary);
      }
      :host([variant="tertiary"]) {
        --_menu-container: var(--md-sys-color-tertiary-container);
        --_menu-content: var(--md-sys-color-on-tertiary-container);
        --_menu-checked: var(--md-sys-color-tertiary);
        --_menu-checked-content: var(--md-sys-color-on-tertiary);
      }
      .actions {
        transform-origin: bottom right;
        opacity: 1;
        scale: 1;
        transition:
          opacity var(--m3e-sys-motion-spring-fast-effects-duration, 150ms)
            var(--m3e-sys-motion-spring-fast-effects-easing, ease),
          scale var(--m3e-sys-motion-spring-default-spatial-duration, 350ms)
            var(--m3e-sys-motion-spring-default-spatial-easing, ease),
          display var(--m3e-sys-motion-spring-fast-effects-duration, 150ms)
            allow-discrete;
      }
      .actions[hidden] {
        display: none;
        opacity: 0;
        scale: 1;
        pointer-events: none;
      }
      @starting-style {
        .actions:not([hidden]) {
          opacity: 1;
          scale: 1;
        }
      }
      ::slotted(button[data-fab-animating]) {
        clip-path: inset(0 0 0 var(--_fab-item-inset, 0%) round 28px);
        opacity: var(--_fab-item-opacity, 1);
        pointer-events: var(--_fab-item-events, auto);
      }
      :host(:dir(rtl)) ::slotted(button[data-fab-animating]) {
        clip-path: inset(0 var(--_fab-item-inset, 0%) 0 0 round 28px);
      }
      @media (prefers-reduced-motion: reduce) {
        .actions,
        .close {
          transition: none;
        }
      }
      ::slotted(button) {
        display: inline-flex;
        align-items: center;
        justify-content: flex-start;
        gap: 8px;
        font: inherit;
        font-size: 16px;
        font-weight: 500;
        border: 0;
        min-height: 56px;
        min-width: 56px;
        padding: 16px 24px;
        border-radius: 28px;
        background: var(--_menu-container);
        color: var(--_menu-content);
        cursor: pointer;
        box-shadow: var(--m3e-comp-fab-menu-baseline-list-item-container-shadow);
      }
      ::slotted(button:hover:not(:disabled)), .close:hover {
        background-image: linear-gradient(color-mix(in srgb, currentColor 8%, transparent), color-mix(in srgb, currentColor 8%, transparent));
      }
      ::slotted(button:active:not(:disabled)), .close:active {
        background-image: linear-gradient(color-mix(in srgb, currentColor 10%, transparent), color-mix(in srgb, currentColor 10%, transparent));
      }
      ::slotted(button:focus-visible), .close:focus-visible {
        outline: 3px solid var(--md-sys-color-secondary);
        outline-offset: 2px;
      }
      ::slotted(button:disabled) {
        opacity: 0.38;
        cursor: default;
      }
      .close {
        --_clamped-progress: clamp(0, var(--_menu-progress), 1);
        --m3-icon-size: calc(var(--_toggle-icon) + (20px - var(--_toggle-icon)) * var(--_menu-progress));
        display: grid;
        place-items: center;
        width: calc(var(--_toggle-size) + (56px - var(--_toggle-size)) * var(--_menu-progress));
        height: calc(var(--_toggle-size) + (56px - var(--_toggle-size)) * var(--_menu-progress));
        border: 0;
        padding: 0;
        border-radius: calc(var(--_toggle-radius) + (28px - var(--_toggle-radius)) * var(--_menu-progress));
        background: color-mix(in srgb, var(--_menu-container), var(--_menu-checked) calc(var(--_clamped-progress) * 100%));
        color: color-mix(in srgb, var(--_menu-content), var(--_menu-checked-content) calc(var(--_clamped-progress) * 100%));
        cursor: pointer;
        box-shadow: var(--m3e-comp-fab-menu-baseline-close-button-container-shadow);
      }
      .close m3-icon {
        grid-area: 1 / 1;
      }
      .close .open-icon {
        opacity: calc(1 - round(nearest, var(--_clamped-progress), 1));
      }
      .close .close-icon {
        opacity: round(nearest, var(--_clamped-progress), 1);
      }
    `,
  ];
  constructor() {
    super();
    this.open = false;
    this.menuVisible = false;
    this.label = "More actions";
    this.variant = "primary";
    this.size = "s";
    this.stagger = new SpringAnimatable(0, 1);
    this.toggleProgress = new SpringAnimatable(0);
    this.itemMotion = new Map();
    this.outside = (event) => {
      if (this.open && !event.composedPath().includes(this)) this.open = false;
    };
  }
  connectedCallback() {
    super.connectedCallback();
    this.ownerDocument.addEventListener("pointerdown", this.outside);
  }
  disconnectedCallback() {
    this.ownerDocument.removeEventListener("pointerdown", this.outside);
    cancelAnimationFrame(this.menuFrame);
    this.itemMotion.clear();
    super.disconnectedCallback();
  }
  get items() {
    return Array.from(this.querySelectorAll("button")).filter(
      (button) => !button.disabled,
    );
  }
  syncItems() {
    for (const button of this.querySelectorAll("button")) {
      button.setAttribute("role", "menuitem");
      if (!button.querySelector("m3-icon, [slot='icon']")) {
        const icon = this.ownerDocument.createElement("m3-icon");
        icon.name = "arrow_outward";
        icon.setAttribute("aria-hidden", "true");
        button.prepend(icon);
      }
    }
  }
  updated(changed) {
    this.syncItems();
    if (changed.has("open")) {
      this.animateItems();
      if (this.open) this.updateComplete.then(() => { if (this.open) this.items[0]?.focus(); });
    }
  }
  animateItems() {
    cancelAnimationFrame(this.menuFrame);
    if (this.open) this.menuVisible = true;
    const style = getComputedStyle(this);
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const readSpring = (name) => {
      const token = "--m3e-comp-fab-menu-defaults-" + name;
      const dampingRatio = parseFloat(style.getPropertyValue(token + "-damping-ratio"));
      const stiffness = parseFloat(style.getPropertyValue(token + "-stiffness"));
      return reduced ? null : {
        dampingRatio: Number.isFinite(dampingRatio) ? dampingRatio : 1,
        stiffness: Number.isFinite(stiffness) ? stiffness : 800,
      };
    };
    const items = Array.from(this.querySelectorAll("button"));
    const now = performance.now();
    for (const item of this.itemMotion.keys()) {
      if (!items.includes(item)) this.itemMotion.delete(item);
    }
    for (const item of items) {
      if (!this.itemMotion.has(item)) this.itemMotion.set(item, {
        width: new SpringAnimatable(0), alpha: new SpringAnimatable(0), visible: false,
      });
    }
    this.stagger.animateTo(this.open ? items.length : 0, readSpring("stagger"), now);
    this.toggleProgress.animateTo(this.open ? 1 : 0, readSpring("toggle-progress"), now);
    const draw = (time) => {
      const stagger = this.stagger.sample(time);
      const progress = this.toggleProgress.sample(time);
      this.style.setProperty("--_menu-progress", String(progress));
      let running = this.stagger.isRunning || this.toggleProgress.isRunning;
      for (const [index, item] of items.entries()) {
        const record = this.itemMotion.get(item);
        const visible = fabMenuItemVisible(index, items.length, stagger);
        if (visible !== record.visible) {
          record.visible = visible;
          record.width.animateTo(visible ? 1 : 0, readSpring("item-width"), time);
          record.alpha.animateTo(visible ? 1 : 0, readSpring("item-opacity"), time);
        }
        const width = Math.min(1, Math.max(0, record.width.sample(time)));
        const alpha = Math.min(1, Math.max(0, record.alpha.sample(time)));
        item.toggleAttribute("data-fab-animating", width !== 1 || alpha !== 1);
        item.style.setProperty("--_fab-item-inset", ((1 - width) * 100) + "%");
        item.style.setProperty("--_fab-item-opacity", String(alpha));
        item.style.setProperty("--_fab-item-events", this.open ? "auto" : "none");
        running ||= record.width.isRunning || record.alpha.isRunning;
      }
      if (running) this.menuFrame = requestAnimationFrame(draw);
      else if (!this.open) this.menuVisible = false;
    };
    draw(now);
  }
  close() {
    this.open = false;
    this.renderRoot.querySelector(".close")?.focus();
  }
  onMenuKey(event) {
    if (event.key === "Escape" && this.open) {
      event.preventDefault();
      this.close();
      return;
    }
    if (
      !this.open ||
      !["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)
    )
      return;
    const items = this.items;
    if (!items.length) return;
    event.preventDefault();
    const index = items.indexOf(this.ownerDocument.activeElement);
    const next =
      event.key === "Home"
        ? 0
        : event.key === "End"
          ? items.length - 1
          : event.key === "ArrowDown"
            ? (index + 1) % items.length
            : (index - 1 + items.length) % items.length;
    items[next]?.focus();
  }
  render() {
    return html`<div @keydown=${this.onMenuKey}>
      <div
        class="actions"
        ?hidden=${!this.menuVisible}
        ?inert=${!this.open}
        role="menu"
        aria-label=${this.label}
        @click=${(event) => {
          if (
            event
              .composedPath()
              .some(
                (node) => node instanceof HTMLButtonElement && !node.disabled,
              )
          )
            this.close();
        }}
      >
        <slot @slotchange=${this.syncItems}></slot>
      </div>
      <button
        class="close"
        type="button"
        aria-label=${this.open ? "Close actions" : this.label}
        aria-expanded=${this.open}
        aria-haspopup="menu"
        @click=${() => (this.open = !this.open)}
      >
        <m3-icon class="open-icon" name="add"></m3-icon>
        <m3-icon class="close-icon" name="close"></m3-icon>
      </button>
    </div>`;
  }
}
register("m3-fab-menu", M3FabMenu);

/** Uses Compose's exact sequence, shape morphs, rotation and choreography driver. */
export class M3LoadingIndicator extends LitElement {
  static properties = {
    label: { type: String },
    contained: { type: Boolean, reflect: true },
    active: { type: Boolean, reflect: true },
    progress: { type: Number },
  };
  static styles = [
    css`
      @layer m3e.tokens, m3e.base, m3e.components;
    `,
    unsafeCSS(loadingStyles),
    css`
      :host {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: var(--m3-loading-indicator-size, 48px);
        aspect-ratio: 1;
      }
      .m3e-loading-indicator {
        width: 100%;
        height: 100%;
      }
      :host([hidden]) {
        display: none;
      }
    `,
  ];
  constructor() {
    super();
    this.label = "Loading";
    this.active = true;
    this.contained = false;
  }
  render() {
    return html`<m3e-loading-indicator
      .label=${this.getAttribute("aria-label") || this.label}
      .contained=${this.contained}
      .progress=${this.active ? this.progress : 0}
    ></m3e-loading-indicator>`;
  }
}
register("m3-loading-indicator", M3LoadingIndicator);
