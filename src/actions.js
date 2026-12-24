import { LitElement, html, css, nothing, unsafeCSS } from "lit";
import { ifDefined } from "lit/directives/if-defined.js";
import { register, emit } from "./shared.js";
import { attachRipple } from "@kyralabs/m3e-elements/base.js";
import { actionStyles } from "./generated/reference-styles.js";
import "./icon.js";

export const buttonSizes = css`
  :host {
    --m3-button-height: var(--m3e-comp-button-small-container-height, 40px);
    --m3-button-padding: 16px;
    --m3-button-font-size: 14px;
    --m3-button-icon-size: 20px;
    --m3-button-square-radius: 12px;
    --m3-button-pressed-radius: 8px;
  }
  :host([size="xs"]) {
    --m3-button-height: var(--m3e-comp-button-x-small-container-height, 32px);
    --m3-button-padding: 12px;
    --m3-button-square-radius: 12px;
  }
  :host([size="m"]) {
    --m3-button-height: var(--m3e-comp-button-medium-container-height, 56px);
    --m3-button-padding: 24px;
    --m3-button-font-size: 16px;
    --m3-button-icon-size: 24px;
    --m3-button-square-radius: 16px;
    --m3-button-pressed-radius: 12px;
  }
  :host([size="l"]) {
    --m3-button-height: var(--m3e-comp-button-large-container-height, 96px);
    --m3-button-padding: 48px;
    --m3-button-font-size: 24px;
    --m3-button-icon-size: 32px;
    --m3-button-square-radius: 28px;
    --m3-button-pressed-radius: 16px;
  }
  :host([size="xl"]) {
    --m3-button-height: var(--m3e-comp-button-x-large-container-height, 136px);
    --m3-button-padding: 64px;
    --m3-button-font-size: 32px;
    --m3-button-icon-size: 40px;
    --m3-button-square-radius: 28px;
    --m3-button-pressed-radius: 16px;
  }
`;
const compatibilityStyles = css`
  :host {
    display: inline-flex;
    min-block-size: 48px;
    align-items: center;
    vertical-align: middle;
  }
  :host([hidden]) {
    display: none !important;
  }
  button {
    position: relative;
  }
  button[data-ripple][data-pressed]::before {
    --_m3e-ripple-opacity: var(--m3e-sys-state-pressed-state-layer-opacity);
  }
  :host([data-group-connected]) button {
    inline-size: 100%;
    min-inline-size: max-content;
  }
  :host([data-group-connected]) .m3e-icon-button {
    min-inline-size: var(--_m3e-icon-button-width);
  }
  :host([data-group-sizing]) button {
    inline-size: var(--m3-group-button-inline-size, auto);
    min-inline-size: 0;
  }

  button.m3e-button {
    white-space: nowrap;
    border-radius: var(--m3-button-radius, var(--_m3e-button-shape));
  }
  button.m3e-icon-button {
    border-radius: var(--m3-button-radius, var(--_m3e-icon-button-shape));
  }
  ::slotted([slot="icon"]),
  ::slotted([slot="selected-icon"]) {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex: none;
  }
  .m3e-button ::slotted(m3-icon) {
    --m3-icon-size: var(--_m3e-button-icon-size);
  }
  .m3e-icon-button ::slotted(m3-icon) {
    --m3-icon-size: var(--_m3e-icon-button-icon-size);
  }
  button[data-preview="hover"]::before {
    --_m3e-state-layer-opacity: var(--m3e-sys-state-hover-state-layer-opacity);
  }
  button[data-preview="focus"]::before {
    --_m3e-state-layer-opacity: var(--m3e-sys-state-focus-state-layer-opacity);
  }
  button.m3e-button[data-preview="hover"] {
    box-shadow: var(--_m3e-button-shadow-hovered);
  }
  button.m3e-button[data-preview="focus"] {
    box-shadow: var(--_m3e-button-shadow-focused);
  }
  button[data-preview="focus"] {
    outline: var(--m3e-sys-state-focus-indicator-thickness, 3px) solid
      var(--m3e-sys-color-secondary, var(--md-sys-color-secondary));
    outline-offset: var(--m3e-sys-state-focus-indicator-outer-offset, 2px);
  }
  :host([focus-ring="inset"]) button:is(:focus-visible, [data-preview="focus"]) {
    outline-offset: calc(-1 * var(--m3e-sys-state-focus-indicator-thickness, 3px));
  }
  :is(.m3e-fab, .m3e-extended-fab) ::slotted(m3-icon) {
    --m3-icon-size: var(--_m3e-fab-icon-size);
  }
`;
export class M3Button extends LitElement {
  static formAssociated = true;
  static properties = {
    variant: { type: String, reflect: true },
    size: { type: String, reflect: true },
    shape: { type: String, reflect: true },
    toggle: { type: Boolean, reflect: true },
    selected: { type: Boolean, reflect: true },
    disabled: { type: Boolean, reflect: true },
    type: { type: String },
    name: { type: String },
    value: { type: String },
    label: { type: String },
    ariaLabel: { type: String, attribute: "aria-label" },
    ariaExpanded: { type: String, attribute: "aria-expanded" },
    ariaHasPopup: { type: String, attribute: "aria-haspopup" },
    previewState: { type: String, attribute: "preview-state", reflect: true },
    formDisabled: { state: true },
  };
  static styles = [
    buttonSizes,
    css`
      @layer m3e.tokens, m3e.base, m3e.components;
    `,
    unsafeCSS(actionStyles),
    compatibilityStyles,
  ];
  constructor() {
    super();
    this.internals = this.attachInternals();
    this.variant = "filled";
    this.size = "s";
    this.shape = "round";
    this.toggle = false;
    this.selected = false;
    this.disabled = false;
    this.formDisabled = false;
    this.type = "button";
    this.value = "";
    this.label = "";
  }
  get effectiveDisabled() {
    return this.disabled || this.formDisabled;
  }
  formDisabledCallback(disabled) {
    this.formDisabled = disabled;
  }
  firstUpdated() {
    this.defaultSelection = this.selected;
  }
  connectedCallback() {
    super.connectedCallback();
    this.rippleAbort = new AbortController();
    const signal = this.rippleAbort.signal;
    this.updateComplete.then(() => {
      if (this.isConnected && !signal.aborted)
        attachRipple(this.renderRoot.querySelector("button"), signal);
    });
  }
  disconnectedCallback() {
    this.rippleAbort?.abort();
    super.disconnectedCallback();
  }
  get buttonClasses() {
    return [
      "m3e-button",
      `m3e-button--${this.variant}`,
      `m3e-button--size-${this.size}`,
      this.shape === "square" ? "m3e-button--square" : "",
    ]
      .filter(Boolean)
      .join(" ");
  }
  formResetCallback() {
    this.selected = this.defaultSelection ?? false;
  }
  focus(options) {
    this.renderRoot?.querySelector("button")?.focus(options);
  }
  handleClick() {
    if (this.effectiveDisabled) return;
    if (this.toggle && this.variant !== "text") {
      this.selected = !this.selected;
      emit(this, "change", { selected: this.selected, value: this.value });
    }
    const form = this.internals.form;
    if (this.type === "reset") form?.reset();
    if (this.type === "submit" && form) {
      const submitter = this.ownerDocument.createElement("button");
      submitter.type = "submit";
      submitter.hidden = true;
      if (this.name) {
        submitter.name = this.name;
        submitter.value = this.value;
      }
      form.append(submitter);
      try {
        form.requestSubmit(submitter);
      } finally {
        submitter.remove();
      }
    }
  }
  renderContent() {
    return html`${this.selected && this.toggle
        ? html`<slot name="selected-icon"><slot name="icon"></slot></slot>`
        : html`<slot name="icon"></slot>`}<slot>${this.label}</slot>`;
  }
  render() {
    return html`<button
      type="button"
      class=${this.buttonClasses}
      part="button"
      aria-label=${ifDefined(this.ariaLabel || this.label || undefined)}
      aria-pressed=${this.toggle ? String(this.selected) : nothing}
      aria-haspopup=${ifDefined(this.ariaHasPopup || undefined)}
      aria-expanded=${ifDefined(this.ariaExpanded || undefined)}
      data-preview=${ifDefined(this.previewState || undefined)}
      ?data-pressed=${this.previewState === "pressed"}
      ?disabled=${this.effectiveDisabled}
      @click=${this.handleClick}
    >
      ${this.renderContent()}
    </button>`;
  }
}
register("m3-button", M3Button);

