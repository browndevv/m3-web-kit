import { LitElement, html, css } from "lit";
import { base, register } from "./shared.js";

/** Browser layout scaffold using Material window size breakpoints. */
export class M3AdaptiveLayout extends LitElement {
  static styles = [
    base,
    css`
      :host {
        display: block;
        min-height: 100dvh;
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
      :host(:not([has-support])) .layout {
        grid-template-columns: auto minmax(0, 1fr);
        grid-template-areas: "header header" "rail main";
      }
      @media (max-width: 599px) {
        :host(:not([has-support])) .layout {
          grid-template-columns: 1fr;
          grid-template-areas: "header" "main" "bottom";
        }
      }
    `,
  ];
  render() {
    return html`<div class="layout" part="layout">
      <header><slot name="header"></slot></header>
      <div class="rail"><slot name="rail"></slot></div>
      <main part="main"><slot></slot></main>
      <aside class="support">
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
