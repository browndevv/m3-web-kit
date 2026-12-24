import { LitElement, html, css, unsafeCSS } from "lit";
import { register } from "./shared.js";
import { M3eSlider } from "@kyralabs/m3e-elements/slider.js";
import "@kyralabs/m3e-elements/linear-progress.js";
import "@kyralabs/m3e-elements/circular-progress.js";
import { progressStyles } from "./generated/reference-styles.js";

/** Compatibility API for the source-derived flat and wavy progress drivers. */
export class M3Progress extends LitElement {
  static properties = {
    value: { type: Number },
    max: { type: Number },
    indeterminate: { type: Boolean, reflect: true },
    variant: { type: String, reflect: true },
    wavy: { type: Boolean, reflect: true },
    label: { type: String },
    size: { type: String, reflect: true },
    thickness: { type: String, reflect: true },
    stop: { type: Boolean },
    amplitude: { type: Number },
    wavelength: { type: Number },
    waveSpeed: { type: Number, attribute: "wave-speed" },
  };
  static styles = [
    css`
      @layer m3e.tokens, m3e.base, m3e.components;
    `,
    unsafeCSS(progressStyles),
    css`
      :host {
        display: block;
        width: 100%;
      }
      :host([variant="circular"]) {
        display: inline-flex;
        width: var(--m3-progress-size, 40px);
        height: var(--m3-progress-size, 40px);
      }
      :host([variant="circular"][wavy]) {
        --m3-progress-size: 48px;
      }
      :host([variant="circular"][size="large"]:not([wavy])) {
        --m3-progress-size: 44px;
      }
      :host([variant="circular"][wavy][size="large"]) {
        --m3-progress-size: 52px;
      }
      :host([variant="circular"][thickness="thick"]:not([wavy]):not([size="large"])) {
        --m3-progress-size: 44px;
      }
      :host([variant="circular"][wavy][thickness="thick"]:not([size="large"])) {
        --m3-progress-size: 52px;
      }
      :host([variant="linear"]) {
        padding-inline: 4px;
      }
      .m3e-linear-progress {
        inline-size: 100%;
      }
      .m3e-circular-progress {
        inline-size: 100%;
        block-size: 100%;
      }
      :host([hidden]) {
        display: none;
      }
      .no-stop .m3e-linear-progress__stop,
      .no-stop .m3e-linear-progress__wave-stop {
        display: none;
      }
    `,
  ];
  constructor() {
    super();
    this.value = 0;
    this.max = 1;
    this.variant = "linear";
    this.indeterminate = false;
    this.wavy = false;
    this.label = "Progress";
    this.size = "small";
    this.thickness = "thin";
    this.stop = true;
  }
  render() {
    const max = Number.isFinite(this.max) && this.max > 0 ? this.max : 1;
    const value = this.indeterminate
      ? null
      : Math.max(0, Math.min(1, (Number(this.value) || 0) / max));
    const shape = this.wavy ? "wavy" : "flat";
    const thickness = this.thickness === "thick" ? "thick" : "default";
    return this.variant === "circular"
      ? html`<m3e-circular-progress
          .value=${value}
          .shape=${shape}
          .thickness=${thickness}
          .label=${this.getAttribute("aria-label") || this.label}
          .amplitude=${this.amplitude}
          .wavelength=${this.wavelength}
          .waveSpeed=${this.waveSpeed}
        ></m3e-circular-progress>`
      : html`<m3e-linear-progress
          class=${this.stop ? "" : "no-stop"}
          .value=${value}
          .shape=${shape}
          .thickness=${thickness}
          .label=${this.getAttribute("aria-label") || this.label}
          .amplitude=${this.amplitude}
          .wavelength=${this.wavelength}
          .waveSpeed=${this.waveSpeed}
        ></m3e-linear-progress>`;
  }
}
register("m3-progress", M3Progress);
export class M3LinearProgress extends M3Progress {
  constructor() {
    super();
    this.variant = "linear";
  }
}
export class M3CircularProgress extends M3Progress {
  constructor() {
    super();
    this.variant = "circular";
  }
}
register("m3-linear-progress", M3LinearProgress);
register("m3-circular-progress", M3CircularProgress);

