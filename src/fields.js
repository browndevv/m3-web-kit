import { SpringAnimatable } from "@kyralabs/m3e-motion";
import "./icon.js";
import { LitElement, html, css, nothing } from "lit";
import { live } from "lit/directives/live.js";
import { repeat } from "lit/directives/repeat.js";
import { base, surface, register, emit } from "./shared.js";
import "@material/web/textfield/filled-text-field.js";
import "@material/web/textfield/outlined-text-field.js";

export class M3SearchView extends LitElement {
  static properties = {
    open: { type: Boolean, reflect: true },
    value: { type: String },
    label: { type: String },
    placeholder: { type: String },
    fullScreen: { type: Boolean, attribute: "full-screen", reflect: true },
    showAvatar: { type: Boolean, attribute: "show-avatar", reflect: true },
    suggestions: { attribute: false },
    activeIndex: { state: true },
  };
  static styles = [
    base,
    css`
      :host {
        display: inline-block;
        position: relative;
        min-width: min(360px, 100%);
        max-width: 720px;
        width: min(100%, 720px);
      }
      button {
        border: 0;
        color: inherit;
        background: none;
        font: inherit;
      }
      .bar {
        position: relative;
        overflow: hidden;
        display: flex;
        align-items: center;
        gap: 4px;
        min-height: 56px;
        padding: 0 24px;
        border-radius: 28px;
        background: var(--md-sys-color-surface-container-high, #ece6f0);
        color: var(--md-sys-color-on-surface, #1d1b20);
      }
      .bar::after {
        content: "";
        position: absolute;
        inset: 0;
        border-radius: inherit;
        background: var(--md-sys-color-on-surface, #1d1b20);
        opacity: 0;
        pointer-events: none;
        transition: opacity
          var(--m3e-sys-motion-spring-fast-effects-duration, 150ms)
          var(--m3e-sys-motion-spring-fast-effects-easing, ease);
      }
      .bar:hover::after {
        opacity: 0.08;
      }
      .bar:active::after {
        opacity: 0.1;
      }
      .bar > * {
        position: relative;
        z-index: 1;
      }
      :host([open]) .bar {
        padding: 0 16px;
      }
      .bar button,
      .leading {
        border-radius: 50%;
        width: 48px;
        height: 48px;
        display: grid;
        place-items: center;
        flex: none;
        color: var(--md-sys-color-on-surface-variant, #49454f);
      }
      .avatar {
        width: 50px;
        height: 48px;
        display: grid;
        place-items: center;
        flex: none;
      }
      .avatar ::slotted(*) {
        width: 40px;
        height: 40px;
      }
      input {
        font: inherit;
        color: inherit;
        border: 0;
        background: transparent;
        flex: 1;
        min-width: 0;
        outline: none;
      }
      .panel {
        margin-top: 8px;
        min-height: 240px;
        max-height: 66dvh;
        overflow: auto;
        border-radius: 12px;
        background: var(--md-sys-color-surface-container-high, #ece6f0);
        padding: 8px;
      }
      .panel {
        opacity: 1;
        transform-origin: top center;
        scale: 1;
        transition:
          opacity var(--m3e-sys-motion-spring-fast-effects-duration, 150ms)
            var(--m3e-sys-motion-spring-fast-effects-easing, ease),
          scale var(--m3e-sys-motion-spring-default-spatial-duration, 350ms)
            var(--m3e-sys-motion-spring-default-spatial-easing, ease),
          display var(--m3e-sys-motion-spring-fast-effects-duration, 150ms)
            allow-discrete;
      }
      .panel[hidden] {
        display: none;
        opacity: 0;
        scale: 0.96;
      }
      @starting-style {
        .panel:not([hidden]) {
          opacity: 0;
          scale: 0.96;
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .panel,
        .bar::after {
          transition: none;
        }
      }
      dialog {
        border: 0;
        padding: 0;
        margin: 0;
        width: 100%;
        height: 100dvh;
        max-width: none;
        max-height: none;
        background: var(--md-sys-color-surface-container-low, #f7f2fa);
      }
      dialog::backdrop {
        background: color-mix(
          in srgb,
          var(--md-sys-color-scrim, #000) 32%,
          transparent
        );
      }
      :host([full-screen]) .panel {
        margin: 0;
        min-height: calc(100dvh - 72px);
        max-height: none;
        border-radius: 0;
        background: transparent;
      }
      .results {
        display: grid;
        gap: 2px;
      }
      .result {
        display: flex;
        align-items: center;
        gap: 12px;
        text-align: start;
        min-height: 56px;
        padding: 8px 16px;
        border-radius: 16px;
        width: 100%;
      }
      .result:hover,
      .result[aria-selected="true"] {
        background: var(--md-sys-color-surface-container-highest, #e6e0e9);
      }
    `,
  ];
  constructor() {
    super();
    this.open = false;
    this.value = "";
    this.label = "Search";
    this.placeholder = "Search";
    this.suggestions = [];
    this.fullScreen = false;
    this.showAvatar = false;
    this.activeIndex = -1;
  }
  get filtered() {
    return this.suggestions.filter((item) =>
      String(item).toLowerCase().includes(this.value.toLowerCase()),
    );
  }
  show() {
    if (this.restoringFocus) return;
    this.open = true;
  }
  close() {
    const wasOpen = this.open;
    this.open = false;
    this.activeIndex = -1;
    if (wasOpen && this.fullScreen)
      this.updateComplete.then(() => {
        this.restoringFocus = true;
        this.renderRoot.querySelector(":scope > form input")?.focus({ preventScroll: true });
        this.restoringFocus = false;
      });
  }
  submit(value = this.value) {
    this.value = value;
    emit(this, "search", { value });
    this.close();
  }
  updated(changed) {
    if (changed.has("activeIndex") && this.activeIndex >= 0)
      this.renderRoot
        .querySelector(`#option-${this.activeIndex}`)
        ?.scrollIntoView({ block: "nearest" });
    const dialog = this.renderRoot.querySelector("dialog");
    if (!dialog) return;
    if (this.open && !dialog.open && this.isConnected) {
      dialog.showModal();
      this.renderRoot.querySelector("input")?.focus();
    } else if (!this.open && dialog.open) dialog.close();
  }
  onInput(event) {
    this.value = event.target.value;
    this.open = true;
    this.activeIndex = -1;
    emit(this, "input", { value: this.value });
  }
  onKey(event) {
    const items = this.filtered;
    if (event.key === "Escape") {
      this.close();
      return;
    }
    if (event.key === "ArrowDown" && items.length) {
      event.preventDefault();
      this.open = true;
      this.activeIndex = (this.activeIndex + 1) % items.length;
    } else if (event.key === "ArrowUp" && items.length) {
      event.preventDefault();
      this.activeIndex = (this.activeIndex - 1 + items.length) % items.length;
    } else if (event.key === "Enter") {
      event.preventDefault();
      if (this.activeIndex >= 0) this.submit(String(items[this.activeIndex]));
      else this.submit();
    }
  }
  bar() {
    return html`<form
      class="bar"
      @submit=${(event) => {
        event.preventDefault();
        this.submit();
      }}
    >
      ${this.open
        ? html`<button type="button" aria-label="Back" @click=${this.close}>
            <m3-icon name="arrow_back"></m3-icon>
          </button>`
        : html`<span class="leading" aria-hidden="true"
            ><m3-icon name="search"></m3-icon
          ></span>`}
      <input
        type="search"
        role="combobox"
        aria-label=${this.label}
        aria-autocomplete="list"
        aria-expanded=${this.open}
        aria-controls="results"
        aria-activedescendant=${this.open && this.activeIndex >= 0 && this.activeIndex < this.filtered.length
          ? `option-${this.activeIndex}`
          : nothing}
        placeholder=${this.placeholder}
        .value=${live(this.value)}
        @focus=${this.show}
        @input=${this.onInput}
        @keydown=${this.onKey}
      />
      ${this.value
        ? html`<button
            type="button"
            aria-label="Clear search"
            @click=${() => {
              this.value = "";
              this.renderRoot.querySelector("input")?.focus();
            }}
          >
            <m3-icon name="close"></m3-icon>
          </button>`
        : html`<slot name="trailing"></slot>`}
      ${this.showAvatar
        ? html`<span class="avatar"><slot name="avatar"></slot></span>`
        : ""}
    </form>`;
  }
  results() {
    return html`<div
      class="panel"
      id="results"
      role="listbox"
      aria-label=${this.label}
      ?hidden=${!this.open}
    >
      <div class="results">
        ${this.filtered.map(
          (item, index) =>
            html`<button
              type="button"
              class="result"
              id=${`option-${index}`}
              role="option"
              tabindex="-1"
              aria-selected=${index === this.activeIndex}
              @click=${() => this.submit(String(item))}
            >
              <span aria-hidden="true"><m3-icon name="search"></m3-icon></span
              >${item}
            </button>`,
        )}<slot></slot>
      </div>
    </div>`;
  }
  render() {
    if (this.fullScreen)
      return html`${this.open ? "" : this.bar()}
        <dialog
          aria-label=${this.label}
          @cancel=${this.close}
          @close=${() => {
            if (!this.renderRoot.querySelector("dialog")?.open) this.close();
          }}
        >
          ${this.bar()}${this.results()}
        </dialog>`;
    return html`${this.bar()}${this.results()}`;
  }
}
register("m3-search-view", M3SearchView);

