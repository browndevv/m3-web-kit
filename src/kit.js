import { LitElement, css, html, nothing } from "lit";
import { base, register, emit } from "./shared.js";
import { MdOutlinedSegmentedButtonSet } from "@material/web/labs/segmentedbuttonset/outlined-segmented-button-set.js";
import "./icon.js";
import "./labs.js";

const densityHeights = {
  0: "48px",
  "-1": "44px",
  "-2": "40px",
  "-3": "36px",
};

export class M3ChipGroup extends LitElement {
  static properties = {
    layout: { type: String, reflect: true },
    type: { type: String, reflect: true },
    label: { type: String },
  };
  static styles = [
    base,
    css`
      :host {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px;
        width: min(360px, 100%);
        min-height: 96px;
      }
      :host([layout="scroll"]) {
        flex-wrap: nowrap;
        overflow-x: auto;
        min-height: 48px;
        height: 48px;
      }
    `,
  ];
  constructor() {
    super();
    this.layout = "wrap";
    this.type = "filter";
    this.label = "Chips";
  }
  render() {
    return html`<div role="group" aria-label=${this.label} style="display:contents">
      <slot></slot>
    </div>`;
  }
}
register("m3-chip-group", M3ChipGroup);

export class M3SegmentedButtonSet extends MdOutlinedSegmentedButtonSet {
  static properties = {
    ...MdOutlinedSegmentedButtonSet.properties,
    density: { type: String, reflect: true },
  };
  static styles = [
    ...(MdOutlinedSegmentedButtonSet.styles || []),
    css`
      :host {
        --md-outlined-segmented-button-container-height: 48px;
      }
      :host([density="-1"]) {
        --md-outlined-segmented-button-container-height: 44px;
      }
      :host([density="-2"]) {
        --md-outlined-segmented-button-container-height: 40px;
      }
      :host([density="-3"]) {
        --md-outlined-segmented-button-container-height: 36px;
      }
    `,
  ];
  constructor() {
    super();
    this.density = "0";
  }
  updated(changed) {
    super.updated?.(changed);
    const height = densityHeights[this.density] || densityHeights[0];
    this.style.setProperty(
      "--md-outlined-segmented-button-container-height",
      height,
    );
    for (const button of this.querySelectorAll("md-outlined-segmented-button"))
      button.style.setProperty(
        "--md-outlined-segmented-button-container-height",
        height,
      );
  }
}
register("m3-segmented-button-set", M3SegmentedButtonSet);

export class M3Avatar extends LitElement {
  static properties = {
    variant: { type: String, reflect: true },
    src: { type: String },
    label: { type: String },
    monogram: { type: String },
  };
  static styles = [
    base,
    css`
      :host {
        display: inline-grid;
        place-items: center;
        width: 40px;
        height: 40px;
        border-radius: 50%;
        overflow: hidden;
        background: var(--md-sys-color-primary-container, #eaddff);
        color: var(--md-sys-color-on-primary-container, #4f378b);
        font-size: 16px;
        font-weight: 500;
        position: relative;
      }
      img,
      ::slotted(img) {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
      .check {
        position: absolute;
        inset: 0;
        display: grid;
        place-items: center;
        background: color-mix(
          in srgb,
          var(--md-sys-color-primary, #6750a4) 72%,
          transparent
        );
        color: var(--md-sys-color-on-primary, #fff);
      }
    `,
  ];
  constructor() {
    super();
    this.variant = "avatar";
    this.src = "";
    this.label = "";
    this.monogram = "";
  }
  render() {
    const initials = (this.monogram || this.label || "?").slice(0, 2);
    return html`${this.variant === "monogram" || !this.src
      ? this.label
        ? html`<span role="img" aria-label=${this.label}
            ><span aria-hidden="true">${initials}</span></span
          >`
        : html`<span>${initials}</span>`
      : html`<img src=${this.src} alt=${this.label} />`}
    ${this.variant === "check"
      ? html`<span class="check" aria-hidden="true"
          ><m3-icon name="check"></m3-icon
        ></span>`
      : ""}
    <slot></slot>`;
  }
}
register("m3-avatar", M3Avatar);

