import { LitElement, html, css } from "lit";
import { live } from "lit/directives/live.js";
import { base, register, emit } from "./shared.js";
import "./icon.js";

/** Form-associated native input with a Material container. */
export class M3Input extends LitElement {
  static formAssociated = true;
  static properties = {
    value: { type: String },
    label: { type: String },
    name: { type: String, reflect: true },
    disabled: { type: Boolean, reflect: true },
    required: { type: Boolean, reflect: true },
    min: { type: String },
    max: { type: String },
    placeholder: { type: String },
    options: { attribute: false },
    formDisabled: { state: true },
  };
  static styles = [
    base,
    css`
      :host {
        display: inline-block;
        min-width: 180px;
      }
      label {
        position: relative;
        display: flex;
        flex-direction: column;
        gap: 0;
        font-size: 12px;
        color: var(--md-sys-color-on-surface-variant, #49454f);
      }
      label > span:first-child {
        position: absolute;
        inset-inline-start: 16px;
        inset-block-start: 8px;
        color: var(--md-sys-color-on-surface-variant);
        pointer-events: none;
        line-height: 16px;
      }
      .field {
        display: flex;
        align-items: center;
        gap: 8px;
        min-height: 56px;
        border: 1px solid var(--md-sys-color-outline, #79747e);
        border-radius: var(--m3-text-field-shape, 4px);
        padding: 20px 16px 4px;
        background: var(--md-sys-color-surface, #fef7ff);
      }
      .field:focus-within {
        outline: 2px solid var(--md-sys-color-primary, #6750a4);
        outline-offset: -2px;
      }
      input {
        min-width: 0;
        width: 100%;
        color: var(--md-sys-color-on-surface, #1d1b20);
        background: transparent;
        border: 0;
        outline: none;
        font-size: 16px;
        color-scheme: var(--m3-color-scheme, light);
      }
      input:focus-visible {
        outline: none;
      }
      :host([disabled]) {
        opacity: 0.38;
      }
      :host([type="search"]) .field {
        border: 0;
        border-radius: 28px;
        background: var(--md-sys-color-surface-container-high, #ece6f0);
      }
    `,
  ];
  constructor() {
    super();
    this.internals = this.attachInternals();
    this.value = "";
    this.label = "";
    this.options = [];
    this.disabled = false;
    this.required = false;
    this.formDisabled = false;
  }
  get inputType() {
    return "text";
  }
  get fieldType() {
    return this.inputType === "date" || this.inputType === "time"
      ? "text"
      : this.inputType;
  }
  get fieldPlaceholder() {
    if (this.placeholder) return this.placeholder;
    if (this.inputType === "date") return "YYYY-MM-DD";
    if (this.inputType === "time") return "HH:MM";
    return "";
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
  focus(options) {
    this.renderRoot?.querySelector("input")?.focus(options);
  }
  formDisabledCallback(disabled) {
    this.formDisabled = disabled;
  }
  formResetCallback() {
    this.value = this.getAttribute("value") ?? "";
    this.internals.setFormValue(this.value);
  }
  formStateRestoreCallback(state) {
    if (typeof state === "string") this.value = state;
  }
  updated() {
    this.syncForm();
  }
  syncForm() {
    const input = this.renderRoot.querySelector("input");
    if (!input) return;
    this.internals.setFormValue(
      this.disabled || this.formDisabled ? null : input.value,
    );
    this.internals.setValidity(input.validity, input.validationMessage, input);
  }
  onInput(event) {
    this.value = event.target.value;
    this.syncForm();
  }
  onChange(event) {
    this.value = event.target.value;
    this.syncForm();
    if (!event.composed) emit(this, "change", { value: this.value });
  }
  render() {
    return html`<label
        ><span>${this.label || this.inputType}</span
        ><span class="field" part="field"
          ><slot name="leading"></slot
          ><input
            type=${this.fieldType}
            .value=${live(this.value)}
            ?disabled=${this.disabled || this.formDisabled}
            ?required=${this.required}
            min=${this.fieldType === "text" ? "" : this.min || ""}
            max=${this.fieldType === "text" ? "" : this.max || ""}
            placeholder=${this.fieldPlaceholder}
            autocomplete="off"
            spellcheck="false"
            list=${this.options.length ? "suggestions" : ""}
            @input=${this.onInput}
            @change=${this.onChange}
            @keydown=${(event) => {
              if (event.key === "Enter" && this.inputType === "search")
                emit(this, "search", { value: this.value });
            }} /><slot name="trailing"></slot></span></label
      >${this.options.length
        ? html`<datalist id="suggestions">
            ${this.options.map(
              (value) => html`<option value=${value}></option>`,
            )}
          </datalist>`
        : ""}`;
  }
}
export class M3Search extends M3Input {
  static properties = {
    ...M3Input.properties,
    showAvatar: { type: Boolean, attribute: "show-avatar", reflect: true },
  };
  static styles = [
    ...M3Input.styles,
    css`
      :host {
        display: inline-block;
        min-width: min(360px, 100%);
        max-width: 720px;
        width: min(100%, 720px);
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
      label {
        gap: 0;
      }
      label > span:first-child {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        clip: rect(0 0 0 0);
      }
      :host([type="search"]) .field,
      .field {
        position: relative;
        overflow: hidden;
        border: 0;
        border-radius: 28px;
        min-height: 56px;
        padding: 0 24px;
        gap: 4px;
        background: var(--md-sys-color-surface-container-high, #ece6f0);
      }
      .field::after {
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
      .field:hover::after {
        opacity: 0.08;
      }
      .field:active::after {
        opacity: 0.1;
      }
      .field > * {
        position: relative;
        z-index: 1;
      }
      :host([disabled]) .field:hover::after,
      :host([disabled]) .field:active::after {
        opacity: 0;
      }
      .field:focus-within {
        outline: none;
        padding: 0 12px;
      }
      @media (prefers-reduced-motion: reduce) {
        .field::after {
          transition: none;
        }
      }
      .leading {
        display: grid;
        place-items: center;
        width: 48px;
        height: 48px;
        color: var(--md-sys-color-on-surface-variant, #49454f);
      }
    `,
  ];
  get inputType() {
    return "search";
  }
  constructor() {
    super();
    this.showAvatar = false;
  }
  connectedCallback() {
    super.connectedCallback();
    this.setAttribute("type", "search");
  }
  render() {
    return html`<label
      ><span>${this.label || "Search"}</span
      ><span class="field" part="field"
        ><span class="leading" aria-hidden="true"
          ><m3-icon name="search"></m3-icon></span
        ><input
          type="search"
          .value=${live(this.value)}
          ?disabled=${this.disabled || this.formDisabled}
          ?required=${this.required}
          placeholder=${this.placeholder || this.label || "Search"}
          aria-label=${this.label || "Search"}
          @input=${this.onInput}
          @change=${this.onChange}
          @keydown=${(event) => {
            if (event.key === "Enter")
              emit(this, "search", { value: this.value });
          }} /><slot name="trailing"></slot>${this.showAvatar
          ? html`<span class="avatar"><slot name="avatar"></slot></span>`
          : ""}</span
    ></label>`;
  }
}
export class M3Autocomplete extends M3Input {}
register("m3-search", M3Search);
register("m3-autocomplete", M3Autocomplete);