export class M3ScrollField extends LitElement {
  static formAssociated = true;
  static properties = {
    label: { type: String },
    value: { type: String },
    name: { type: String, reflect: true },
    options: { attribute: false },
    min: { type: Number },
    max: { type: Number },
    step: { type: Number },
    loop: { type: Boolean },
    disabled: { type: Boolean, reflect: true },
    required: { type: Boolean, reflect: true },
    size: { type: String, reflect: true },
    textMode: { type: Boolean, attribute: "input-mode", reflect: true },
    sizing: { type: String, reflect: true },
    error: { state: true },
    formDisabled: { state: true },
  };
  static styles = [
    base,
    css`
      :host {
        display: inline-grid;
        width: var(--m3-scroll-field-width, var(--m3-scroll-field-min-width, 144px));
        max-width: 100%;
        gap: 8px;
        --_field-height: var(--m3-scroll-field-height, 120px);
      }
      :host([size="small"]) {
        width: var(--m3-scroll-field-width, var(--m3-scroll-field-min-width, 100px));
      }
      :host([size="large"]) {
        width: var(--m3-scroll-field-width, var(--m3-scroll-field-min-width, 186px));
      }
      :host > * {
        min-width: 0;
      }
      :host([sizing="fill"]) {
        width: 100%;
      }
      label {
        font-size: var(--md-sys-typescale-label-medium-size, 12px);
      }
      .wheel {
        display: grid;
        place-items: center;
        position: relative;
        height: var(--_field-height);
        min-height: 120px;
        overflow: hidden;
        border-radius: var(--md-sys-shape-corner-large, 16px);
        background: var(--md-sys-color-surface-container-lowest, #fff);
        touch-action: none;
      }
      .wheel:focus-within {
        outline: 2px solid var(--md-sys-color-primary, #6750a4);
        outline-offset: -2px;
      }
      .wheel-content {
        width: 100%;
        display: grid;
        position: absolute;
        inset-block-start: 50%;
        transform: translateY(calc(-50% + var(--_wheel-offset, 0px)));
      }
      .wheel-content > div {
        width: 100%;
        color: var(--md-sys-color-outline, #79747e);
        background: transparent;
        border: 0;
        border-radius: 0;
        padding: 0 8px;
        height: 52px;
        min-height: 52px;
        display: grid;
        place-items: center;
        font-size: var(--md-sys-typescale-display-medium-size, 45px);
        line-height: 1;
        font-weight: 400;
        user-select: none;
        cursor: pointer;
        transition: font-size var(--m3e-sys-motion-spring-fast-spatial-duration, 200ms)
          var(--m3e-sys-motion-spring-fast-spatial-easing, ease),
          font-weight var(--m3e-sys-motion-spring-fast-spatial-duration, 200ms)
          var(--m3e-sys-motion-spring-fast-spatial-easing, ease),
          color var(--m3e-sys-motion-spring-fast-spatial-duration, 200ms)
          var(--m3e-sys-motion-spring-fast-spatial-easing, ease);
      }
      .wheel-content > div.current {
        color: var(--md-sys-color-on-surface, #1d1b20);
        font-size: var(--md-sys-typescale-display-large-emphasized-size, 57px);
        line-height: 1;
        font-weight: var(
          --md-sys-typescale-display-large-emphasized-weight,
          500
        );
        min-height: 52px;
      }
      .wheel:focus-within .current,
      .wheel:focus .current {
        color: var(--md-sys-color-primary, #6750a4);
      }
      @media (prefers-reduced-motion: reduce) {
        .wheel-content > div { transition: none; }
      }
      .wheel:focus-visible {
        outline: none;
      }
      .wheel-content > div[data-placeholder] { visibility: hidden; }
      :host([disabled]) .wheel-content > div,
      .wheel[aria-disabled="true"] .wheel-content > div {
        color: color-mix(in srgb, var(--md-sys-color-on-surface) 38%, transparent);
        cursor: default;
      }
      :host([disabled]) .wheel {
        background: color-mix(in srgb, var(--md-sys-color-surface-container-lowest) 38%, transparent);
      }
      .toggle {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        border: 0;
        background: transparent;
        color: var(--md-sys-color-primary, #6750a4);
        font-size: 14px;
        min-height: 48px;
        border-radius: 999px;
      }
      input {
        width: 100%;
        min-width: 0;
        height: var(--_field-height);
        min-height: 120px;
        padding: 4px;
        border-radius: var(--md-sys-shape-corner-large, 16px);
        background: var(--md-sys-color-surface-container-lowest, #fff);
        border: 2px solid var(--md-sys-color-primary, #6750a4);
        color: var(--md-sys-color-primary, #6750a4);
        caret-color: var(--md-sys-color-primary, #6750a4);
        font-size: var(--md-sys-typescale-display-large-emphasized-size, 57px);
        font-weight: 500;
        text-align: center;
        outline: none;
      }
      .error {
        color: var(--md-sys-color-error, #b3261e);
        font-size: 12px;
        margin: 0;
      }
    `,
  ];
  constructor() {
    super();
    this.internals = this.attachInternals();
    this.label = "Value";
    this.value = "";
    this.options = [];
    this.min = 0;
    this.max = 9;
    this.step = 1;
    this.loop = false;
    this.disabled = false;
    this.required = false;
    this.size = "medium";
    this.textMode = false;
    this.formDisabled = false;
    this.sizing = "hug";
    this.error = "";
  }
  disconnectedCallback() {
    cancelAnimationFrame(this.wheelFrame);
    super.disconnectedCallback();
  }
  get values() {
    if (this.options.length) return this.options.map(String);
    if (
      !Number.isFinite(this.min) ||
      !Number.isFinite(this.max) ||
      !Number.isFinite(this.step) ||
      this.step <= 0 ||
      this.max < this.min
    )
      return [];
    const count = Math.min(
      10000,
      Math.floor((this.max - this.min) / this.step) + 1,
    );
    return Array.from({ length: count }, (_, i) =>
      String(Number((this.min + i * this.step).toFixed(8))),
    );
  }
  get index() {
    return this.values.indexOf(String(this.value));
  }
  get effectiveDisabled() {
    return this.disabled || this.formDisabled;
  }
  get form() {
    return this.internals.form;
  }
  get validity() {
    return this.internals.validity;
  }
  checkValidity() {
    return this.internals.checkValidity();
  }
  reportValidity() {
    return this.internals.reportValidity();
  }
  optionAt(index) {
    const values = this.values;
    if (this.loop && values.length)
      index = ((index % values.length) + values.length) % values.length;
    return values[index];
  }
  changeBy(delta, animate = true) {
    if (this.effectiveDisabled) return;
    const next = this.optionAt(Math.max(-1, this.index) + delta);
    if (next !== undefined && next !== this.value) {
      this.select(next);
      if (animate) this.settleOffset((this.wheelOffset || 0) + delta * this.itemPitch);
    }
  }
  select(next) {
    if (!this.values.includes(String(next)) || this.effectiveDisabled) return;
    const retainFocus =
      this.renderRoot.activeElement?.classList.contains("wheel") ||
      this.renderRoot.activeElement?.classList.contains("current");
    this.value = String(next);
    if (retainFocus)
      this.updateComplete.then(() =>
        this.renderRoot.querySelector(".wheel")?.focus({ preventScroll: true }),
      );
    this.error = "";
    this.syncForm();
    emit(this, "input", { value: this.value });
    emit(this, "change", { value: this.value });
  }
  syncForm() {
    this.internals.setFormValue(this.effectiveDisabled ? null : this.value);
    this.internals.setValidity(
      !this.effectiveDisabled && this.error
        ? { customError: true }
        : !this.effectiveDisabled && this.required && !this.value
          ? { valueMissing: true }
          : {},
      !this.effectiveDisabled && this.error
        ? this.error
        : !this.effectiveDisabled && this.required && !this.value
          ? "Select a value."
          : "",
    );
  }
  updated() {
    if (!this.values.includes(String(this.value)) && this.values.length)
      this.value = this.values[0];
    this.syncForm();
  }
  formDisabledCallback(disabled) {
    this.formDisabled = disabled;
  }
  formResetCallback() {
    this.value = this.getAttribute("value") ?? this.values[0] ?? "";
  }
  formStateRestoreCallback(state) {
    if (typeof state === "string") this.value = state;
  }
  get itemPitch() {
    return 52;
  }
  setOffset(offset) {
    this.wheelOffset = offset;
    this.renderRoot
      .querySelector(".wheel-content")
      ?.style.setProperty("--_wheel-offset", `${offset}px`);
  }
  dragStart(event) {
    if (this.effectiveDisabled || event.button !== 0) return;
    cancelAnimationFrame(this.wheelFrame);
    this.pointerStart = event.clientY;
    this.dragPointer = event.pointerId;
    this.dragging = false;
    this.setOffset(0);
  }
  dragMove(event) {
    if (event.pointerId !== this.dragPointer) return;
    const delta = event.clientY - this.pointerStart;
    if (!this.dragging && Math.abs(delta) < 5) return;
    this.dragging = true;
    event.currentTarget.setPointerCapture(event.pointerId);
    let residual = delta;
    while (Math.abs(residual) > this.itemPitch / 2) {
      const direction = residual < 0 ? 1 : -1;
      if (this.optionAt(this.index + direction) === undefined) break;
      this.changeBy(direction, false);
      this.pointerStart -= direction * this.itemPitch;
      residual += direction * this.itemPitch;
    }
    const direction = residual < 0 ? 1 : -1;
    if (this.optionAt(this.index + direction) === undefined) {
      // Bounded elastic overscroll at the ends of a finite list.
      residual = Math.sign(residual) * this.itemPitch *
        (1 - 1 / (1 + Math.abs(residual) / this.itemPitch));
    }
    this.setOffset(residual);
  }
  dragEnd(event) {
    if (event.pointerId !== this.dragPointer) return;
    this.dragPointer = null;
    if (!this.dragging) return;
    this.suppressClick = true;
    let offset = this.wheelOffset || 0;
    const direction = offset < 0 ? 1 : -1;
    if (Math.abs(offset) > this.itemPitch / 2 &&
        this.optionAt(this.index + direction) !== undefined) {
      this.changeBy(direction, false);
      offset += direction * this.itemPitch;
      this.setOffset(offset);
    }
    this.settleOffset(offset);
    setTimeout(() => (this.suppressClick = false), 0);
  }
  settleOffset(offset) {
    cancelAnimationFrame(this.wheelFrame);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      this.setOffset(0);
      return;
    }
    this.setOffset(offset);
    const style = getComputedStyle(this);
    const stiffness = parseFloat(style.getPropertyValue("--m3e-sys-motion-spring-fast-spatial-stiffness")) || 800;
    const dampingRatio = parseFloat(style.getPropertyValue("--m3e-sys-motion-spring-fast-spatial-damping-ratio")) || 0.6;
    const animation = new SpringAnimatable(offset, 0.1);
    animation.animateTo(0, { stiffness, dampingRatio }, performance.now(), 0);
    const draw = (now) => {
      this.setOffset(animation.sample(now));
      if (animation.isRunning) this.wheelFrame = requestAnimationFrame(draw);
      else this.setOffset(0);
    };
    this.wheelFrame = requestAnimationFrame(draw);
  }
  enterText() {
    if (this.effectiveDisabled || this.suppressClick) return;
    this.textMode = true;
    this.updateComplete.then(() => {
      const input = this.renderRoot.querySelector("input");
      input?.focus();
      input?.select();
    });
  }
  formatValue(value) {
    if (value === undefined) return "—";
    if (this.options.length || !Number.isFinite(Number(value))) return String(value);
    const locale = this.closest("[lang]")?.lang || this.ownerDocument.documentElement.lang || undefined;
    return new Intl.NumberFormat(locale, {
      minimumIntegerDigits: 2,
      maximumFractionDigits: 8,
      useGrouping: false,
    }).format(Number(value));
  }
  acceptText(input) {
    const raw = input.value.trim();
    const numericMatch = !this.options.length && raw !== ""
      ? this.values.find(value => Number(value) === Number(raw) || this.formatValue(value) === raw)
      : undefined;
    const exact = this.values.find(
      (value) => value.toLowerCase() === raw.toLowerCase(),
    );
    const matching = this.values.filter((value) =>
      value.toLowerCase().startsWith(raw.toLowerCase()),
    );
    const value = exact ?? numericMatch ?? (matching.length === 1 ? matching[0] : undefined);
    if (value === undefined) {
      this.error = "Choose a valid value.";
      this.internals.setValidity({ customError: true }, this.error, input);
      return false;
    }
    this.select(value);
    return true;
  }
  async leaveText() {
    this.textMode = false;
    this.error = "";
    await this.updateComplete;
    this.renderRoot.querySelector(".wheel")?.focus();
  }
  render() {
    const positions = Array.from({ length: 7 }, (_, offset) => this.index + offset - 3);
    return html`<label>${this.label}</label>${this.textMode
        ? html`<input
              aria-label=${this.label}
              .value=${live(this.value)}
              ?disabled=${this.effectiveDisabled}
              inputmode=${this.options.length ? "text" : "decimal"}
              aria-invalid=${Boolean(this.error)}
              @change=${(event) => this.acceptText(event.target)}
              @keydown=${(event) => {
                if (event.key === "Enter") {
                  event.preventDefault();
                  if (this.acceptText(event.target)) this.leaveText();
                } else if (event.key === "Escape") {
                  event.preventDefault();
                  this.leaveText();
                }
              }}
            />${this.error
              ? html`<p class="error" role="alert">${this.error}</p>`
              : ""}`
        : html`          <div
            class="wheel"
            role="spinbutton"
            tabindex=${this.effectiveDisabled ? -1 : 0}
            aria-label=${this.label}
            aria-valuemin="0"
            aria-valuemax=${Math.max(0, this.values.length - 1)}
            aria-valuenow=${Math.max(0, this.index)}
            aria-valuetext=${this.value}
            aria-disabled=${this.effectiveDisabled ? "true" : "false"}
            @pointerdown=${this.dragStart}
            @pointermove=${this.dragMove}
            @pointerup=${this.dragEnd}
            @pointercancel=${this.dragEnd}
            @wheel=${(event) => {
              const delta = Math.sign(event.deltaY);
              if (
                delta &&
                this.optionAt(this.index + delta) !== undefined &&
                !this.effectiveDisabled
              ) {
                event.preventDefault();
                this.changeBy(delta);
              }
            }}
            @keydown=${(event) => {
              if (this.effectiveDisabled) return;
              if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(event.key)) {
                event.preventDefault();
                this.changeBy(["ArrowDown", "ArrowLeft"].includes(event.key) ? -1 : 1);
              } else if (event.key === "Home" && !this.loop) {
                event.preventDefault();
                this.select(this.values[0]);
              } else if (event.key === "End" && !this.loop) {
                event.preventDefault();
                this.select(this.values.at(-1));
              } else if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                this.enterText();
              }
            }}
          >
            <div class="wheel-content">
              ${repeat(positions, position => position, position => {
                const offset = position - this.index;
                const value = this.optionAt(position);
                const current = offset === 0;
                return html`<div
                  class=${current ? "current" : ""}
                  aria-hidden="true"
                  ?data-placeholder=${value === undefined}
                  @click=${() => {
                    if (!this.suppressClick && value !== undefined && !this.effectiveDisabled) {
                      if (current) this.enterText();
                      else this.changeBy(offset);
                    }
                  }}
                >${this.formatValue(value)}</div>`;
              })}
            </div>
          </div>`}<button
        class="toggle"
        type="button"
        ?disabled=${this.effectiveDisabled}
        @click=${() => (this.textMode ? this.leaveText() : this.enterText())}
      >
        <m3-icon name=${this.textMode ? "swap_vert" : "keyboard"}></m3-icon
        >${this.textMode ? "Scroll" : "Type value"}
      </button>`;
  }
}
register("m3-scroll-field", M3ScrollField);

