import "./icon.js";
import { LitElement, html, css, nothing } from "lit";
import { base, surface, register, emit } from "./shared.js";
import "@material/web/button/text-button.js";

export class M3Snackbar extends LitElement {
  static properties = {
    open: { type: Boolean, reflect: true },
    labelText: { type: String, attribute: "label-text" },
    timeoutMs: { type: Number, attribute: "timeout-ms" },
    action: { type: String },
    dismissible: { type: Boolean },
    multiline: { type: Boolean, reflect: true },
    actionOnNewLine: {
      type: Boolean,
      attribute: "action-on-new-line",
      reflect: true,
    },
  };
  static styles = [
    base,
    css`
      :host {
        display: block;
        position: fixed;
        z-index: 20;
        bottom: 24px;
        inset-inline: 16px;
        max-width: 560px;
        margin-inline: auto;
        pointer-events: none;
      }
      .bar {
        background: var(--md-sys-color-inverse-surface, #322f35);
        color: var(--md-sys-color-inverse-on-surface, #f5eff7);
        padding: 0 16px;
        display: flex;
        align-items: center;
        gap: 12px;
        min-height: 48px;
        border-radius: var(--md-sys-shape-corner-extra-small, 4px);
        box-shadow: var(--m3e-sys-elevation-level3-shadow);
        pointer-events: auto;
        font-size: 14px;
      }
      .message {
        flex: 1;
        line-height: 20px;
      }
      :host([multiline]) .bar {
        min-height: 68px;
        padding-block: 8px;
      }
      :host([action-on-new-line]) .bar {
        flex-wrap: wrap;
        justify-content: flex-end;
        padding-block: 8px;
      }
      :host([action-on-new-line]) .message {
        flex-basis: 100%;
      }

      .bar {
        opacity: 1;
        translate: 0 0;
        transition:
          opacity var(--m3e-sys-motion-spring-fast-effects-duration, 150ms)
            var(--m3e-sys-motion-spring-fast-effects-easing, ease),
          translate var(--m3e-sys-motion-spring-default-spatial-duration, 350ms)
            var(--m3e-sys-motion-spring-default-spatial-easing, ease),
          display var(--m3e-sys-motion-spring-fast-effects-duration, 150ms)
            allow-discrete;
      }
      .bar[hidden] {
        display: none;
        opacity: 0;
        translate: 0 24px;
        pointer-events: none;
      }
      @starting-style {
        .bar:not([hidden]) {
          opacity: 0;
          translate: 0 24px;
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .bar {
          transition: none;
        }
      }
      md-text-button {
        --md-text-button-label-text-color: var(
          --md-sys-color-inverse-primary,
          #d0bcff
        );
      }
      button {
        background: transparent;
        border: 0;
        color: inherit;
        width: 48px;
        height: 48px;
        border-radius: 50%;
        font-size: 22px;
      }
    `,
  ];
  constructor() {
    super();
    this.open = false;
    this.timeoutMs = undefined;
    this.labelText = "";
    this.dismissible = false;
  }
  show(message) {
    if (message !== undefined) this.labelText = message;
    this.open = true;
    this.startTimer();
  }
  close(reason = "programmatic") {
    if (!this.open) return;
    this.open = false;
    this.stopTimer();
    emit(this, "close", { reason });
  }
  updated(changed) {
    if (
      changed.has("open") ||
      changed.has("timeoutMs") ||
      changed.has("action") ||
      changed.has("labelText")
    )
      this.startTimer();
  }
  get effectiveTimeout() {
    if (this.timeoutMs !== undefined && this.timeoutMs !== null)
      return Number(this.timeoutMs);
    return this.action ? 10000 : 5000;
  }
  startTimer() {
    this.stopTimer();
    const timeout = this.effectiveTimeout;
    if (
      this.isConnected &&
      this.open &&
      Number.isFinite(timeout) &&
      timeout > 0 &&
      !this.matches(":hover") &&
      !this.matches(":focus-within")
    )
      this.timer = setTimeout(() => this.close("timeout"), timeout);
  }
  stopTimer() {
    clearTimeout(this.timer);
  }
  connectedCallback() {
    super.connectedCallback();
    this.startTimer();
  }
  disconnectedCallback() {
    this.stopTimer();
    super.disconnectedCallback();
  }
  render() {
    return html`<div
      class="bar"
      part="container"
      ?hidden=${!this.open}
      @mouseenter=${this.stopTimer}
      @mouseleave=${this.startTimer}
      @focusin=${this.stopTimer}
      @focusout=${() => queueMicrotask(() => this.startTimer())}
      @keydown=${(event) => {
        if (event.key === "Escape") this.close("dismiss");
      }}
    >
      <span role="status" class="message"
        >${this.labelText || html`<slot></slot>`}</span
      >${this.action
        ? html`<md-text-button @click=${() => this.close("action")}
            >${this.action}</md-text-button
          >`
        : ""}${this.dismissible
        ? html`<button
            type="button"
            aria-label="Dismiss"
            @click=${() => this.close("dismiss")}
          >
            <m3-icon name="close"></m3-icon>
          </button>`
        : ""}
    </div>`;
  }
}
register("m3-snackbar", M3Snackbar);

