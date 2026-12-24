import { css } from "lit";

export const base = css`
  :host {
    box-sizing: border-box;
    color: var(--md-sys-color-on-surface, #1d1b20);
    font-family: var(--md-ref-typeface-plain, Roboto, Arial, sans-serif);
  }
  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }
  :host([hidden]) {
    display: none !important;
  }
  button,
  input,
  select {
    font: inherit;
  }
  button {
    cursor: pointer;
  }
  button:disabled {
    cursor: default;
    opacity: 0.38;
  }
  :focus-visible {
    outline: var(--m3e-sys-state-focus-indicator-thickness, 3px) solid var(--md-sys-color-secondary, #625b71);
    outline-offset: var(--m3e-sys-state-focus-indicator-outer-offset, 2px);
  }
`;
export const surface = css`
  background: var(--md-sys-color-surface-container, #f3edf7);
  color: var(--md-sys-color-on-surface, #1d1b20);
`;
export function register(name, component) {
  if (globalThis.customElements && !customElements.get(name))
    customElements.define(name, component);
}
export function emit(element, type, detail) {
  return element.dispatchEvent(
    new CustomEvent(type, { detail, bubbles: true, composed: true }),
  );
}
