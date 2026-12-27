export { M3TabPanels } from "./tab-panels.js";
import { LitElement, html, css } from "lit";
import { base, register } from "./shared.js";

/** Browser layout scaffold using Material window size breakpoints. */
export class M3AdaptiveLayout extends LitElement {
  static properties = {
    pane: { type: String, reflect: true },
    expanded: { type: Boolean, reflect: true },
  };
  static styles = [
    base,
    css`
      :host {
        display: block;
        min-height: 100dvh;
      }
      :host([pane]) {
        min-height: 0;
        container-type: inline-size;
      }
      :host([pane]) .layout {
        min-height: 0;
        grid-template-columns: minmax(0, 1fr);
        grid-template-areas: "header" "main" "bottom";
        grid-template-rows: auto 1fr auto;
        position: relative;
      }
      :host([pane]) .rail { display: none; }
      :host([pane]) .bottom { display: block; }
      :host([pane]) main, :host([pane]) .support {
        display: block;
        padding: var(--m3-layout-padding, 16px);
        overflow: auto;
        min-height: 0;
      }
      :host([pane="support"]) .layout { grid-template-areas: "header" "support" "bottom"; }
      :host([pane]:not([expanded]):not([pane="support"])) .support,
      :host([pane="support"]:not([expanded])) main {
        position: absolute;
        inset: 0;
        visibility: hidden;
        pointer-events: none;
        grid-area: auto;
      }
      @container (min-width: 600px) {
        :host([pane]) .layout {
          grid-template-columns: auto minmax(0, 1fr);
          grid-template-areas: "header header" "rail main";
          grid-template-rows: auto 1fr;
        }
        :host([pane="support"]) .layout {
          grid-template-areas: "header header" "rail support";
        }
        :host([pane]) .rail { display: block; }
        :host([pane]) .bottom { display: none; }
      }
      :host([pane][expanded]) .layout {
        grid-template-columns: auto minmax(0, 1fr) minmax(0, var(--m3-support-width, 360px));
        grid-template-areas: "header header header" "rail main support";
      }
      :host([pane]) .layout { height: var(--m3-layout-height, auto); }
      @media (prefers-reduced-motion: no-preference) {
        :host([pane="main"]:not([expanded])) main,
        :host([pane="support"]:not([expanded])) .support {
          animation: reveal-pane var(--m3-fast-effects-duration, 150ms)
            var(--m3-fast-effects-easing, ease-out);
        }
        @keyframes reveal-pane {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      }
      .layout {
        display: grid;
        grid-template-areas: "header" "main" "bottom";
        grid-template-rows: auto 1fr auto;
        min-height: 100dvh;
        background: var(--md-sys-color-surface, #fef7ff);
      }
      header {
        grid-area: header;
        position: sticky;
        top: 0;
        z-index: 5;
      }
      .rail {
        display: none;
        grid-area: rail;
      }
      main {
        grid-area: main;
        min-width: 0;
        padding: var(--m3-layout-padding, 16px);
        display: grid;
        gap: var(--m3-layout-gap, 16px);
        align-content: start;
      }
      .support {
        display: none;
        grid-area: support;
        min-width: 0;
      }
      .bottom {
        grid-area: bottom;
        position: sticky;
        bottom: 0;
        z-index: 5;
      }
      @media (min-width: 600px) {
        .layout {
          grid-template-areas: "header header" "rail main";
          grid-template-columns: auto minmax(0, 1fr);
          grid-template-rows: auto 1fr;
        }
        .bottom {
          display: none;
        }
        .rail {
          display: block;
        }
        .rail slot {
          position: sticky;
          top: 64px;
        }
      }
      @media (min-width: 840px) {
        .layout {
          grid-template-areas: "header header header" "rail main support";
          grid-template-columns: auto minmax(0, 1fr) minmax(
              0,
              var(--m3-support-width, 360px)
            );
        }
        .support {
          display: block;
          padding: var(--m3-layout-padding, 24px);
        }
      }
      @media (min-width: 1200px) {
        main {
          padding: var(--m3-layout-padding, 24px);
        }
      }
      :host(:not([has-support]):not([pane])) .layout {
        grid-template-columns: auto minmax(0, 1fr);
        grid-template-areas: "header header" "rail main";
      }
      @media (max-width: 599px) {
        :host(:not([has-support]):not([pane])) .layout {
          grid-template-columns: 1fr;
          grid-template-areas: "header" "main" "bottom";
        }
      }
    `,
  ];
  connectedCallback() {
    super.connectedCallback();
    this.observer = new ResizeObserver(([entry]) => {
      if (this.pane) this.expanded = entry.contentRect.width >= 840;
    });
    this.observer.observe(this);
  }
  disconnectedCallback() {
    this.observer.disconnect();
    super.disconnectedCallback();
  }
  showSupport() {
    this.returnFocus = this.ownerDocument.activeElement;
    this.pane = "support";
  }
  showMain() {
    this.pane = "main";
  }
  updated(changed) {
    if (!this.pane) {
      if (changed.has("pane")) {
        this.expanded = false;
        this.renderRoot.querySelector("main").inert = false;
        this.renderRoot.querySelector("aside").inert = false;
      }
      return;
    }
    if (!changed.has("pane") && !changed.has("expanded")) return;
    const main = this.renderRoot.querySelector("main");
    const support = this.renderRoot.querySelector("aside");
    const showDetail = this.pane === "support";
    const hidden = showDetail ? main : support;
    const hadFocus = hidden.matches(":focus-within");
    main.inert = !this.expanded && showDetail;
    support.inert = !this.expanded && !showDetail;
    if (!this.expanded && (changed.has("pane") && changed.get("pane") ||
        hadFocus)) {
      const next = showDetail ? support : main;
      if (!showDetail && this.returnFocus?.isConnected && this.contains(this.returnFocus))
        this.returnFocus.focus({ preventScroll: true });
      else next.focus({ preventScroll: true });
    }
  }
  render() {
    return html`<div class="layout" part="layout">
      <header><slot name="header"></slot></header>
      <div class="rail"><slot name="rail"></slot></div>
      <main part="main" tabindex="-1"><slot></slot></main>
      <aside class="support" part="support" tabindex="-1">
        <slot
          name="support"
          @slotchange=${(event) =>
            this.toggleAttribute(
              "has-support",
              event.target.assignedElements().length > 0,
            )}
        ></slot>
      </aside>
      <div class="bottom"><slot name="navigation-bar"></slot></div>
    </div>`;
  }
}
register("m3-adaptive-layout", M3AdaptiveLayout);