export class M3BottomSheet extends LitElement {
  static properties = {
    open: { type: Boolean, reflect: true },
    label: { type: String },
    standard: { type: Boolean, reflect: true },
    expanded: { type: Boolean, reflect: true },
    draggable: { type: Boolean },
    predictiveBackProgress: { type: Number, attribute: "predictive-back-progress" },
  };
  static styles = [
    base,
    css`
      dialog,
      .sheet {
        background: var(
          --m3e-comp-sheet-bottom-docked-container-color,
          var(--md-sys-color-surface-container-low)
        );
        color: var(--md-sys-color-on-surface);
        position: fixed;
        inset: auto 0 0;
        margin: 0 auto;
        width: min(100%, 640px);
        max-width: none;
        max-height: var(--m3-sheet-collapsed-height, 50dvh);
        border: 0;
        border-radius: 28px 28px 0 0;
        padding: 0 16px 24px;
        height: var(--m3-sheet-height, auto);
        margin-top: var(--m3-sheet-top-margin, 72px);
        box-shadow: 0 -2px 18px #0002;
        overflow: auto;
        translate: 0 100%;
        transition:
          max-height
            var(--m3e-sys-motion-spring-default-spatial-duration, 350ms)
            var(--m3e-sys-motion-spring-default-spatial-easing, ease),
          translate var(--m3e-sys-motion-spring-default-spatial-duration, 350ms)
            var(--m3e-sys-motion-spring-default-spatial-easing, ease),
          display var(--m3e-sys-motion-spring-default-spatial-duration, 350ms)
            allow-discrete,
          overlay var(--m3e-sys-motion-spring-default-spatial-duration, 350ms)
            allow-discrete;
      }
      .sheet {
        z-index: 15;
      }
      .sheet[hidden] {
        display: none;
      }
      dialog[open],
      .sheet:not([hidden]) {
        translate: 0 0;
      }
      @starting-style {
        dialog[open],
        .sheet:not([hidden]) {
          translate: 0 100%;
        }
      }
      :host([expanded]) dialog,
      :host([expanded]) .sheet {
        max-height: var(--m3-sheet-expanded-height, 90dvh);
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
      .sheet-content { transform-origin: 50% 0; }
      .handle {
        display: grid;
        place-items: center;
        width: 48px;
        height: 48px;
        margin: 0 auto;
        background: transparent;
        border: 0;
        border-radius: 50%;
        touch-action: none;
      }
      .handle::after {
        content: "";
        width: 32px;
        height: 4px;
        background: var(--md-sys-color-on-surface-variant, #49454f);
        border-radius: 2px;
      }
      @media (min-width: 640px) {
        dialog,
        .sheet {
          inset: 56px 56px 56px;
          width: min(640px, calc(100% - 112px));
          margin: auto auto 56px;
          border-radius: 28px;
          margin-top: 56px;
        }
      }
      @media (prefers-reduced-motion: reduce) {
        dialog,
        .sheet {
          transition: none;
        }
      }
    `,
  ];
  constructor() {
    super();
    this.open = false;
    this.label = "Bottom sheet";
    this.standard = false;
    this.expanded = false;
    this.draggable = true;
    this.predictiveBackProgress = 0;
  }
  show() {
    this.open = true;
  }
  close() {
    if (!this.open) return;
    this.open = false;
    if (this.standard) emit(this, "close", {});
  }
  disconnectedCallback() {
    this.predictiveResize?.disconnect();
    this.predictiveSurface = null;
    super.disconnectedCallback();
  }
  updated() {
    const dialog = this.renderRoot.querySelector("dialog");
    if (dialog) {
      if (this.open && !dialog.open && this.isConnected) dialog.showModal();
      else if (!this.open && dialog.open) dialog.close();
    }
    const surface = dialog || this.renderRoot.querySelector(".sheet");
    if (surface !== this.predictiveSurface) {
      this.predictiveResize?.disconnect();
      this.predictiveResize = new ResizeObserver(() => this.updatePredictiveBack());
      if (surface) this.predictiveResize.observe(surface);
      this.predictiveSurface = surface;
    }
    this.updatePredictiveBack();
  }
  updatePredictiveBack() {
    const surface = this.predictiveSurface;
    if (!surface) return;
    const progress = Math.max(0, Math.min(1, Number(this.predictiveBackProgress) || 0));
    const width = surface.offsetWidth;
    const height = surface.offsetHeight;
    const scaleX = width ? 1 - Math.min(48, width) * progress / width : 1;
    const scaleY = height ? 1 - Math.min(24, height) * progress / height : 1;
    surface.style.scale = progress ? scaleX + " " + scaleY : "";
    surface.style.transformOrigin = progress ? "50% " + (surface.offsetTop + height) + "px" : "";
    const content = surface.querySelector(".sheet-content");
    if (content) content.style.scale = progress && scaleY ? "1 " + scaleX / scaleY : "";
  }
  pointerStart(event) {
    this.startY = event.clientY;
    this.dragOffset = 0;
    event.currentTarget.setPointerCapture(event.pointerId);
  }
  pointerMove(event) {
    if (this.startY == null) return;
    this.dragOffset = event.clientY - this.startY;
    const sheet = this.renderRoot.querySelector("dialog, .sheet");
    if (sheet) sheet.style.translate = `0 ${Math.max(0, this.dragOffset)}px`;
  }
  pointerEnd(event) {
    const delta = event.clientY - this.startY;
    const sheet = this.renderRoot.querySelector("dialog, .sheet");
    if (sheet) sheet.style.translate = "";
    this.startY = null;
    if (delta > 50) {
      if (this.expanded) this.expanded = false;
      else this.close();
    } else if (delta < -50) this.expanded = true;
    else this.expanded = !this.expanded;
    this.suppressClick = true;
    setTimeout(() => (this.suppressClick = false), 0);
  }
  content() {
    return html`<div class="sheet-content">${this.draggable
        ? html`<button
            class="handle"
            type="button"
            aria-label=${this.expanded ? "Collapse sheet" : "Expand sheet"}
            aria-expanded=${this.expanded}
            @pointerdown=${this.pointerStart}
            @pointermove=${this.pointerMove}
            @pointerup=${this.pointerEnd}
            @click=${() => {
              if (!this.suppressClick) this.expanded = !this.expanded;
            }}
          ></button>`
        : ""}<slot></slot></div>`;
  }
  render() {
    return this.standard
      ? html`<section
          class="sheet"
          part="container"
          role="region"
          aria-label=${this.label}
          ?hidden=${!this.open}
        >
          ${this.content()}
        </section>`
      : html`<dialog
          part="container"
          aria-label=${this.label}
          @close=${() => {
            if (!this.renderRoot.querySelector("dialog").open) {
              this.open = false;
              emit(this, "close", {});
            }
          }}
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
        </dialog>`;
  }
}
register("m3-bottom-sheet", M3BottomSheet);

