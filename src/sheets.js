import "./icon.js";
import { LitElement, html, css } from "lit";
import { base, register, emit } from "./shared.js";

export class M3SideSheet extends LitElement {
  static properties = {
    open: { type: Boolean, reflect: true },
    modal: { type: Boolean, reflect: true },
    placement: { type: String, reflect: true },
    label: { type: String },
    detached: { type: Boolean, reflect: true },
    backButton: { type: Boolean, attribute: "back-button", reflect: true },
    divider: { type: Boolean, reflect: true },
    predictiveBackProgress: { type: Number, attribute: "predictive-back-progress" },
    predictiveBackEdge: { type: String, attribute: "predictive-back-edge" },
  };
  static styles = [
    base,
    css`
      :host {
        --_sheet-width: min(var(--m3-side-sheet-width, 320px), 400px, 100vw);
        --_sheet-margin: 0px;
        --_sheet-direction: 1;
        display: block;
      }
      :host([detached]) {
        --_sheet-width: min(var(--m3-side-sheet-width, 320px), 400px, calc(100vw - 32px));
        --_sheet-margin: 16px;
      }
      :host(:not([modal])) {
        --_sheet-width: min(var(--m3-side-sheet-width, 320px), 400px, var(--_sheet-available, 100vw));
      }
      :host(:not([modal])[detached]) {
        --_sheet-width: min(var(--m3-side-sheet-width, 320px), 400px, calc(var(--_sheet-available, 100vw) - 32px));
      }
      :host([placement="start"]), :host(:dir(rtl)) { --_sheet-direction: -1; }
      :host(:dir(rtl)[placement="start"]) { --_sheet-direction: 1; }
      :host(:not([modal])) {
        display: flex;
        flex: none;
        min-block-size: 0;
        inline-size: 0;
        overflow: clip;
        justify-content: flex-end;
        transition: inline-size var(--m3e-comp-side-sheet-close-duration)
          var(--m3e-comp-side-sheet-close-easing);
      }
      :host(:not([modal])[placement="start"]) { justify-content: flex-start; }
      :host(:not([modal])[open]) {
        inline-size: calc(var(--_sheet-width) + 2 * var(--_sheet-margin));
        transition-duration: var(--m3e-comp-side-sheet-open-duration);
        transition-timing-function: var(--m3e-comp-side-sheet-open-easing);
      }
      dialog, .sheet {
        box-sizing: border-box;
        display: flex;
        flex-direction: column;
        flex: none;
        background: var(--m3e-comp-side-sheet-standard-container-color);
        color: var(--md-sys-color-on-surface);
        inline-size: var(--_sheet-width);
        max-inline-size: var(--_sheet-width);
        border: 0;
        padding: 0;
        border-radius: 0;
        overflow: hidden;
      }
      .sheet {
        margin: var(--_sheet-margin);
        align-self: stretch;
        max-block-size: calc(100dvh - 2 * var(--_sheet-margin));
      }
      .sheet[hidden] {
        visibility: hidden;
        transition: visibility var(--m3e-comp-side-sheet-close-duration) allow-discrete;
      }
      dialog {
        display: none;
        position: fixed;
        background: var(--m3e-comp-side-sheet-modal-container-color);
        box-shadow: var(--m3e-comp-side-sheet-modal-container-shadow);
        border-start-start-radius: 16px;
        border-end-start-radius: 16px;
        inset-block: var(--_sheet-margin);
        inset-inline: auto var(--_sheet-margin);
        block-size: calc(100dvh - 2 * var(--_sheet-margin));
        max-block-size: calc(100dvh - 2 * var(--_sheet-margin));
        margin: 0;
        translate: calc(var(--_sheet-direction) * (100% + var(--_sheet-margin))) 0;
        transition:
          translate var(--m3e-comp-side-sheet-close-duration) var(--m3e-comp-side-sheet-close-easing),
          display var(--m3e-comp-side-sheet-close-duration) allow-discrete,
          overlay var(--m3e-comp-side-sheet-close-duration) allow-discrete;
      }
      dialog[open] {
        display: flex;
        translate: 0 0;
        transition-duration: var(--m3e-comp-side-sheet-open-duration);
        transition-timing-function: var(--m3e-comp-side-sheet-open-easing);
      }
      dialog::backdrop {
        background: color-mix(in srgb, var(--md-sys-color-scrim) 32%, transparent);
        opacity: 0;
        transition: opacity var(--m3e-comp-side-sheet-close-duration) var(--m3e-comp-side-sheet-close-easing),
          display var(--m3e-comp-side-sheet-close-duration) allow-discrete,
          overlay var(--m3e-comp-side-sheet-close-duration) allow-discrete;
      }
      dialog[open]::backdrop {
        opacity: 1;
        transition-duration: var(--m3e-comp-side-sheet-open-duration);
      }
      :host([placement="start"]) dialog {
        inset-inline: var(--_sheet-margin) auto;
        border-start-start-radius: 0;
        border-end-start-radius: 0;
        border-start-end-radius: 16px;
        border-end-end-radius: 16px;
      }
      :host([detached]) :is(dialog, .sheet) { border-radius: 16px; }
      @starting-style {
        dialog[open] {
          translate: calc(var(--_sheet-direction) * (100% + var(--_sheet-margin))) 0;
        }
        dialog[open]::backdrop { opacity: 0; }
      }
      :host([divider]) .sheet { border-inline-start: 1px solid var(--md-sys-color-outline-variant); }
      :host([divider][placement="start"]) .sheet {
        border-inline-start: 0;
        border-inline-end: 1px solid var(--md-sys-color-outline-variant);
      }
      header {
        display: flex;
        flex: none;
        align-items: center;
        gap: 4px;
        padding: 16px 16px 0 24px;
      }
      :host([back-button]) header { padding-inline-start: 8px; }
      h2 {
        flex: 1;
        min-inline-size: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        font-size: var(--m3e-comp-side-sheet-headline-size, 22px);
        line-height: var(--m3e-comp-side-sheet-headline-line-height, 28px);
        margin: 0;
        font-weight: var(--m3e-comp-side-sheet-headline-weight, 400);
        color: var(--m3e-comp-side-sheet-headline-color);
      }
      .body {
        flex: 1 1 auto;
        min-block-size: 0;
        overflow: auto;
        padding: 24px;
        overscroll-behavior: contain;
      }
      .actions {
        display: none;
        flex: none;
        min-block-size: 72px;
        align-items: center;
        justify-content: flex-start;
        gap: 8px;
        padding: 12px 24px;
      }
      .actions[data-actions] { display: flex; }
      :host([divider]) .actions[data-actions] {
        border-block-start: 1px solid var(--md-sys-color-outline-variant);
      }
      @media (prefers-reduced-motion: reduce) {
        :host(:not([modal])), dialog, .sheet, dialog::backdrop {
          transition: none !important;
        }
      }
      button {
        border: 0;
        background: transparent;
        color: inherit;
        border-radius: 50%;
        font-size: 24px;
        width: 40px;
        height: 40px;
        color: var(--m3e-comp-side-sheet-icon-color);
        display: grid;
        place-items: center;
        flex: none;
        cursor: pointer;
      }
      button:hover { background: color-mix(in srgb, currentColor 8%, transparent); }
      button:active { background: color-mix(in srgb, currentColor 10%, transparent); }
      button:focus-visible { outline: 3px solid var(--md-sys-color-secondary); outline-offset: 2px; }
      :host(:dir(rtl)) button[aria-label="Back"] m3-icon { scale: -1 1; }
    `,
  ];
  constructor() {
    super();
    this.open = false;
    this.modal = false;
    this.placement = "end";
    this.label = "Side sheet";
    this.predictiveBackProgress = 0;
    this.predictiveBackEdge = "left";
  }
  show() {
    this.open = true;
  }
  close() {
    if (!this.open) return;
    this.open = false;
    this.predictiveBackProgress = 0;
    emit(this, "close", {});
  }
  updated() {
    const dialog = this.renderRoot.querySelector("dialog");
    if (dialog && this.isConnected) {
      if (this.open && !dialog.open) dialog.showModal();
      else if (!this.open && dialog.open) dialog.close();
    }
    const surface = dialog || this.renderRoot.querySelector(".sheet");
    if (surface !== this.predictiveSurface) {
      this.predictiveResize?.disconnect();
      this.predictiveSurface = surface;
      this.predictiveResize = new ResizeObserver(() => this.updatePredictiveBack());
      if (surface) this.predictiveResize.observe(surface);
    }
    this.updatePredictiveBack();
  }
  disconnectedCallback() {
    this.predictiveResize?.disconnect();
    this.predictiveSurface = undefined;
    this.parentResize?.disconnect();
    super.disconnectedCallback();
  }
  connectedCallback() {
    super.connectedCallback();
    const parent = this.parentElement;
    if (parent && globalThis.ResizeObserver) {
      this.parentResize = new ResizeObserver(() => {
        const inline = (element) => {
          const style = getComputedStyle(element);
          return (
            parseFloat(style.paddingInlineStart) +
            parseFloat(style.paddingInlineEnd) +
            parseFloat(style.borderInlineStartWidth) +
            parseFloat(style.borderInlineEndWidth)
          );
        };
        const parentStyle = getComputedStyle(parent);
        let available =
          parent.clientWidth -
          parseFloat(parentStyle.paddingInlineStart) -
          parseFloat(parentStyle.paddingInlineEnd);
        for (const sibling of parent.children)
          if (sibling !== this && getComputedStyle(sibling).position !== "absolute")
            available -= inline(sibling);
        this.style.setProperty("--_sheet-available", `${Math.max(0, available)}px`);
      });
      this.parentResize.observe(parent);
    }
    this.requestUpdate();
  }
  updatePredictiveBack() {
    const surface = this.predictiveSurface;
    if (!surface) return;
    const raw = Math.max(0, Math.min(1, Number(this.predictiveBackProgress) || 0));
    // Android MaterialBackAnimationHelper uses PathInterpolator(.1,.1,0,1).
    let low = 0, high = 1;
    const cubic = (t, a, b) => 3 * (1-t)**2*t*a + 3*(1-t)*t*t*b + t**3;
    for (let i = 0; i < 20; i++) {
      const mid = (low + high) / 2;
      if (cubic(mid, .1, 0) < raw) low = mid;
      else high = mid;
    }
    const progress = raw === 0 || raw === 1 ? raw : cubic((low + high) / 2, .1, 1);
    const width = surface.offsetWidth, height = surface.offsetHeight;
    const left = (this.placement === "start") !== (getComputedStyle(this).direction === "rtl");
    const sameEdge = (this.predictiveBackEdge === "left") === left;
    const deltaX = width ? (sameEdge ? 12 : -24) * progress / width : 0;
    const scaleX = 1 + deltaX, scaleY = height ? 1 - Math.min(48, height) * progress / height : 1;
    surface.style.scale = raw ? `${scaleX} ${scaleY}` : "";
    surface.style.transformOrigin = raw ? `${left ? "left" : "right"} center` : "";
    for (const child of surface.children) {
      const childScaleX = sameEdge ? 1 - deltaX : 1;
      const childScaleY = scaleY ? scaleX / scaleY * childScaleX : 1;
      child.style.scale = raw ? `${childScaleX} ${childScaleY}` : "";
      child.style.transformOrigin = raw ? `${left ? width - child.offsetLeft : -child.offsetLeft}px ${-child.offsetTop}px` : "";
    }
  }
  content() {
    return html`<header>
        ${this.backButton
          ? html`<button
              aria-label="Back"
              @click=${() => emit(this, "back", {})}
            >
              <m3-icon name="arrow_back"></m3-icon>
            </button>`
          : ""}
        <h2><slot name="headline">${this.label}</slot></h2>
        <button type="button" aria-label="Close" @click=${this.close}>
          <m3-icon name="close"></m3-icon>
        </button>
      </header>
      <div class="body"><slot></slot></div>
      <div
        class="actions"
        ?data-actions=${Boolean(this.querySelector('[slot="actions"]'))}
      >
        <slot name="actions" @slotchange=${() => this.requestUpdate()}></slot>
      </div>`;
  }
  render() {
    return this.modal
      ? html`<dialog
          aria-label=${this.label}
          @close=${() => {
            if (this.open && !this.renderRoot.querySelector("dialog").open)
              this.close();
          }}
          @cancel=${(event) => { event.preventDefault(); this.close(); }}
          @click=${(event) => {
            if (event.target !== event.currentTarget) return;
            const rect = event.currentTarget.getBoundingClientRect();
            if (
              event.clientX < rect.left ||
              event.clientX > rect.right ||
              event.clientY < rect.top ||
              event.clientY > rect.bottom
            )
              this.close();
          }}
        >
          ${this.content()}
        </dialog>`
      : html`<aside
          class="sheet"
          role="complementary"
          aria-label=${this.label}
          @keydown=${(event) => { if (event.key === "Escape") this.close(); }}
          ?hidden=${!this.open}
        >
          ${this.content()}
        </aside>`;
  }
}
register("m3-side-sheet", M3SideSheet);