const keyRows = {
  alphanumeric: [
    ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p"],
    ["a", "s", "d", "f", "g", "h", "j", "k", "l"],
    ["Shift", "z", "x", "c", "v", "b", "n", "m", "Backspace"],
    ["123", ",", " ", ".", "Enter"],
  ],
  symbols: [
    ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"],
    ["@", "#", "$", "_", "&", "-", "+", "(", ")", "/"],
    ["=\\<", "*", "\"", "'", ":", ";", "!", "?", "Backspace"],
    ["ABC", ",", " ", ".", "Enter"],
  ],
  extraSymbols: [
    ["~", "`", "|", "•", "√", "π", "÷", "×", "¶", "∆"],
    ["£", "¢", "€", "¥", "^", "°", "=", "{", "}", "\\"],
    ["?123", "%", "©", "®", "™", "✓", "[", "]", "Backspace"],
    ["ABC", "<", " ", ">", "Enter"],
  ],
  keypad: [
    ["1", "2", "3"],
    ["4", "5", "6"],
    ["7", "8", "9"],
    ["*", "0", "#"],
  ],
  numeric: [
    ["7", "8", "9", "/"],
    ["4", "5", "6", "*"],
    ["1", "2", "3", "-"],
    ["0", ".", "=", "+"],
  ],
  base: [
    ["Esc", "Tab", "Ctrl", "Alt", "Space", "Enter"],
    ["Shift", "Fn", "Home", "End", "Backspace"],
  ],
};

export class M3Keyboard extends LitElement {
  static properties = {
    type: { type: String, reflect: true },
    orientation: { type: String, reflect: true },
    floating: { type: Boolean, reflect: true },
    shift: { type: String, reflect: true },
    layer: { state: true },
  };
  static styles = [
    base,
    css`
      :host {
        display: grid;
        gap: 4px;
        padding: 8px;
        width: 100%;
        max-width: 360px;
        border-radius: 16px;
        background: var(--md-sys-color-surface-container, #f3edf7);
      }
      :host([orientation="landscape"]) {
        width: min(868px, 100%);
        max-width: none;
      }
      button[aria-pressed="true"] {
        background: var(--md-sys-color-secondary-container, #e8def8);
        color: var(--md-sys-color-on-secondary-container, #4a4458);
      }
      :host([floating]) {
        box-shadow: var(--m3e-sys-elevation-level2-shadow, 0 2px 6px #0002);
        border-radius: 28px;
      }
      .row {
        display: flex;
        gap: 4px;
        justify-content: center;
        min-width: 0;
      }
      button {
        flex: 1 1 0;
        min-width: 0;
        min-height: 40px;
        padding: 0 2px;
        overflow: hidden;
        border: 0;
        border-radius: 8px;
        background: var(--md-sys-color-surface-container-highest, #e6e0e9);
        color: inherit;
        font-size: 12px;
      }
      button m3-icon {
        display: block;
        margin: auto;
      }
      button[data-wide] {
        flex: 1.6;
      }
    `,
  ];
  constructor() {
    super();
    this.type = "alphanumeric";
    this.orientation = "portrait";
    this.floating = false;
    this.shift = "off";
    this.layer = "letters";
  }
  willUpdate(changed) {
    if (changed.has("type")) this.layer = "letters";
  }
  press(key) {
    if (this.type === "alphanumeric") {
      if (key === "Shift") {
        const now = Date.now();
        this.shift =
          this.shift === "off"
            ? now - (this.lastShift || 0) < 300 ? "locked" : "on"
            : this.shift === "on" && now - (this.lastShift || 0) < 300
              ? "locked"
              : "off";
        this.lastShift = now;
        return;
      }
      if (key === "123" || key === "?123") return void (this.layer = "symbols");
      if (key === "=\\<") return void (this.layer = "extraSymbols");
      if (key === "ABC") return void (this.layer = "letters");
    }
    const value = this.shift !== "off" && key.length === 1 ? key.toUpperCase() : key;
    emit(this, "input", { key: value });
    if (this.shift === "on" && key.length === 1) this.shift = "off";
  }
  get rows() {
    if (this.type !== "alphanumeric") return keyRows[this.type] || keyRows.alphanumeric;
    return this.layer === "letters" ? keyRows.alphanumeric : keyRows[this.layer];
  }
  label(key) {
    if (key === " ") return "Space";
    if (key.length === 1 && this.shift !== "off") return key.toUpperCase();
    return key;
  }
  render() {
    return html`${this.rows.map(
      (row) => html`<div class="row">
        ${row.map(
          (key) => html`<button
            type="button"
            ?data-wide=${key.length > 1}
            aria-label=${key === "Backspace" ? key : nothing}
            aria-pressed=${key === "Shift" ? String(this.shift !== "off") : nothing}
            @click=${() => this.press(key)}
          >
            ${key === "Backspace"
              ? html`<m3-icon name="backspace" size="18"></m3-icon>`
              : key === "Shift" && this.shift === "locked" ? "Caps" : this.label(key)}
          </button>`,
        )}
      </div>`,
    )}`;
  }
}
register("m3-keyboard", M3Keyboard);