export class M3Tooltip extends LitElement {
  static properties = {
    text: { type: String },
    headline: { type: String },
    rich: { type: Boolean, reflect: true },
    placement: { type: String, reflect: true },
    visible: { state: true },
  };
  static styles = [
    base,
    css`
      :host {
        display: inline-block;
        position: relative;
      }
      .tip {
        position: absolute;
        z-index: 10;
        inset-block-end: calc(100% + 4px);
        inset-inline-start: 50%;
        transform: translateX(-50%);
        width: max-content;
        max-width: 200px;
        min-height: 24px;
        padding: 4px 8px;
        border-radius: 4px;
        background: var(--md-sys-color-inverse-surface, #322f35);
        color: var(--md-sys-color-inverse-on-surface, #f5eff7);
        font-size: 12px;
        line-height: 16px;
        pointer-events: none;
      }
      .tip {
        opacity: 1;
        scale: 1;
        transition:
          opacity var(--m3e-sys-motion-spring-fast-effects-duration, 150ms)
            var(--m3e-sys-motion-spring-fast-effects-easing, ease),
          scale var(--m3e-sys-motion-spring-fast-spatial-duration, 220ms)
            var(--m3e-sys-motion-spring-fast-spatial-easing, ease),
          display var(--m3e-sys-motion-spring-fast-effects-duration, 150ms)
            allow-discrete;
      }
      .tip[hidden] {
        display: none;
        opacity: 0;
        scale: 0.9;
      }
      @starting-style {
        .tip:not([hidden]) {
          opacity: 0;
          scale: 0.9;
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .tip {
          transition: none;
        }
      }
      :host([placement="bottom"]) .tip {
        inset-block-end: auto;
        inset-block-start: calc(100% + 4px);
      }
      :host([rich]) .tip {
        background: var(--md-sys-color-surface-container, #f3edf7);
        color: var(--md-sys-color-on-surface-variant, #49454f);
        border-radius: 12px;
        max-width: 320px;
        padding: 12px 16px 8px;
        font-size: 14px;
        line-height: 20px;
        letter-spacing: 0.25px;
        box-shadow: var(--m3e-sys-elevation-level2-shadow, 0 1px 2px #0000004d, 0 2px 6px 2px #00000026);
        pointer-events: auto;
      }
      .headline {
        color: var(--md-sys-color-on-surface-variant, #49454f);
        font-weight: 500;
        font-size: 14px;
        line-height: 20px;
        letter-spacing: 0.1px;
        margin-block-end: 4px;
      }
      .visually-hidden {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        clip-path: inset(50%);
        white-space: nowrap;
      }
      :host([rich]) .tip::before {
        content: "";
        position: absolute;
        inset: -6px 0 auto;
        height: 6px;
      }
    `,
  ];
  constructor() {
    super();
    this.text = "";
    this.visible = false;
    this.rich = false;
    this.placement = "top";
    this.headline = "";
  }
  get trigger() {
    return [...this.children].find(
      (child) => child !== this.description && !child.slot,
    );
  }
  updated() {
    const text = [this.headline, this.text].filter(Boolean).join(". ");
    if (!this.description) {
      this.description = document.createElement("span");
      this.description.slot = "description";
      this.description.id = `m3-tooltip-${++M3Tooltip.count}`;
    }
    if (this.description.textContent !== text) this.description.textContent = text;
    if (text && !this.description.isConnected) this.append(this.description);
    const trigger = this.trigger;
    if (!trigger) return;
    const current = trigger.getAttribute("aria-describedby");
    if (text && (!current || current === this.description.id))
      trigger.setAttribute("aria-describedby", this.description.id);
    else if (!text && current === this.description.id)
      trigger.removeAttribute("aria-describedby");
  }
  render() {
    return html`<span
        @mouseenter=${() => (this.visible = true)}
        @mouseleave=${() => {
          if (this.rich)
            setTimeout(() => {
              if (!this.matches(":hover") && !this.matches(":focus-within"))
                this.visible = false;
            }, 80);
          else
            setTimeout(() => {
              if (!this.matches(":hover") && !this.matches(":focus-within"))
                this.visible = false;
            }, 1500);
        }}
        @focusin=${() => (this.visible = true)}
        @focusout=${() => (this.visible = this.matches(":hover"))}
        @keydown=${(event) => {
          if (event.key === "Escape") this.visible = false;
        }}
        ><slot @slotchange=${() => this.requestUpdate()}></slot></span
      ><span class="visually-hidden"><slot name="description"></slot></span
      ><span
        class="tip"
        part="tooltip"
        role=${this.interactive ? "dialog" : "tooltip"}
        aria-label=${this.interactive ? this.headline || this.text : nothing}
        aria-hidden=${this.interactive ? nothing : "true"}
        ?hidden=${!this.visible}
        @mouseenter=${() => (this.visible = true)}
        @mouseleave=${() => (this.visible = this.matches(":focus-within"))}
        >${this.rich
          ? html`<div class="headline">${this.headline}</div>`
          : ""}${this.text}<slot name="content"></slot
        ><slot name="actions" @slotchange=${() => this.requestUpdate()}></slot
      ></span>`;
  }
  get interactive() {
    return this.rich && Boolean(this.querySelector(':scope > [slot="actions"]'));
  }
}
M3Tooltip.count = 0;
register("m3-tooltip", M3Tooltip);

export class M3Banner extends LitElement {
  static styles = [
    base,
    css`
      :host {
        display: block;
      }
      div {
        ${surface};
        padding: 16px;
        display: flex;
        gap: 16px;
        align-items: center;
        flex-wrap: wrap;
        border-radius: 12px;
      }
      .message {
        flex: 1;
        min-width: 160px;
      }
    `,
  ];
  render() {
    return html`<div part="container">
      <slot name="icon"></slot><span class="message" role="status"
        ><slot></slot></span
      ><slot name="actions"></slot>
    </div>`;
  }
}
register("m3-banner", M3Banner);