/** The Compose-derived slider's track, stop and gap geometry with the Material Web
 * compatibility names (`value-start`, `value-end`, labels, form names and scale). */
export class M3Slider extends M3eSlider {
  static properties = {
    ...M3eSlider.properties,
    min: { type: Number, default: 0 },
    max: { type: Number, default: 100 },
    step: { type: Number, default: 1 },
    legacyLabel: { attribute: "aria-label" },
    legacyStartLabel: { attribute: "aria-label-start" },
    legacyEndLabel: { attribute: "aria-label-end" },
    legacyStart: { type: Number, attribute: "value-start" },
    legacyEnd: { type: Number, attribute: "value-end" },
    nameStart: { attribute: "name-start" },
    nameEnd: { attribute: "name-end" },
    ticks: { type: Boolean },
    labeled: { type: Boolean },
    valueLabel: {},
    valueLabelStart: {},
    valueLabelEnd: {},
  };
  get valueStart() {
    return this.startValue;
  }
  set valueStart(value) {
    this.startValue = value;
  }
  get valueEnd() {
    return this.endValue;
  }
  set valueEnd(value) {
    this.endValue = value;
  }
  get form() {
    return this.inputs[0]?.form ?? this.closest("form");
  }
  get validity() {
    return this.inputs[0]?.validity;
  }
  checkValidity() {
    return this.inputs.every((input) => input.checkValidity());
  }
  reportValidity() {
    return this.inputs.every((input) => input.reportValidity());
  }
  focus(options) {
    this.inputs[this.range ? 0 : this.inputs.length - 1]?.focus(options);
  }
  connectedCallback() {
    const display = this.style.display;
    super.connectedCallback();
    this.style.display = display === "contents" ? "" : display;
    if (!this.initialValues)
      this.initialValues = {
        value: this.value,
        start: this.legacyStart ?? this.startValue,
        end: this.legacyEnd ?? this.endValue,
      };
    this.listen(this, "input", () => this.syncNames());
    this.listen(this, "change", () => this.syncNames());
    const form = this.closest("form");
    if (form)
      this.listen(form, "reset", () =>
        queueMicrotask(() => {
          if (!this.isConnected) return;
          this.value = this.initialValues.value;
          this.startValue = this.initialValues.start;
          this.endValue = this.initialValues.end;
        }),
      );
  }
  syncNames() {
    if (this.range) {
      this.inputs[0]?.setAttribute("name", this.nameStart || this.name || "");
      this.inputs[1]?.setAttribute("name", this.nameEnd || this.name || "");
    }
  }
  update(changed) {
    const updates = new Set(changed);
    for (const [legacy, canonical] of [
      ["legacyLabel", "label"],
      ["legacyStartLabel", "startLabel"],
      ["legacyEndLabel", "endLabel"],
      ["legacyStart", "startValue"],
      ["legacyEnd", "endValue"],
    ]) {
      if (changed.has(legacy) && this[legacy] != null) {
        this[canonical] = this[legacy];
        updates.add(canonical);
      }
    }
    super.update(updates);
    this.syncNames();
    this.removeAttribute("aria-label-start");
    this.removeAttribute("aria-label-end");
    if (this.sliderElement) {
      this.sliderElement.toggleAttribute("data-m3-hide-ticks", !this.ticks);
      if (this.orientation === "vertical" || this.vertical)
        this.sliderElement.style.blockSize = "var(--m3-slider-length,240px)";
      else this.sliderElement.style.removeProperty("block-size");
    }
    this.inputs.forEach((input, index) => {
      const label = this.range
        ? index === 0
          ? this.valueLabelStart
          : this.valueLabelEnd
        : this.valueLabel;
      if (label) {
        const indicator = input.parentElement?.querySelector(
          ".m3e-slider__value-indicator",
        );
        if (indicator) indicator.textContent = label;
        input.setAttribute("aria-valuetext", label);
      }
    });
  }
}
register("m3-slider", M3Slider);
