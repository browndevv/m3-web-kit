import { LitElement, html, css, nothing } from "lit";
import { styleMap } from "lit/directives/style-map.js";
import { register } from "./shared.js";

/** Material Symbols variable-font icon, using the self-hosted font from theme.css. */
export class M3Icon extends LitElement {
  static properties = {
    name: { type: String },
    filled: { type: Boolean, reflect: true },
    weight: { type: Number },
    grade: { type: Number },
    size: { type: Number },
    opticalSize: { type: Number, attribute: "optical-size" },
    label: { type: String },
    flipRtl: { type: Boolean, attribute: "flip-rtl", reflect: true },
  };
  static styles = css`
    :host {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex: none;
      vertical-align: middle;
      width: var(--m3-icon-size, 1em);
      height: var(--m3-icon-size, 1em);
      font-size: var(--m3-icon-size, 24px);
      line-height: 1;
    }
    .symbol {
      font-family: var(--m3-icon-font, "Material Symbols Rounded");
      font-weight: normal;
      font-style: normal;
      font-size: inherit;
      letter-spacing: normal;
      text-transform: none;
      display: inline-block;
      white-space: nowrap;
      word-wrap: normal;
      direction: ltr;
      line-height: 1;
      -webkit-font-smoothing: antialiased;
      font-feature-settings: "liga";
      font-variation-settings:
        "FILL" var(--_fill, 0),
        "wght" var(--_weight, 400),
        "GRAD" var(--_grade, 0),
        "opsz" var(--_optical, 24);
    }
    :host([hidden]) {
      display: none;
    }
    :host([flip-rtl]:dir(rtl)) .symbol {
      scale: -1 1;
    }
  `;
  constructor() {
    super();
    this.name = "";
    this.filled = false;
    this.weight = 400;
    this.grade = 0;
    this.opticalSize = undefined;
    this.label = "";
    this.flipRtl = false;
  }
  get effectiveOpticalSize() {
    if (Number.isFinite(this.opticalSize)) return this.opticalSize;
    if (Number.isFinite(this.size) && this.size > 0)
      return Math.min(48, Math.max(20, this.size));
    return 24;
  }
  updated(changed) {
    if (changed.has("size")) {
      if (Number.isFinite(this.size) && this.size > 0)
        this.style.setProperty("--m3-icon-size", `${this.size}px`);
      else this.style.removeProperty("--m3-icon-size");
    }
  }
  render() {
    return html`<span
      class="symbol"
      role=${this.label ? "img" : nothing}
      aria-label=${this.label || nothing}
      style=${styleMap({
        "--_fill": this.filled ? 1 : 0,
        "--_weight": this.weight,
        "--_grade": this.grade,
        "--_optical": this.effectiveOpticalSize,
      })}
      ><span aria-hidden="true">${this.name || html`<slot></slot>`}</span></span
    >`;
  }
}
register("m3-icon", M3Icon);
