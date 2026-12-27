import "./icon.js";
import { html, css, unsafeCSS, nothing } from "lit";
import { live } from "lit/directives/live.js";
import "@kyralabs/m3e-elements/time-picker.js";
import "@kyralabs/m3e-elements/time-scroll.js";
import "@kyralabs/m3e-elements/time-input.js";
import { timePickerStyles } from "./generated/reference-styles.js";
import { M3Input } from "./input-core.js";
import { emit, register } from "./shared.js";
import "@material/web/button/filled-button.js";
import "@material/web/button/text-button.js";
import "@material/web/iconbutton/icon-button.js";
import "@material/web/textfield/outlined-text-field.js";

const dateKey = (date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
const parseDate = (value) => {
  const date = /^\d{4}-\d{2}-\d{2}$/.test(value)
    ? new Date(`${value}T12:00:00`)
    : new Date();
  return Number.isNaN(date.getTime()) ? new Date() : date;
};
const pickerStyles = css`
  :host([variant="docked"]) {
    position: relative;
  }
  :host([variant="full-screen"]) dialog {
    width: 100vw;
    height: 100dvh;
    max-width: 100vw;
    max-height: 100dvh;
    margin: 0;
    border-radius: 0;
    padding: 16px;
  }
  :host([variant="docked"]) dialog {
    position: absolute;
    inset: calc(100% + 4px) auto auto 0;
    margin: 0;
    z-index: 10;
    box-shadow: none;
  }
  .icon {
    border: 0;
    border-radius: 50%;
    width: 48px;
    height: 48px;
    display: grid;
    place-items: center;
    color: var(--md-sys-color-on-surface, #1d1b20);
    background: var(--md-sys-color-surface-container-high, #ece6f0);
    font-size: 22px;
    flex: none;
  }
  dialog {
    color: inherit;
    border: 0;
    background: var(--md-sys-color-surface-container-high, #ece6f0);
    border-radius: 28px;
    padding: 24px;
    width: min(420px, calc(100vw - 32px));
    max-height: 90dvh;
    overflow: auto;
    opacity: 0;
    scale: 0.96;
    transition:
      opacity var(--m3e-sys-motion-spring-fast-effects-duration, 150ms)
        var(--m3e-sys-motion-spring-fast-effects-easing, ease),
      scale var(--m3e-sys-motion-spring-default-spatial-duration, 350ms)
        var(--m3e-sys-motion-spring-default-spatial-easing, ease),
      display var(--m3e-sys-motion-spring-fast-effects-duration, 150ms)
        allow-discrete,
      overlay var(--m3e-sys-motion-spring-fast-effects-duration, 150ms)
        allow-discrete;
  }
  dialog[open] {
    opacity: 1;
    scale: 1;
  }
  @starting-style {
    dialog[open] {
      opacity: 0;
      scale: 0.96;
    }
  }
  dialog::backdrop {
    background: color-mix(
      in srgb,
      var(--md-sys-color-scrim, #000) 32%,
      transparent
    );
    opacity: 0;
    transition:
      opacity var(--m3e-sys-motion-spring-fast-effects-duration, 150ms)
        var(--m3e-sys-motion-spring-fast-effects-easing, ease),
      display var(--m3e-sys-motion-spring-fast-effects-duration, 150ms)
        allow-discrete,
      overlay var(--m3e-sys-motion-spring-fast-effects-duration, 150ms)
        allow-discrete;
  }
  dialog[open]::backdrop {
    opacity: 1;
  }
  @starting-style {
    dialog[open]::backdrop {
      opacity: 0;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    dialog,
    dialog::backdrop {
      transition: none;
    }
  }
  .panel {
    color: inherit;
    border-radius: 28px;
    background: var(--md-sys-color-surface-container-high, #ece6f0);
    padding: 20px;
    min-width: 280px;
    max-width: 380px;
  }
  dialog .panel {
    background: none;
    padding: 0;
    min-width: 0;
  }
  .headline {
    font-size: 28px;
    line-height: 1.2;
    margin: 12px 0 16px;
    font-weight: 500;
  }
  .bar,
  .actions {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }
  .actions {
    justify-content: end;
    margin-top: 20px;
  }
  .grid {
    display: grid;
    grid-template-columns: repeat(7, minmax(0, 1fr));
    gap: 2px;
    align-items: center;
    text-align: center;
  }
  .weekday {
    font-size: 12px;
    padding: 8px 0;
  }
  .day {
    aspect-ratio: 1;
    background: transparent;
    border: 0;
    color: inherit;
    border-radius: 50%;
    padding: 0;
    font-size: 13px;
    min-width: 0;
  }
  .day.outside {
    color: var(--md-sys-color-on-surface-variant);
    opacity: 0.7;
  }
  .day:hover {
    background: var(--md-sys-color-surface-container-highest, #e6e0e9);
  }
  .day[aria-pressed="true"],
  .selected {
    background: var(--md-sys-color-primary, #6750a4);
    color: var(--md-sys-color-on-primary, #fff);
  }
  .day.in-range {
    background: var(--md-sys-color-secondary-container, #e8def8);
    color: var(--md-sys-color-on-secondary-container, #1d192b);
    border-radius: 0;
  }
  .day.today {
    outline: 1px solid var(--md-sys-color-primary, #6750a4);
    outline-offset: -1px;
  }
  .month {
    border: 0;
    background: transparent;
    color: inherit;
    font: inherit;
    max-width: 65%;
  }
  .picker-input {
    min-height: 48px;
    border-radius: 12px;
    border: 1px solid var(--md-sys-color-outline, #79747e);
    padding: 8px;
    background: var(--md-sys-color-surface, #fef7ff);
    color: inherit;
    width: 100%;
  }
  .error {
    color: var(--md-sys-color-error, #b3261e);
    font-size: 12px;
  }
`;

const pickerFieldStyles = css`
  :host {
    min-width: 0;
    width: 312px;
    max-width: 100%;
  }
  .picker-field {
    width: 100%;
    --md-outlined-text-field-container-shape: 4px;
    --md-outlined-text-field-trailing-icon-color: var(
      --md-sys-color-on-surface-variant
    );
  }
  .picker-field.active {
    --md-outlined-text-field-outline-color: var(--md-sys-color-primary);
    --md-outlined-text-field-hover-outline-color: var(--md-sys-color-primary);
    --md-outlined-text-field-outline-width: 2px;
    --md-outlined-text-field-hover-outline-width: 2px;
    --md-outlined-text-field-label-text-color: var(--md-sys-color-primary);
    --md-outlined-text-field-hover-label-text-color: var(
      --md-sys-color-primary
    );
  }
  .launch-icon.open {
    border-radius: 50%;
    background: color-mix(
      in srgb,
      var(--md-sys-color-on-surface-variant, #49454f) 12%,
      transparent
    );
  }
`;

const dateFieldStyles = css`
  :host([range]) {
    width: 360px;
  }
  .visually-hidden {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }
  :host([variant="docked"]) dialog {
    inset: calc(100% + 2px) auto auto 50%;
    translate: -50% 0;
    width: min(360px, calc(100vw - 24px));
    max-height: none;
    padding: 0;
    overflow: visible;
    border-radius: var(--md-sys-shape-corner-large, 16px);
    background: var(--md-sys-color-surface-container-high, #ece6f0);
    box-shadow: var(--m3e-sys-elevation-level3-shadow, none);
    transform-origin: top left;
  }
  .docked {
    display: flex;
    flex-direction: column;
    padding-block: 4px 4px;
    color: var(--md-sys-color-on-surface, #1d1b20);
  }
  .docked-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 56px;
  }
  .docked-control {
    display: flex;
    align-items: center;
    min-width: 0;
  }
  .docked-control.hidden {
    visibility: hidden;
  }
  .docked-control md-icon-button {
    flex-shrink: 0;
    color: var(--md-sys-color-on-surface-variant, #49454f);
    --md-icon-button-icon-color: var(--md-sys-color-on-surface-variant);
  }
  .docked-control .concealed {
    visibility: hidden;
  }
  .docked-menu {
    position: relative;
    display: inline-flex;
    align-items: center;
    gap: 2px;
    height: 40px;
    padding: 0 4px 0 8px;
    border: 0;
    border-radius: 20px;
    background: transparent;
    color: var(--md-sys-color-on-surface-variant, #49454f);
    font: inherit;
    font-size: var(--md-sys-typescale-label-large-size, 14px);
    font-weight: var(--md-sys-typescale-label-large-weight, 500);
    letter-spacing: 0.1px;
    cursor: pointer;
  }
  .docked-menu m3-icon {
    --m3-icon-size: 18px;
  }
  .docked-menu:hover,
  .docked-list button:hover,
  .docked .day:hover:not(:disabled) {
    background-image: linear-gradient(
      color-mix(in srgb, currentColor 8%, transparent),
      color-mix(in srgb, currentColor 8%, transparent)
    );
  }
  .docked-menu:focus-visible,
  .docked-list button:focus-visible,
  .docked .day:focus-visible {
    outline: 3px solid var(--md-sys-color-secondary, #625b71);
    outline-offset: 0;
  }
  .docked .grid {
    gap: 0;
    padding-inline: 12px;
  }
  .docked .weekday {
    display: grid;
    place-items: center;
    height: 48px;
    padding: 0;
    font-size: var(--md-sys-typescale-body-large-size, 16px);
    color: var(--md-sys-color-on-surface, #1d1b20);
  }
  .docked .day {
    width: min(40px, 100%);
    height: 40px;
    min-width: 0;
    min-height: 0;
    margin: 4px auto;
    aspect-ratio: auto;
    font: inherit;
    font-size: var(--md-sys-typescale-body-large-size, 16px);
    cursor: pointer;
  }
  .docked .day:hover {
    background-color: transparent;
  }
  .docked .day.outside {
    color: var(--md-sys-color-on-surface, #1d1b20);
    opacity: 0.38;
  }
  .docked .day.today {
    color: var(--md-sys-color-primary, #6750a4);
    outline: 1px solid var(--md-sys-color-primary, #6750a4);
    outline-offset: -1px;
  }
  .docked .day[aria-pressed="true"] {
    background-color: var(--md-sys-color-primary, #6750a4);
    color: var(--md-sys-color-on-primary, #fff);
    opacity: 1;
  }
  .docked .day.in-range {
    width: 100%;
    border-radius: 0;
    background-color: var(--md-sys-color-secondary-container, #e8def8);
    color: var(--md-sys-color-on-secondary-container, #1d192b);
  }
  .docked .day:disabled {
    opacity: 0.38;
    cursor: default;
  }
  .panel {
    max-width: 360px;
    margin-inline: auto;
  }
  .grid {
    gap: 0;
  }
  .day {
    position: relative;
    isolation: isolate;
    min-height: 40px;
    font-size: var(--md-sys-typescale-body-large-size, 16px);
  }
  .day[data-range-edge]::before {
    content: "";
    position: absolute;
    inset-block: 0;
    inset-inline: 50% 0;
    background: var(--md-sys-color-secondary-container);
    z-index: -2;
  }
  .day[data-range-edge="end"]::before {
    inset-inline: 0 50%;
  }
  .day[data-range-edge]::after {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: 50%;
    background: var(--md-sys-color-primary);
    z-index: -1;
  }
  .docked .day[data-range-edge]::before {
    inset-inline-end: -4px;
  }
  .docked .day[data-range-edge="end"]::before {
    inset-inline: -4px 50%;
  }
  :host([range]) .headline {
    font-size: var(--md-sys-typescale-title-large-size, 22px);
    line-height: 28px;
  }
  .bar {
    gap: 0;
  }
  .month {
    min-width: 0;
  }
  .picker-input {
    margin-block: 4px 12px;
  }
  @media (max-width: 359px) {
    .month {
      font-size: 14px;
    }
    .docked-control md-icon-button {
      width: 32px;
    }
    .docked-menu {
      padding-inline: 2px;
    }
    .docked .grid {
      padding-inline: 4px;
    }
  }
  .docked-list {
    position: relative;
    display: flex;
    flex-direction: column;
    height: 336px;
    overflow-y: auto;
    padding-block: 8px;
    border-block: 1px solid var(--md-sys-color-outline-variant, #cac4d0);
    scrollbar-width: thin;
  }
  .docked-list button {
    display: flex;
    align-items: center;
    gap: 16px;
    flex: none;
    min-height: 48px;
    padding: 0 16px;
    border: 0;
    background: transparent;
    color: var(--md-sys-color-on-surface, #1d1b20);
    font: inherit;
    font-size: var(--md-sys-typescale-body-large-size, 16px);
    text-align: start;
    cursor: pointer;
  }
  .docked-list button m3-icon {
    visibility: hidden;
  }
  .docked-list button[aria-selected="true"] {
    background-color: var(--md-sys-color-surface-container-highest, #e6e0e9);
  }
  .docked-list button[aria-selected="true"] m3-icon {
    visibility: visible;
  }
  .docked-actions {
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    padding: 4px 12px 8px;
  }
  .docked .error {
    margin: 4px 16px 0;
  }
`;

class M3Picker extends M3Input {
  static properties = {
    variant: { type: String, reflect: true },
    open: { type: Boolean, reflect: true },
    inline: { type: Boolean, reflect: true },
    draft: { state: true },
    error: { state: true },
  };
  static styles = [M3Input.styles, pickerStyles, pickerFieldStyles];
  constructor() {
    super();
    this.variant = "input";
    this.open = false;
    this.inline = false;
    this.draft = "";
    this.error = "";
    this.outsideClick = (event) => {
      if (
        this.variant === "docked" &&
        this.open &&
        !event.composedPath().includes(this)
      )
        this.close();
    };
  }
  connectedCallback() {
    super.connectedCallback();
    this.ownerDocument.addEventListener("pointerdown", this.outsideClick);
  }
  disconnectedCallback() {
    this.ownerDocument.removeEventListener("pointerdown", this.outsideClick);
    super.disconnectedCallback();
  }
  show() {
    if (this.disabled || this.formDisabled) return;
    this.resetDraft();
    this.open = true;
  }
  close() {
    this.open = false;
  }
  resetDraft() {
    this.draft = this.value;
    this.error = "";
  }
  commit() {
    this.value = this.draft;
    this.close();
    this.updateComplete.then(() => {
      this.syncForm();
      emit(this, "input", { value: this.value });
      emit(this, "change", { value: this.value });
    });
  }
  updated(changed) {
    super.updated(changed);
    const dialog = this.renderRoot.querySelector("dialog");
    if (dialog && this.open && !dialog.open && this.isConnected) {
      if (this.variant === "docked") dialog.show();
      else dialog.showModal();
    } else if (dialog?.open && !this.open) dialog.close();
    if (this.inline && changed.has("value") && !this.open) this.resetDraft();
  }
  focus(options) {
    this.renderRoot?.querySelector(".picker-field")?.focus(options);
  }
  renderPickerField(value, format, error = "") {
    return html`<md-outlined-text-field
      class="picker-field ${this.open ? "active" : ""}"
      label=${this.label || this.inputType}
      .value=${live(value)}
      placeholder=${this.placeholder || format}
      supporting-text=${format}
      error-text=${error}
      ?error=${Boolean(error)}
      ?disabled=${this.disabled || this.formDisabled}
      ?required=${this.required}
      autocomplete="off"
      @input=${this.onInput}
      @change=${this.onChange}
      @keydown=${(event) => {
        if (event.key === "ArrowDown" && event.altKey) {
          event.preventDefault();
          this.show();
        }
      }}
    >
      <md-icon-button
        slot="trailing-icon"
        class="launch-icon ${this.open ? "open" : ""}"
        aria-label=${`Open ${this.label || this.inputType} picker`}
        aria-haspopup="dialog"
        aria-expanded=${String(this.open)}
        ?disabled=${this.disabled || this.formDisabled}
        @click=${() => (this.open ? this.close() : this.show())}
      >
        <m3-icon name=${this.inputType === "date" ? "calendar_today" : "schedule"}></m3-icon>
      </md-icon-button>
    </md-outlined-text-field>`;
  }
  render() {
    if (this.open) this.hasOpened = true;
    return html`${this.renderField()}
      ${this.inline
        ? this.renderPanel()
        : html`<dialog
            aria-label=${this.label || `${this.inputType} picker`}
            @cancel=${() => this.close()}
            @keydown=${(event) => {
              if (event.key === "Escape" && this.variant === "docked")
                this.close();
            }}
            @close=${() => {
              if (!this.renderRoot.querySelector("dialog").open) this.close();
            }}
          >
            ${this.open || this.hasOpened ? this.renderPanel() : ""}
          </dialog>`}`;
  }
}

export class M3DatePicker extends M3Picker {
  static properties = {
    range: { type: Boolean, reflect: true },
    endValue: { type: String, attribute: "end-value" },
    endName: { type: String, attribute: "end-name" },
    draftEnd: { state: true },
    month: { state: true },
    calendarInputMode: { state: true },
    fieldText: { state: true },
    fieldError: { state: true },
    dockedView: { state: true },
  };
  static styles = [M3Picker.styles, dateFieldStyles];
  constructor() {
    super();
    this.variant = "calendar";
    this.range = false;
    this.endValue = "";
    this.endName = "";
    this.month = new Date();
    this.draftEnd = "";
    this.calendarInputMode = false;
    this.fieldText = "";
    this.fieldError = "";
    this.dockedView = "days";
  }
  get inputType() {
    return "date";
  }
  willUpdate(changed) {
    super.willUpdate(changed);
    if (
      !this.typing &&
      (changed.has("value") || changed.has("endValue") || changed.has("range"))
    ) {
      this.fieldText = this.formatField();
      this.fieldError = "";
    }
    if (changed.has("open") && !this.open) this.dockedView = "days";
  }
  onInput(event) {
    const text = event.target.value;
    this.fieldText = text;
    this.fieldError = "";
    this.typing = true;
    if (this.range) {
      const [start = "", end = ""] = text.split(/\s+[–-]\s+/);
      const startKey = this.parseText(start);
      const endKey = this.parseText(end);
      if (!text.trim()) {
        this.value = "";
        this.endValue = "";
      } else if (startKey) {
        this.value = startKey;
        this.endValue = endKey || "";
      }
    } else {
      const key = this.parseText(text);
      if (!text.trim()) this.value = "";
      else if (key) this.value = key;
    }
    if (this.open && this.validDate(this.value)) {
      this.draft = this.value;
      this.draftEnd = this.endValue;
      this.month = parseDate(this.value);
    }
    this.updateComplete.then(() => {
      this.typing = false;
    });
  }
  onChange() {
    const { placeholder } = this.datePattern;
    const text = this.fieldText.trim();
    const parts = this.range ? text.split(/\s+[–-]\s+/) : [text];
    if (!text) this.fieldError = "";
    else if (parts.some((part) => part && !this.parseText(part)))
      this.fieldError = `Invalid format. Use ${placeholder}`;
    else if (
      parts.some((part) => part && !this.validDate(this.parseText(part)))
    )
      this.fieldError = "Date is out of range";
    else this.fieldText = this.formatField();
    this.syncForm();
    emit(this, "change", { value: this.value });
  }
  renderField() {
    const { placeholder } = this.datePattern;
    const format = this.range ? `${placeholder} – ${placeholder}` : placeholder;
    return this.renderPickerField(this.fieldText, format, this.fieldError);
  }
  resetDraft() {
    super.resetDraft();
    this.draftEnd = this.endValue;
    this.month = parseDate(this.value);
    this.calendarInputMode =
      this.variant === "input" || this.variant === "modal-input";
    if (this.variant === "full-screen") this.range = true;
  }
  validDate(value) {
    return (
      /^\d{4}-\d{2}-\d{2}$/.test(value) &&
      dateKey(parseDate(value)) === value &&
      (!this.min || value >= this.min) &&
      (!this.max || value <= this.max)
    );
  }
  syncForm() {
    const field = this.renderRoot.querySelector(".picker-field");
    if (!field) return;
    if (this.disabled || this.formDisabled) {
      this.internals.setFormValue(null);
      this.internals.setValidity({});
      return;
    }
    if (this.range) {
      const data = new FormData();
      if (this.name) data.append(this.name, this.value);
      if (this.endName || this.name)
        data.append(this.endName || `${this.name}-end`, this.endValue);
      this.internals.setFormValue(data);
    } else this.internals.setFormValue(this.value);
    const { placeholder } = this.datePattern;
    if (this.required && (!this.value || (this.range && !this.endValue)))
      this.internals.setValidity(
        { valueMissing: true },
        this.range ? "Select a date range." : "Select a date.",
        field,
      );
    else if (
      this.fieldError ||
      (this.value && !this.validDate(this.value)) ||
      (this.fieldText.trim() && !this.value)
    )
      this.internals.setValidity(
        { customError: true },
        this.fieldError || `Enter a date as ${placeholder}.`,
        field,
      );
    else if (
      this.range &&
      ((this.endValue && this.value && this.endValue < this.value) ||
        (this.endValue && !this.validDate(this.endValue)))
    )
      this.internals.setValidity(
        { customError: true },
        "Select a valid date range.",
        field,
      );
    else this.internals.setValidity({});
  }
  formResetCallback() {
    super.formResetCallback();
    this.endValue = this.getAttribute("end-value") || "";
  }
  moveMonth(amount) {
    this.month = new Date(
      this.month.getFullYear(),
      this.month.getMonth() + amount,
      1,
      12,
    );
  }
  selectDate(value) {
    if (this.range) {
      if (!this.draft || this.draftEnd || value < this.draft) {
        this.draft = value;
        this.draftEnd = "";
      } else this.draftEnd = value;
    } else this.draft = value;
    this.error = "";
  }
  commit() {
    if (
      !this.validDate(this.draft) ||
      (this.range &&
        (!this.validDate(this.draftEnd) || this.draftEnd < this.draft))
    ) {
      this.error = "Select a valid date" + (this.range ? " range." : ".");
      return;
    }
    if (this.range) this.endValue = this.draftEnd;
    super.commit();
  }
  get locale() {
    return (
      this.closest("[lang]")?.lang ||
      this.ownerDocument.documentElement.lang ||
      navigator.language
    );
  }
  get datePattern() {
    const parts = new Intl.DateTimeFormat(this.locale, {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).formatToParts(new Date(2025, 7, 17, 12));
    const order = parts
      .filter((part) => part.type !== "literal")
      .map((part) => part.type);
    const placeholder = parts
      .map((part) =>
        part.type === "literal"
          ? part.value
          : { year: "YYYY", month: "MM", day: "DD" }[part.type],
      )
      .join("");
    return { order, placeholder };
  }
  formatDate(value) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return value || "";
    return new Intl.DateTimeFormat(this.locale, {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(parseDate(value));
  }
  parseText(text) {
    if (/^\d{4}-\d{2}-\d{2}$/.test(text)) {
      return dateKey(parseDate(text)) === text ? text : null;
    }
    const numbers = text.match(/\d+/g);
    if (!numbers || numbers.length !== 3) return null;
    const parts = {};
    this.datePattern.order.forEach((type, index) => {
      parts[type] = Number(numbers[index]);
    });
    const date = new Date(parts.year, parts.month - 1, parts.day, 12);
    if (
      String(parts.year).length !== 4 ||
      date.getFullYear() !== parts.year ||
      date.getMonth() !== parts.month - 1 ||
      date.getDate() !== parts.day
    )
      return null;
    return dateKey(date);
  }
  formatField() {
    if (!this.range) return this.formatDate(this.value);
    if (!this.value && !this.endValue) return "";
    return `${this.formatDate(this.value)} – ${this.formatDate(this.endValue)}`;
  }
  formatHeadline(value) {
    if (!this.validDate(value)) return "";
    return new Intl.DateTimeFormat(this.locale, {
      month: "short",
      day: "numeric",
      year: "numeric",
    }).format(parseDate(value));
  }
  renderDateInput(label, property) {
    const value = this[property];
    const display = this.validDate(value) ? this.formatDate(value) : value;
    return html`<label>${label}<input
      class="picker-input"
      type="text"
      placeholder=${this.datePattern.placeholder}
      autocomplete="off"
      spellcheck="false"
      .value=${live(display)}
      @input=${(event) => {
        const text = event.target.value;
        this[property] = this.parseText(text) || text;
        this.error = "";
      }}
    /></label>`;
  }
  renderCalendar() {
    const y = this.month.getFullYear(),
      m = this.month.getMonth();
    return html`<div class="bar">
        <button
          class="icon"
          type="button"
          aria-label="Previous month"
          @click=${() => this.moveMonth(-1)}
        >
          <m3-icon name="chevron_left"></m3-icon></button
        ><select
          class="month"
          aria-label="Month"
          .value=${String(m)}
          @change=${(event) => {
            this.month = new Date(y, Number(event.target.value), 1, 12);
          }}
        >
          ${Array.from(
            { length: 12 },
            (_, index) =>
              html`<option value=${index} ?selected=${index === m}>
                ${new Date(2026, index, 1).toLocaleDateString(this.locale, {
                  month: "short",
                })}
              </option>`,
          )}
        </select>
        <select
          class="month"
          aria-label="Year"
          .value=${String(y)}
          @change=${(event) => {
            this.month = new Date(Number(event.target.value), m, 1, 12);
          }}
        >
          ${Array.from({ length: 21 }, (_, index) => {
            const year = y - 10 + index;
            return html`<option value=${year} ?selected=${year === y}>
              ${year}
            </option>`;
          })}
        </select>
        <button
          class="icon"
          type="button"
          aria-label="Next month"
          @click=${() => this.moveMonth(1)}
        >
          <m3-icon name="chevron_right"></m3-icon>
        </button>
      </div>
      ${this.renderGrid("short")}`;
  }
  renderGrid(weekdayStyle, fixedWeeks = false) {
    const y = this.month.getFullYear(),
      m = this.month.getMonth();
    const first = new Date(y, m, 1, 12),
      count = new Date(y, m + 1, 0, 12).getDate();
    const today = dateKey(new Date());
    const locale = this.locale;
    const calendarLocale = new Intl.Locale(locale);
    const firstDay =
      (calendarLocale.getWeekInfo?.() || calendarLocale.weekInfo)?.firstDay %
        7 || 0;
    const startOffset = (first.getDay() - firstDay + 7) % 7;
    const weekdays = Array.from({ length: 7 }, (_, index) => {
      const date = new Date(2024, 0, 7 + ((firstDay + index) % 7), 12);
      return {
        short: new Intl.DateTimeFormat(locale, {
          weekday: weekdayStyle,
        }).format(date),
        long: new Intl.DateTimeFormat(locale, { weekday: "long" }).format(
          date,
        ),
      };
    });
    const cells = fixedWeeks ? 42 : Math.ceil((startOffset + count) / 7) * 7;
    return html`<div
        class="grid"
        role="group"
        @keydown=${this.navigateCalendar}
        @touchstart=${(event) => (this.touchX = event.touches[0].clientX)}
        @touchend=${(event) => {
          const delta = this.touchX - event.changedTouches[0].clientX;
          if (Math.abs(delta) > 40) this.moveMonth(Math.sign(delta));
        }}
        aria-label=${first.toLocaleDateString(this.locale, {
          month: "long",
          year: "numeric",
        })}
      >
        ${weekdays.map(
          (day) =>
            html`<span class="weekday" title=${day.long}
              ><span aria-hidden="true">${day.short}</span
              ><span class="visually-hidden">${day.long}</span></span
            >`,
        )}
        ${Array.from(
          { length: cells },
          (_, index) => {
            const date = new Date(y, m, index - startOffset + 1, 12),
              key = dateKey(date);
            const outside = date.getMonth() !== m;
            const hasRange = this.range && this.draft && this.draftEnd && this.draft < this.draftEnd;
            let edge = nothing;
            if (hasRange && key === this.draft && index % 7 !== 6) edge = "start";
            if (hasRange && key === this.draftEnd && index % 7 !== 0) edge = "end";
            return html`<button
              type="button"
              data-date=${key}
              data-range-edge=${edge}
              class="day ${outside ? "outside" : ""} ${key === today
                ? "today"
                : ""} ${this.range &&
              this.draft &&
              this.draftEnd &&
              key > this.draft &&
              key < this.draftEnd
                ? "in-range"
                : ""}"
              aria-label=${date.toLocaleDateString(this.locale, {
                dateStyle: "full",
              })}
              aria-current=${key === today ? "date" : "false"}
              aria-pressed=${key === this.draft || key === this.draftEnd}
              ?disabled=${Boolean(
                (this.min && key < this.min) || (this.max && key > this.max),
              )}
              @click=${() => {
                if (outside) this.month = date;
                this.selectDate(key);
              }}
            >
              ${date.getDate()}
            </button>`;
          },
        )}
      </div>`;
  }
  async navigateCalendar(event) {
    const key = event.target.dataset.date;
    const directions = {
      ArrowLeft: -1,
      ArrowRight: 1,
      ArrowUp: -7,
      ArrowDown: 7,
    };
    if (!key) return;
    if (event.key === "Home" || event.key === "End") {
      event.preventDefault();
      const date = parseDate(key);
      date.setDate(
        event.key === "Home"
          ? 1
          : new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate(),
      );
      const next = dateKey(date);
      this.month = date;
      await this.updateComplete;
      this.renderRoot.querySelector(`[data-date="${next}"]`)?.focus();
      return;
    }
    if (event.key === "PageUp" || event.key === "PageDown") {
      event.preventDefault();
      this.moveMonth(event.key === "PageUp" ? -1 : 1);
      await this.updateComplete;
      this.renderRoot.querySelector(".day:not(:disabled)")?.focus();
      return;
    }
    if (!(event.key in directions)) return;
    event.preventDefault();
    const date = parseDate(key);
    const rtl = getComputedStyle(this).direction === "rtl";
    const delta =
      directions[event.key] *
      (rtl && Math.abs(directions[event.key]) === 1 ? -1 : 1);
    date.setDate(date.getDate() + delta);
    const next = dateKey(date);
    if ((this.min && next < this.min) || (this.max && next > this.max)) return;
    this.month = date;
    await this.updateComplete;
    this.renderRoot.querySelector(`[data-date="${next}"]`)?.focus();
  }
  updated(changed) {
    super.updated(changed);
    if (this.variant !== "docked" || !this.open) return;
    if (changed.has("open")) {
      const dialog = this.renderRoot.querySelector("dialog");
      if (dialog.getBoundingClientRect().bottom > window.innerHeight)
        dialog.scrollIntoView({ block: "nearest" });
      requestAnimationFrame(() =>
        (
          this.renderRoot.querySelector('.docked .day[aria-pressed="true"]') ||
          this.renderRoot.querySelector('.docked .day[aria-current="date"]') ||
          this.renderRoot.querySelector(".docked .day:not(.outside)")
        )?.focus({ preventScroll: true }),
      );
    }
    if (changed.has("dockedView") && this.dockedView !== "days") {
      const list = this.renderRoot.querySelector(".docked-list");
      const selected = list?.querySelector('[aria-selected="true"]');
      if (!selected) return;
      list.scrollTop =
        selected.offsetTop - (list.clientHeight - selected.offsetHeight) / 2;
      selected.focus({ preventScroll: true });
    }
  }
  toggleDockedView(view) {
    this.dockedView = this.dockedView === view ? "days" : view;
  }
  renderDockedList(view) {
    const y = this.month.getFullYear(),
      m = this.month.getMonth();
    const minYear = this.min ? parseDate(this.min).getFullYear() : y - 100;
    const maxYear = this.max ? parseDate(this.max).getFullYear() : y + 100;
    const items =
      view === "months"
        ? Array.from({ length: 12 }, (_, index) => ({
            value: index,
            label: new Intl.DateTimeFormat(this.locale, {
              month: "long",
            }).format(new Date(2024, index, 1, 12)),
            selected: index === m,
            pick: () => (this.month = new Date(y, index, 1, 12)),
          }))
        : Array.from({ length: maxYear - minYear + 1 }, (_, index) => {
            const year = minYear + index;
            return {
              value: year,
              label: String(year),
              selected: year === y,
              pick: () => (this.month = new Date(year, m, 1, 12)),
            };
          });
    return html`<div
      class="docked-list"
      role="listbox"
      aria-label=${view === "months" ? "Month" : "Year"}
      @keydown=${(event) => {
        if (!["ArrowDown", "ArrowUp"].includes(event.key)) return;
        event.preventDefault();
        const options = [
          ...this.renderRoot.querySelectorAll(".docked-list [role=option]"),
        ];
        const index = options.indexOf(this.renderRoot.activeElement);
        options[
          Math.min(
            options.length - 1,
            Math.max(0, index + (event.key === "ArrowDown" ? 1 : -1)),
          )
        ]?.focus();
      }}
    >
      ${items.map(
        (item) =>
          html`<button
            type="button"
            role="option"
            aria-selected=${String(item.selected)}
            tabindex=${item.selected ? "0" : "-1"}
            @click=${() => {
              item.pick();
              this.dockedView = "days";
            }}
          >
            <m3-icon name="check" aria-hidden="true"></m3-icon>${item.label}
          </button>`,
      )}
    </div>`;
  }
  renderDocked() {
    const y = this.month.getFullYear();
    const days = this.dockedView === "days";
    const monthLabel = new Intl.DateTimeFormat(this.locale, {
      month: "short",
    }).format(this.month);
    const monthName = new Intl.DateTimeFormat(this.locale, {
      month: "long",
    }).format(this.month);
    const control = (view, label, name, step, unit) =>
      html`<div class="docked-control ${days || this.dockedView === view ? "" : "hidden"}">
        <md-icon-button
          class=${days ? "" : "concealed"}
          aria-label=${`Previous ${unit}`}
          ?disabled=${!days}
          @click=${() => this.moveMonth(-step)}
          ><m3-icon name="chevron_left"></m3-icon
        ></md-icon-button>
        <button
          type="button"
          class="docked-menu"
          aria-label=${`Select ${unit}, ${name}`}
          aria-haspopup="listbox"
          aria-expanded=${String(this.dockedView === view)}
          @click=${() => this.toggleDockedView(view)}
        >
          ${label}<m3-icon name="arrow_drop_down" aria-hidden="true"></m3-icon>
        </button>
        <md-icon-button
          class=${days ? "" : "concealed"}
          aria-label=${`Next ${unit}`}
          ?disabled=${!days}
          @click=${() => this.moveMonth(step)}
          ><m3-icon name="chevron_right"></m3-icon
        ></md-icon-button>
      </div>`;
    return html`<div class="docked">
      <div class="docked-header">
        ${control("months", monthLabel, monthName, 1, "month")}
        ${control("years", String(y), String(y), 12, "year")}
      </div>
      ${days
        ? this.renderGrid("narrow", true)
        : this.renderDockedList(this.dockedView)}
      ${this.error ? html`<p role="alert" class="error">${this.error}</p>` : ""}
      <div class="docked-actions">
        <md-text-button
          @click=${() => {
            this.resetDraft();
            this.close();
          }}
          >Cancel</md-text-button
        ><md-text-button @click=${this.commit}>OK</md-text-button>
      </div>
    </div>`;
  }
  renderPanel() {
    if (this.variant === "docked" && !this.inline) return this.renderDocked();
    return html`<div class="panel">
      ${!this.inline && this.variant !== "docked"
        ? html`<button
            type="button"
            class="icon"
            aria-label="Close date picker"
            @click=${this.close}
          >
            <m3-icon name="close"></m3-icon>
          </button>`
        : ""}
      <div class="bar">
        <span>${this.calendarInputMode
          ? this.range ? "Enter dates" : "Enter date"
          : this.range ? "Select dates" : "Select date"}</span
        ><button
          type="button"
          class="icon"
          aria-label=${this.calendarInputMode
            ? "Calendar mode"
            : "Text input mode"}
          @click=${() => {
            this.calendarInputMode = !this.calendarInputMode;
            if (this.validDate(this.draft)) this.month = parseDate(this.draft);
          }}
        >
          <m3-icon
            name=${this.calendarInputMode ? "calendar_month" : "edit"}
          ></m3-icon>
        </button>
      </div>
      <div class="headline">
        ${this.formatHeadline(this.draft) || (this.range ? "Start date" : "Select a date")}${this.range
          ? ` – ${this.formatHeadline(this.draftEnd) || "End date"}`
          : ""}
      </div>
      ${this.calendarInputMode
        ? html`${this.renderDateInput(this.range ? "Start date" : "Date", "draft")}${this.range
              ? this.renderDateInput("End date", "draftEnd")
              : ""}`
        : this.renderCalendar()}${this.error
        ? html`<p role="alert" class="error">${this.error}</p>`
        : ""}
      <div
        role="separator"
        style="height:1px;background:var(--md-sys-color-outline-variant);margin-top:16px"
      ></div>
      <div class="actions">
        <md-text-button
          @click=${() => {
            this.resetDraft();
            this.close();
          }}
          >Cancel</md-text-button
        ><md-filled-button @click=${this.commit}>OK</md-filled-button>
      </div>
    </div>`;
  }
}

export class M3TimePicker extends M3Picker {
  static properties = {
    format: { type: Number },
    orientation: { type: String, reflect: true },
    hour: { state: true },
    minute: { state: true },
    period: { state: true },
    selecting: { state: true },
    mode: { state: true },
    wideViewport: { state: true },
  };
  static styles = [
    // Keep the input reset below the reference styles so the dial and keyboard
    // controls retain their own typography, colors and dimensions.
    css`@layer m3e.tokens, m3e.base, m3e.components;`,
    M3Input.styles.map((style) => css`@layer m3e.base { ${style} }`),
    pickerStyles,
    pickerFieldStyles,
    unsafeCSS(timePickerStyles),
    css`
      :host {
        --m3-time-picker-width: 304px;
      }
      dialog {
        width: min(var(--m3-time-picker-width), calc(100vw - 24px));
        min-height: min(472px, calc(100dvh - 24px));
        background: var(
          --m3e-comp-time-picker-vibrant-dialog-container-color,
          var(--md-sys-color-surface-container)
        );
        padding: 12px;
      }
      dialog:has(m3e-time-input, m3e-time-scroll) {
        min-height: 0;
        width: min(304px, calc(100vw - 24px));
      }
      dialog:has(m3e-time-picker[layout="horizontal"]) {
        --m3-time-picker-width: 572px;
        min-height: 0;
      }
      @media (max-width: 327px) {
        dialog {
          --m3e-comp-time-picker-vibrant-time-field-width: 88px;
          --m3e-comp-time-picker-scroll-field-width: 88px;
        }
      }
      .panel {
        max-width: none;
      }
      .actions {
        margin-top: 12px;
      }
      .actions .icon {
        margin-inline-end: auto;
        background: transparent;
      }
      .m3e-time-picker,
      .m3e-time-input,
      .m3e-time-scroll {
        max-inline-size: 100%;
      }
      .m3e-time-picker__dial {
        overflow: hidden;
      }
      .m3e-time-picker__label {
        position: absolute;
      }
    `,
  ];
  constructor() {
    super();
    this.variant = "dial";
    this.orientation = "vertical";
    this.format = 12;
    this.hour = 12;
    this.minute = 0;
    this.period = "AM";
    this.selecting = "hour";
    this.mode = "dial";
    this.updateViewport = () => {
      this.wideViewport = this.viewport.matches;
    };
  }
  connectedCallback() {
    super.connectedCallback();
    this.viewport = this.ownerDocument.defaultView.matchMedia("(min-width: 596px)");
    this.updateViewport();
    this.viewport.addEventListener("change", this.updateViewport);
  }
  disconnectedCallback() {
    this.viewport.removeEventListener("change", this.updateViewport);
    super.disconnectedCallback();
  }
  get inputType() {
    return "time";
  }
  validTime(value) {
    return (
      /^([01]\d|2[0-3]):[0-5]\d$/.test(value) &&
      (!this.min || value >= this.min) &&
      (!this.max || value <= this.max)
    );
  }
  renderField() {
    return this.renderPickerField(this.value, "HH:MM");
  }
  syncForm() {
    const field = this.renderRoot.querySelector(".picker-field");
    if (!field) return;
    const disabled = this.disabled || this.formDisabled;
    this.internals.setFormValue(disabled ? null : this.value);
    if (disabled) this.internals.setValidity({});
    else if (this.value && !this.validTime(this.value))
      this.internals.setValidity(
        { customError: true },
        "Enter a time as HH:MM.",
        field,
      );
    else this.internals.setValidity(field.validity, field.validationMessage, field);
  }
  resetDraft() {
    super.resetDraft();
    this.parseTime(this.value);
    this.selecting = "hour";
    this.mode = ["dial", "input", "scroll"].includes(this.variant)
      ? this.variant
      : "dial";
  }
  parseTime(value) {
    const [h, m] = (/^([01]\d|2[0-3]):[0-5]\d$/.test(value) ? value : "00:00")
      .split(":")
      .map(Number);
    this.hour = this.format === 24 ? h : h % 12 || 12;
    this.minute = m;
    this.period = h >= 12 ? "PM" : "AM";
  }
  serializeTime() {
    const hour =
      this.format === 24
        ? this.hour
        : (this.hour % 12) + (this.period === "PM" ? 12 : 0);
    return `${String(hour).padStart(2, "0")}:${String(this.minute).padStart(2, "0")}`;
  }
  switchMode() {
    if (this.mode === "input") {
      this.parseTime(this.draft);
      this.mode = this.variant === "scroll" ? "scroll" : "dial";
    } else {
      this.draft = this.serializeTime();
      this.mode = "input";
    }
  }
  commit() {
    if (
      this.mode === "input" &&
      this.renderRoot.querySelector('m3e-time-input [aria-invalid="true"]')
    ) {
      this.error = "Select a valid time.";
      return;
    }
    this.draft = this.serializeTime();
    if (!this.validTime(this.draft)) {
      this.error = "Select a valid time.";
      return;
    }
    super.commit();
  }
  handleTimeChange(event) {
    event.stopPropagation();
    const { hour, minute } = event.detail;
    if (!Number.isFinite(hour) || !Number.isFinite(minute)) return;
    this.hour = this.format === 24 ? hour : hour % 12 || 12;
    this.period = hour >= 12 ? "PM" : "AM";
    this.minute = minute;
    this.draft = this.serializeTime();
    this.error = "";
  }
  renderPanel() {
    const hour =
      this.format === 24
        ? this.hour
        : (this.hour % 12) + (this.period === "PM" ? 12 : 0);
    const clock = String(this.format === 24 ? 24 : 12);
    return html`<div class="panel">
      ${this.mode === "input"
        ? html`<m3e-time-input
            vibrant
            ?uncontained=${this.inline}
            .hour=${hour}
            .minute=${this.minute}
            hour-cycle=${clock}
            @change=${this.handleTimeChange}
          ></m3e-time-input>`
        : this.mode === "scroll"
          ? html`<m3e-time-scroll
              vibrant
              ?uncontained=${this.inline}
              .hour=${hour}
              .minute=${this.minute}
              hour-cycle=${clock}
              @change=${this.handleTimeChange}
            ></m3e-time-scroll>`
          : html`<m3e-time-picker
              vibrant
              layout=${this.orientation === "horizontal" && this.wideViewport
                ? "horizontal"
                : "vertical"}
              .hour=${hour}
              .minute=${this.minute}
              hour-cycle=${clock}
              .selection=${this.selecting}
              @selection-change=${(event) => {
                this.selecting = event.detail.value;
              }}
              @change=${this.handleTimeChange}
            ></m3e-time-picker>`}
      ${this.error ? html`<p role="alert" class="error">${this.error}</p>` : ""}
      <div class="actions">
        <button
          class="icon"
          type="button"
          aria-label=${this.mode === "input"
            ? "Toggle dial picker"
            : this.mode === "scroll"
              ? "Toggle input picker"
              : "Toggle input picker"}
          @click=${this.switchMode}
        >
          <m3-icon
            name=${this.mode === "input" ? "schedule" : "keyboard"}
          ></m3-icon>
        </button>
        ${this.inline
          ? ""
          : html`<md-text-button
                @click=${() => {
                  this.resetDraft();
                  this.close();
                }}
                >Cancel</md-text-button
              >
              <md-filled-button @click=${this.commit}>OK</md-filled-button>`}
      </div>
    </div>`;
  }
}
register("m3-date-picker", M3DatePicker);
register("m3-time-picker", M3TimePicker);
