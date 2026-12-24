import "./icon.js";
import { LitElement, html, css, unsafeCSS, nothing } from "lit";
import { base, register, emit } from "./shared.js";
import "@material/web/menu/menu.js";
import "@material/web/menu/menu-item.js";
import { actionStyles, splitStyles } from "./generated/reference-styles.js";
import { attachRipple } from "@kyralabs/m3e-elements/base.js";

export { M3Carousel } from "./carousel.js";

export class M3SplitButton extends LitElement {
  static properties = {
    label: { type: String },
    disabled: { type: Boolean, reflect: true },
    size: { type: String, reflect: true },
    variant: { type: String, reflect: true },
    hasCustomLabel: { state: true },
  };
  static styles = [
    css`
      @layer m3e.tokens, m3e.base, m3e.components;
    `,
    unsafeCSS(actionStyles),
    unsafeCSS(splitStyles),
    css`
      :host {
        display: inline-block;
        position: relative;
      }
      .m3e-split-button__leading,
      .m3e-split-button__trailing {
        position: relative;
      }
      .m3e-split-button__trailing > .m3e-icon {
        display: inline-flex;
      }
      ::slotted([slot="icon"]) {
        --m3-icon-size: var(--_m3e-button-icon-size, 20px);
      }
      .m3e-split-button--size-xs {
        --_split-inner-hover: var(--m3e-sys-shape-corner-value-small, 8px);
      }
      .m3e-split-button--size-s,
      .m3e-split-button--size-m {
        --_split-inner-hover: var(--m3e-sys-shape-corner-value-medium, 12px);
      }
      .m3e-split-button--size-l,
      .m3e-split-button--size-xl {
        --_split-inner-hover: var(
          --m3e-sys-shape-corner-value-large-increased,
          20px
        );
      }
      .m3e-split-button
        > :is(.m3e-split-button__leading, .m3e-split-button__trailing):is(:hover, :focus-visible):not(
          :disabled,
          :active,
          [data-pressed],
          [aria-expanded="true"]
        ) {
        --_m3e-split-button-inner: var(--_split-inner-hover, 12px);
      }
      .m3e-split-button__trailing m3-icon {
        transition: rotate
          var(--m3e-sys-motion-spring-fast-effects-duration, 150ms)
          var(--m3e-sys-motion-spring-fast-effects-easing, ease);
      }
      .m3e-split-button__trailing[aria-expanded="true"] m3-icon {
        rotate: 180deg;
      }
      @media (prefers-reduced-motion: reduce) {
        .m3e-split-button > button,
        .m3e-split-button .m3e-icon {
          transition: none;
        }
      }
    `,
  ];
  constructor() {
    super();
    this.label = "Action";
    this.disabled = false;
    this.size = "s";
    this.variant = "filled";
    this.hasCustomLabel = false;
  }
  syncLabel(event) {
    this.hasCustomLabel = event.target
      .assignedNodes()
      .some((node) => node.nodeType === Node.ELEMENT_NODE || node.textContent.trim());
  }
  connectedCallback() {
    super.connectedCallback();
    this.rippleAbort = new AbortController();
    const signal = this.rippleAbort.signal;
    this.updateComplete.then(() => {
      if (!signal.aborted) {
        for (const button of this.renderRoot.querySelectorAll("button"))
          attachRipple(button, signal);
      }
    });
  }
  disconnectedCallback() {
    this.rippleAbort?.abort();
    super.disconnectedCallback();
  }
  get menu() {
    return this.renderRoot.querySelector("md-menu");
  }
  updated() {
    this.toggleAttribute("menu-open", Boolean(this.menu?.open));
  }

  render() {
    const classes = `m3e-button m3e-button--${this.variant} m3e-button--size-${this.size}`;
    return html`<div
        class="m3e-split-button m3e-split-button--size-${this.size}"
        role="group"
        aria-label=${this.label}
      >
        <button
          type="button"
          class="${classes} m3e-split-button__leading"
          aria-label=${this.hasCustomLabel ? nothing : this.label || "Primary action"}
          ?disabled=${this.disabled}
          @click=${() => emit(this, "action", {})}
        >
          <slot name="icon"></slot><slot @slotchange=${this.syncLabel}></slot
          >${this.hasCustomLabel ? "" : this.label}
        </button>
        <button
          type="button"
          class="${classes} m3e-split-button__trailing"
          id="anchor"
          aria-label="More options"
          aria-haspopup="menu"
          aria-expanded=${Boolean(this.menu?.open)}
          ?disabled=${this.disabled}
          @keydown=${(event) => {
            if (event.key === "Escape" && this.menu.open) {
              event.preventDefault();
              this.menu.open = false;
              this.requestUpdate();
            } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
              event.preventDefault();
              this.menu.open = true;
              this.requestUpdate();
            }
          }}
          @click=${() => {
            this.menu.open = !this.menu.open;
            this.requestUpdate();
          }}
        >
          <m3-icon
            name="keyboard_arrow_down"
            size=${{ xs: 22, s: 22, m: 26, l: 38, xl: 50 }[this.size] || 22}
            aria-hidden="true"
          ></m3-icon>
        </button>
      </div>
      <md-menu
        anchor="anchor"
        positioning="popover"
        anchor-corner="end-end"
        menu-corner="start-end"
        @closed=${() => this.requestUpdate()}
        @opened=${() => this.requestUpdate()}
        ><slot name="menu"></slot
      ></md-menu>`;
  }
}
register("m3-split-button", M3SplitButton);

export class M3DataTable extends LitElement {
  static styles = [
    base,
    css`
      :host {
        display: block;
        border: 1px solid var(--md-sys-color-outline-variant, #cac4d0);
        border-radius: 12px;
        overflow: auto;
      }
      ::slotted(table) {
        width: 100%;
        border-collapse: collapse;
        text-align: start;
      }
    `,
  ];
  render() {
    return html`<slot></slot>`;
  }
}
register("m3-data-table", M3DataTable);