export class M3TextFieldGroup extends LitElement {
  static styles = [
    base,
    css`
      :host {
        --_outer: var(--m3-text-field-group-outer-shape, 12px);
        --_inner: var(--m3-text-field-group-inner-shape, 4px);
        display: grid;
        gap: var(--m3-text-field-group-gap, 2px);
      }
      ::slotted(*) {
        width: 100%;
        --_ss: var(--_inner);
        --_se: var(--_inner);
        --_ee: var(--_inner);
        --_es: var(--_inner);
        --m3-text-field-shape-start-start: var(--_ss);
        --m3-text-field-shape-start-end: var(--_se);
        --m3-text-field-shape-end-end: var(--_ee);
        --m3-text-field-shape-end-start: var(--_es);
      }
      ::slotted(md-filled-text-field),
      ::slotted(md-outlined-text-field) {
        --md-filled-text-field-container-shape-start-start: var(--_ss);
        --md-filled-text-field-container-shape-start-end: var(--_se);
        --md-filled-text-field-container-shape-end-end: var(--_ee);
        --md-filled-text-field-container-shape-end-start: var(--_es);
        --md-outlined-text-field-container-shape-start-start: var(--_ss);
        --md-outlined-text-field-container-shape-start-end: var(--_se);
        --md-outlined-text-field-container-shape-end-end: var(--_ee);
        --md-outlined-text-field-container-shape-end-start: var(--_es);
      }
      ::slotted(:first-child) {
        --_ss: var(--_outer);
        --_se: var(--_outer);
      }
      ::slotted(:last-child) {
        --_es: var(--_outer);
        --_ee: var(--_outer);
      }
      :host([horizontal]) {
        display: flex;
      }
      :host([horizontal]) ::slotted(*) {
        flex: 1;
        min-width: 0;
      }
      :host([horizontal]) ::slotted(:first-child) {
        --_ss: var(--_outer);
        --_es: var(--_outer);
        --_se: var(--_inner);
      }
      :host([horizontal]) ::slotted(:last-child) {
        --_se: var(--_outer);
        --_ee: var(--_outer);
        --_es: var(--_inner);
      }
      ::slotted(:only-child) {
        --m3-text-field-shape-start-start: initial;
        --m3-text-field-shape-start-end: initial;
        --m3-text-field-shape-end-end: initial;
        --m3-text-field-shape-end-start: initial;
      }
      ::slotted(md-filled-text-field:only-child),
      ::slotted(md-outlined-text-field:only-child) {
        --md-filled-text-field-container-shape-start-start: initial;
        --md-filled-text-field-container-shape-start-end: initial;
        --md-filled-text-field-container-shape-end-end: initial;
        --md-filled-text-field-container-shape-end-start: initial;
        --md-outlined-text-field-container-shape-start-start: initial;
        --md-outlined-text-field-container-shape-start-end: initial;
        --md-outlined-text-field-container-shape-end-end: initial;
        --md-outlined-text-field-container-shape-end-start: initial;
      }
    `,
  ];
  render() {
    return html`<slot></slot>`;
  }
}
register("m3-text-field-group", M3TextFieldGroup);
