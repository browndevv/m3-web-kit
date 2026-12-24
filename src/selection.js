import { css, html } from "lit";
import { MdCheckbox } from "@material/web/checkbox/checkbox.js";
import { MdRadio } from "@material/web/radio/radio.js";
import { MdSwitch } from "@material/web/switch/switch.js";
import { register } from "./shared.js";

// Native Compose draws a fixed-size box and advances the length of the
// checkmark path. Material Web's baseline instead scales the entire box.
export class M3Checkbox extends MdCheckbox {
  static properties = {
    ...MdCheckbox.properties,
    error: { type: Boolean, reflect: true },
  };
  static styles = [
    MdCheckbox.styles,
    css`
      :host([error]) {
        --md-checkbox-outline-color: var(--md-sys-color-error, #b3261e);
        --md-checkbox-hover-outline-color: var(--md-sys-color-error, #b3261e);
        --md-checkbox-focus-outline-color: var(--md-sys-color-error, #b3261e);
        --md-checkbox-pressed-outline-color: var(--md-sys-color-error, #b3261e);
        --md-checkbox-selected-container-color: var(--md-sys-color-error, #b3261e);
        --md-checkbox-selected-hover-container-color: var(--md-sys-color-error, #b3261e);
        --md-checkbox-selected-focus-container-color: var(--md-sys-color-error, #b3261e);
        --md-checkbox-selected-pressed-container-color: var(--md-sys-color-error, #b3261e);
        --md-checkbox-selected-icon-color: var(--md-sys-color-on-error, #fff);
        --md-checkbox-selected-hover-icon-color: var(--md-sys-color-on-error, #fff);
        --md-checkbox-selected-focus-icon-color: var(--md-sys-color-on-error, #fff);
        --md-checkbox-selected-pressed-icon-color: var(--md-sys-color-on-error, #fff);
      }
      :host([error]) .native-mark {
        stroke: var(--md-sys-color-on-error, #fff);
      }
      md-focus-ring { display: none; }
      @media (forced-colors: active) { md-focus-ring { display: block; } }
      :host(:not([focus-indication="layer"])) .container:has(input:focus-visible)::after {
        content: "";
        position: absolute;
        inset: 0;
        border-radius: inherit;
        box-shadow: inset 0 0 0 2px var(--md-sys-color-secondary),
          inset 0 0 0 4px var(--md-sys-color-surface-container-lowest);
        z-index: 3;
        pointer-events: none;
      }
      :host([focus-indication="layer"]) .container:has(input:focus-visible)::before {
        content: "";
        position: absolute;
        width: 40px;
        height: 40px;
        border-radius: 50%;
        background: color-mix(in srgb, var(--md-sys-color-on-surface) 10%, transparent);
        pointer-events: none;
      }
      :host([focus-indication="layer"]) .container.selected:has(input:focus-visible)::before {
        background: color-mix(in srgb, var(--md-sys-color-primary) 10%, transparent);
      }
      .background, :where(.selected) .background {
        transform: none;
        transition: opacity var(--m3e-sys-motion-spring-fast-effects-duration)
          var(--m3e-sys-motion-spring-fast-effects-easing);
      }
      .background {
        transition-duration: var(--m3e-sys-motion-spring-default-effects-duration);
        transition-timing-function: var(--m3e-sys-motion-spring-default-effects-easing);
      }
      .unselected .background {
        transition-duration: var(--m3e-sys-motion-spring-fast-effects-duration);
        transition-timing-function: var(--m3e-sys-motion-spring-fast-effects-easing);
      }
      .container .icon { visibility: hidden; }
      .native-mark {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        fill: none;
        stroke: var(--md-checkbox-selected-icon-color, var(--md-sys-color-on-primary));
        stroke-width: var(--m3-checkbox-mark-width, 2);
        stroke-linecap: var(--m3-checkbox-mark-cap, square);
        stroke-linejoin: var(--m3-checkbox-mark-join, miter);

      }
      :host([legacy]) {
        --md-checkbox-container-size: 20px;
      }
      :host([legacy]) .native-mark path {
        d: path("M 3.6 9 L 7.2 12.6 L 14.4 5.4");
      }
      :host([legacy]) .native-mark.indeterminate path {
        d: path("M 3.6 9 L 9 9 L 14.4 9");
      }
      .native-mark path {
        vector-effect: non-scaling-stroke;
        stroke-dasharray: 1;
        stroke-dashoffset: 1;
        d: path("M 4.5 9 L 7.2 11.7 L 13.5 5.4");
        transition:
          stroke-dashoffset 0ms 100ms,
          d var(--m3e-sys-motion-spring-default-spatial-duration)
            var(--m3e-sys-motion-spring-default-spatial-easing);
      }
      .native-mark.selected path {
        stroke-dashoffset: 0;
        transition:
          stroke-dashoffset var(--m3e-sys-motion-spring-default-spatial-duration)
            var(--m3e-sys-motion-spring-default-spatial-easing),
          d var(--m3e-sys-motion-spring-default-spatial-duration)
            var(--m3e-sys-motion-spring-default-spatial-easing);
      }
      .native-mark.indeterminate path {
        d: path("M 4.5 9 L 9 9 L 13.5 9");
      }
      :host([disabled]) .native-mark {
        stroke: var(--md-checkbox-selected-disabled-icon-color, var(--md-sys-color-surface));
      }
      :host([disabled]) .native-mark path,
      :host([disabled]) .background {
        transition: none;
      }
      @media (prefers-reduced-motion: reduce) {
        .native-mark path, .background, .unselected .background {
          transition: none;
        }
      }
    `,
  ];
  constructor() {
    super();
    this.error = false;
  }