export class M3IconButton extends M3Button {
  static properties = { width: { type: String, reflect: true } };
  get buttonClasses() {
    return [
      "m3e-icon-button",
      `m3e-icon-button--${this.variant}`,
      `m3e-icon-button--size-${this.size}`,
      this.shape === "square" ? "m3e-icon-button--square" : "",
      this.width === "default" ? "" : `m3e-icon-button--width-${this.width}`,
    ]
      .filter(Boolean)
      .join(" ");
  }
  constructor() {
    super();
    this.variant = "filled";
    this.width = "default";
  }
  updated(changed) {
    super.updated?.(changed);
    if (this.label && !this.hasAttribute("title")) this.title = this.label;
    this.originalFills ??= new WeakMap();
    for (const icon of this.querySelectorAll("m3-icon")) {
      if (!this.originalFills.has(icon))
        this.originalFills.set(icon, icon.filled);
      if (!this.querySelector("[slot='selected-icon']"))
        icon.filled =
          (this.toggle && this.selected) || this.originalFills.get(icon);
    }
  }
  renderContent() {
    return this.toggle && this.selected
      ? html`<slot name="selected-icon"><slot></slot></slot>`
      : html`<slot></slot>`;
  }
}
register("m3-icon-button", M3IconButton);

export class M3Fab extends M3Button {
  static properties = {
    extended: { type: Boolean, reflect: true },
    collapsed: { type: Boolean, reflect: true },
    scrollCollapse: { type: Boolean, attribute: "scroll-collapse" },
    scrollTarget: { type: String, attribute: "scroll-target" },
    appear: { type: Boolean, reflect: true },
    transformTarget: { type: String, attribute: "transform-target" },
  };
  static styles = [
    M3Button.styles,
    css`
      :host([appear]) button {
        animation:
          fab-appear var(--m3e-sys-motion-spring-fast-spatial-duration)
            var(--m3e-sys-motion-spring-fast-spatial-easing) both,
          fab-appear-alpha var(--m3e-sys-motion-spring-fast-effects-duration)
            var(--m3e-sys-motion-spring-fast-effects-easing) both;
      }
      @keyframes fab-appear { from { scale: 0.2; } to { scale: 1; } }
      @keyframes fab-appear-alpha { from { opacity: 0; } to { opacity: 1; } }
      @media (prefers-reduced-motion: reduce) {
        :host([appear]) button { animation: none; }
      }
      .m3e-fab--surface, .m3e-extended-fab--surface {
        --_m3e-fab-container: color-mix(in srgb, var(--md-sys-color-surface) 89.25%, var(--md-sys-color-primary));
        --_m3e-fab-content: var(--md-sys-color-primary);
      }
      .m3e-extended-fab {
        grid-template-columns: auto max-content;
      }
      .m3e-extended-fab__label { text-indent: 0; }
      :host([data-fab-icon]) .m3e-extended-fab__label {
        text-indent: var(--_m3e-extended-fab-icon-space);
      }
      :host([collapsed][data-fab-icon]) .m3e-extended-fab {
        --_m3e-extended-fab-label-opacity: 0;
        min-inline-size: var(--_m3e-fab-height);
        inline-size: var(--_m3e-fab-height);
        padding-inline: calc((var(--_m3e-fab-height) - var(--_m3e-fab-icon-size)) / 2);
        justify-content: start;
      }
      :host([collapsed][data-fab-icon]) .m3e-extended-fab__label {
        opacity: 0;
      }
      .m3e-extended-fab {
        transition: box-shadow var(--_m3e-fab-shadow-duration) var(--_m3e-fab-shadow-easing);
      }
      @media (prefers-reduced-motion: reduce) {
        .m3e-extended-fab {
          transition: none;
        }
      }
    `,
  ];
  connectedCallback() {
    super.connectedCallback();
    this.bindScroll();
  }
  disconnectedCallback() {
    this.scrollAbort?.abort();
    this.containerAnimation?.cancel();
    this.widthAnimation?.cancel();
    if (this.transformSurface && !this.containerAnimation) {
      this.transformSurface.hidden = true;
      this.transformSurface = null;
      const button = this.renderRoot.querySelector("button");
      if (button) button.style.visibility = this.fabVisibility || "";
    }
    super.disconnectedCallback();
  }
  bindScroll() {
    this.scrollAbort?.abort();
    if (!this.scrollCollapse || !this.extended || !this.isConnected) return;
    this.scrollAbort = new AbortController();
    const target = this.scrollTarget
      ? this.ownerDocument.getElementById(this.scrollTarget)
      : this.ownerDocument.defaultView;
    if (!target) return;
    const scrollNode = target === window ? document.scrollingElement : target;
    const update = () => {
      const offset = scrollNode.scrollTop;
      this.collapsed =
        offset > 0 &&
        offset + scrollNode.clientHeight < scrollNode.scrollHeight - 2;
    };
    target.addEventListener("scroll", update, {
      passive: true,
      signal: this.scrollAbort.signal,
    });
    update();
  }
  handleClick() {
    const toggle = this.toggle;
    this.toggle = false;
    super.handleClick();
    this.toggle = toggle;
    if (!this.effectiveDisabled && this.transformTarget) {
      const target = this.ownerDocument.getElementById(this.transformTarget);
      if (target) void this.transformTo(target);
    }
  }
  async transformTo(target) {
    if (!(target instanceof HTMLElement) || !target.isConnected ||
        target === this || target.contains(this) || this.transformSurface) return;
    await this.updateComplete;
    if (this.transformSurface || !this.isConnected) return;
    this.transformSurface = target;
    target.hidden = false;
    await this.animateContainer(target, true);
  }
  async restore() {
    if (this.transformSurface && !this.containerAnimation)
      await this.animateContainer(this.transformSurface, false);
  }
  async animateContainer(target, expanding) {
    const button = this.renderRoot.querySelector("button");
    const doc = this.ownerDocument;
    const view = doc.defaultView;
    const fabStyle = view.getComputedStyle(button);
    const geometry = (element) => {
      const rect = element.getBoundingClientRect();
      const style = view.getComputedStyle(element);
      return {
        left: rect.left + "px", top: rect.top + "px",
        width: rect.width + "px", height: rect.height + "px",
        borderRadius: style.borderRadius, backgroundColor: style.backgroundColor,
      };
    };
    const fab = geometry(button);
    const surface = geometry(target);
    const reduced = view.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const originalVisibility = target.style.visibility;
    if (expanding) this.fabVisibility = button.style.visibility;
    if (!reduced) {
      const overlay = doc.createElement("div");
      overlay.setAttribute("aria-hidden", "true");
      overlay.dataset.m3FabTransform = "";
      Object.assign(overlay.style, {
        position: "fixed", zIndex: "2147483647", pointerEvents: "none",
        boxSizing: "border-box", overflow: "hidden", ...(expanding ? fab : surface),
      });
      // Keep the icon in the persistent container until the destination takes over.
      const icon = this.querySelector("m3-icon")?.cloneNode(true);
      if (icon) {
        Object.assign(icon.style, { position: "absolute", inset: "0", margin: "auto" });
        overlay.append(icon);
      }
      doc.body.append(overlay);
      target.style.visibility = "hidden";
      button.style.visibility = "hidden";
      const durationToken = fabStyle.getPropertyValue("--m3e-sys-motion-spring-default-spatial-duration").trim();
      const duration = (parseFloat(durationToken) || 350) *
        (durationToken.endsWith("s") && !durationToken.endsWith("ms") ? 1000 : 1);
      const easing = fabStyle.getPropertyValue("--m3e-sys-motion-spring-default-spatial-easing").trim() || "ease";
      const animation = overlay.animate(expanding ? [fab, surface] : [surface, fab], { duration, easing, fill: "forwards" });
      const iconAnimation = icon?.animate(expanding ? [{opacity: 1}, {opacity: 0}] : [{opacity: 0}, {opacity: 1}], {duration: duration / 2, delay: expanding ? 0 : duration / 2, fill: "both"});
      this.containerAnimation = animation;
      try { await animation.finished; } catch { /* disconnected */ }
      iconAnimation?.cancel();
      overlay.remove();
      this.containerAnimation = null;
      target.style.visibility = originalVisibility;
    }
    const expanded = expanding && this.isConnected;
    button.style.visibility = expanded ? "hidden" : this.fabVisibility;
    target.hidden = !expanded;
    this.ariaExpanded = String(expanded);
    if (expanded) {
      target.querySelector("[autofocus], button, input, [tabindex='0']")?.focus({ preventScroll: true });
    } else {
      this.transformSurface = null;
      this.focus({ preventScroll: true });
    }
    emit(this, "transform-change", { expanded, target });
  }
  get buttonClasses() {
    const prefix = this.extended ? "m3e-extended-fab" : "m3e-fab";
    const size =
      this.size === "m" || this.size === "medium"
        ? "medium"
        : this.size === "l" || this.size === "large"
          ? "large"
          : "";
    return [
      prefix,
      this.variant === "primary-container" ? "" : `${prefix}--${this.variant}`,
      size ? `${prefix}--size-${size}` : "",
      this.extended && this.collapsed ? "m3e-extended-fab--collapsed" : "",
    ]
      .filter(Boolean)
      .join(" ");
  }
  constructor() {
    super();
    this.size = "s";
    this.variant = "primary-container";
    this.extended = false;
    this.collapsed = false;
    this.scrollCollapse = false;
    this.appear = false;
  }
  willUpdate(changed) {
    if (this.extended && changed.has("collapsed") && this.hasUpdated) {
      const button = this.renderRoot.querySelector("button");
      if (button) {
        this.previousFabWidth = button.getBoundingClientRect().width;
        this.widthAnimation?.cancel();
      }
    }
  }
  updated(changed) {
    super.updated?.(changed);
    if (this.extended) this.syncFabIcon();
    if (this.previousFabWidth !== undefined) {
      const button = this.renderRoot.querySelector("button");
      const before = this.previousFabWidth;
      this.previousFabWidth = undefined;
      const after = button.getBoundingClientRect().width;
      if (before !== after && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
        const style = getComputedStyle(button);
        const duration = parseFloat(style.getPropertyValue("--m3e-sys-motion-spring-fast-spatial-duration"));
        const easing = style.getPropertyValue("--m3e-sys-motion-spring-fast-spatial-easing").trim();
        this.widthAnimation = button.animate(
          [{ inlineSize: before + "px" }, { inlineSize: after + "px" }],
          { duration, easing },
        );
      }
    }
    if (
      changed.has("scrollCollapse") ||
      changed.has("scrollTarget") ||
      changed.has("extended")
    )
      this.bindScroll();
    const name =
      this.label || this.getAttribute("aria-label") || this.textContent.trim();
    if (name && !this.hasAttribute("title")) this.title = name;
  }
  syncFabIcon() {
    this.toggleAttribute("data-fab-icon", Boolean(this.querySelector('[slot="icon"]')));
  }
  renderContent() {
    return this.extended
      ? html`<slot name="icon" @slotchange=${this.syncFabIcon}></slot
          ><span class="m3e-extended-fab__label"
            ><slot>${this.label}</slot></span
          >`
      : html`<slot name="icon"><slot></slot></slot>`;
  }
}
register("m3-fab", M3Fab);
export class M3ExtendedFab extends M3Fab {
  constructor() {
    super();
    this.extended = true;
  }
}
register("m3-extended-fab", M3ExtendedFab);