  render() {
    const selected = this.checked || this.indeterminate;
    return html`${super.render()}
      <svg class="native-mark ${selected ? "selected" : ""} ${this.indeterminate ? "indeterminate" : ""}"
        viewBox="0 0 18 18" aria-hidden="true">
        <path d="M 4.5 9 L 7.2 11.7 L 13.5 5.4" pathLength="1"></path>
      </svg>`;
  }
}
register("m3-checkbox", M3Checkbox);

// The Compose radio animates a 0..6dp radius and subtracts half the
// 2dp stroke width before drawing the dot. Its color uses the effects spring.
export class M3Radio extends MdRadio {
  static styles = [
    MdRadio.styles,
    css`
      md-focus-ring { display: none; }
      @media (forced-colors: active) { md-focus-ring { display: block; } }
      :host(:not([focus-indication="layer"]):focus-visible) .container::after {
        content: "";
        position: absolute;
        width: 24px;
        height: 24px;
        inset: -2px;
        border-radius: 50%;
        box-shadow: inset 0 0 0 2px var(--md-sys-color-secondary),
          inset 0 0 0 4px var(--md-sys-color-surface-container-lowest);
        pointer-events: none;
      }
      :host([focus-indication="layer"]:focus-visible) .container::before {
        content: "";
        position: absolute;
        inset: -10px;
        border-radius: 50%;
        background: color-mix(in srgb, var(--md-sys-color-on-surface) 10%, transparent);
        pointer-events: none;
      }
      .icon {
        transition: fill var(--m3e-sys-motion-spring-default-effects-duration)
          var(--m3e-sys-motion-spring-default-effects-easing);
      }
      .outer.circle { transition: none; }
      .inner.circle, .checked .inner.circle {
        animation: none;
        opacity: 1;
        r: max(0px, calc(var(--m3-radio-dot-radius) - 1px));
        transition: --m3-radio-dot-radius
          var(--m3e-sys-motion-spring-fast-spatial-duration)
          var(--m3e-sys-motion-spring-fast-spatial-easing);
      }
      .inner.circle { --m3-radio-dot-radius: 0px; }
      .checked .inner.circle { --m3-radio-dot-radius: 6px; }
      :host([disabled]) .icon,
      :host([disabled]) .inner.circle { transition: none; }
      @media (prefers-reduced-motion: reduce) {
        .icon, .inner.circle, .checked .inner.circle { transition: none; }
      }
    `,
  ];
}
register("m3-radio", M3Radio);

// AndroidX Switch uses the fast spatial spring for both thumb size
// and the position of its draggable anchor.
export class M3Switch extends MdSwitch {
  static styles = [
    MdSwitch.styles,
    css`
      md-focus-ring { display: none; }
      @media (forced-colors: active) { md-focus-ring { display: block; } }
      :host(:not([focus-indication="layer"])) .switch:has(input:focus-visible) .track::after {
        content: "";
        position: absolute;
        inset: 0;
        border-radius: inherit;
        box-shadow: inset 0 0 0 2px var(--md-sys-color-secondary),
          inset 0 0 0 4px var(--md-sys-color-surface-container-lowest);
        pointer-events: none;
        z-index: 2;
      }
      :host([focus-indication="layer"]) .switch:has(input:focus-visible) .handle-container::after {
        content: "";
        position: absolute;
        width: 40px;
        height: 40px;
        border-radius: 50%;
        background: color-mix(in srgb, var(--md-sys-color-on-surface) 10%, transparent);
        pointer-events: none;
      }
      .handle-container {
        transition: margin var(--m3e-sys-motion-spring-fast-spatial-duration)
          var(--m3e-sys-motion-spring-fast-spatial-easing);
      }
      .handle, .selected:not(.disabled):active .handle,
      .unselected:not(.disabled):active .handle {
        transition: height var(--m3e-sys-motion-spring-fast-spatial-duration)
          var(--m3e-sys-motion-spring-fast-spatial-easing),
          width var(--m3e-sys-motion-spring-fast-spatial-duration)
          var(--m3e-sys-motion-spring-fast-spatial-easing);
      }
      .track::before, .handle::before, .icon { transition: none; }
      .disabled .handle, .disabled .handle-container { transition: none; }
      @media (prefers-reduced-motion: reduce) {
        .handle-container, .handle, .selected:not(.disabled):active .handle,
        .unselected:not(.disabled):active .handle { transition: none; }
      }
    `,
  ];
}
register("m3-switch", M3Switch);
