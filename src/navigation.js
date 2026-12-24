import "./icon.js";
import { LitElement, html, css } from "lit";
import { base, surface, register, emit } from "./shared.js";
import "@material/web/menu/menu.js";
import "@material/web/menu/menu-item.js";
import "./actions.js";

export class M3TopAppBar extends LitElement {
  static properties = {
    variant: { type: String, reflect: true },
    xr: { type: Boolean, reflect: true },
    centerTitle: { type: Boolean, attribute: "center-title", reflect: true },
    scrolled: { type: Boolean, reflect: true },
    scrollBehavior: {
      type: String,
      attribute: "scroll-behavior",
      reflect: true,
    },
    scrollTarget: { type: String, attribute: "scroll-target" },
    collapsed: { type: Boolean, reflect: true },
  };
  static styles = [
    base,
    css`
      :host {
        display: block;
        background: var(--md-sys-color-surface, #fef7ff);
        transition: background-color
          var(--m3e-sys-motion-spring-fast-effects-duration, 150ms)
          var(--m3e-sys-motion-spring-fast-effects-easing, ease);
      }
      @media (prefers-reduced-motion: reduce) {
        :host {
          transition: none;
        }
      }
      :host([sticky]) {
        position: sticky;
        top: 0;
        z-index: 5;
      }
      :host([scrolled]) {
        background: var(--md-sys-color-surface-container, #f3edf7);
      }
      header,
      .title {
        transition:
          min-height var(--m3e-sys-motion-spring-default-spatial-duration)
            var(--m3e-sys-motion-spring-default-spatial-easing),
          padding var(--m3e-sys-motion-spring-default-spatial-duration)
            var(--m3e-sys-motion-spring-default-spatial-easing);
      }
      :host([collapsed]) header {
        min-height: 64px !important;
        flex-wrap: nowrap !important;
        padding: 8px 16px !important;
        gap: 16px !important;
      }
      :host([collapsed]) .title {
        flex-basis: auto !important;
        order: 0 !important;
        padding: 0 !important;
        font-size: 22px !important;
        line-height: 28px !important;
      }
      :host([collapsed]) ::slotted([slot="navigationIcon"]),
      :host([collapsed]) .actions {
        min-height: 0 !important;
      }
      :host([collapsed]) .subtitle,
      :host([collapsed]) ::slotted([slot="image"]) {
        display: none;
      }
      ::slotted([slot="image"]) {
        display: block;
        width: 100%;
        max-height: 240px;
        object-fit: cover;
      }
      @media (prefers-reduced-motion: reduce) {
        header,
        .title {
          transition: none;
        }
      }
      .subtitle {
        font-size: 14px;
        color: var(--md-sys-color-on-surface-variant, #49454f);
      }
      :host([variant="search"]) .title {
        min-width: 0;
        flex: 1;
      }
      :host([variant="search"]) ::slotted(m3-search),
      :host([variant="search"]) ::slotted(m3-search-view) {
        width: 100%;
        max-width: 720px;
      }
      header {
        min-height: 64px;
        padding: 8px 16px;
        display: flex;
        align-items: center;
        gap: 16px;
      }
      :host([variant="search"]) header {
        min-height: 64px;
        padding: 4px;
        gap: 4px;
      }
      .title {
        flex: 1;
        font-size: 22px;
        line-height: 28px;
        overflow-wrap: anywhere;
      }
      :host([center-title]) .title {
        text-align: center;
      }
      .actions {
        display: flex;
        align-items: center;
        gap: 4px;
      }
      .subtitle {
        display: none;
      }
      :host([has-subtitle]) .subtitle {
        display: block;
      }
      :host(:is([variant="medium"], [variant="medium-flexible"])) header,
      :host(:is([variant="large"], [variant="large-flexible"])) header {
        flex-wrap: wrap;
        align-items: center;
        column-gap: 4px;
        row-gap: 8px;
        padding: 0 4px 12px;
      }
      :host(:is([variant="medium"], [variant="medium-flexible"])) header {
        min-height: 112px;
      }
      :host(:is([variant="large"], [variant="large-flexible"])) header {
        min-height: 120px;
      }
      :host(:is([variant="medium"], [variant="medium-flexible"], [variant="large"], [variant="large-flexible"]))
        ::slotted([slot="navigationIcon"]),
      :host(:is([variant="medium"], [variant="medium-flexible"], [variant="large"], [variant="large-flexible"]))
        .actions {
        min-height: 56px;
      }
      :host([xr]) {
        border-radius: 36px;
        overflow: hidden;
      }
      :host([xr]) header {
        min-height: 72px;
        padding: 8px 16px;
      }
      :host(:is([variant="medium"], [variant="medium-flexible"])) .title,
      :host(:is([variant="large"], [variant="large-flexible"])) .title {
        flex-basis: 100%;
        order: 1;
        padding: 0 12px;
        font-size: 28px;
        line-height: 36px;
      }
      :host(:is([variant="large"], [variant="large-flexible"])) .title {
        font-size: 36px;
        line-height: 44px;
      }
      :host([variant="small"]) .subtitle {
        font-size: 12px;
      }
      :host(:is([variant="medium"], [variant="medium-flexible"])) .subtitle {
        font-size: 14px;
        line-height: 20px;
        margin-top: 4px;
      }
      :host(:is([variant="large"], [variant="large-flexible"])) .subtitle {
        font-size: 16px;
        line-height: 24px;
        margin-top: 8px;
      }
      :host(:is([variant="medium"], [variant="medium-flexible"])) .actions,
      :host(:is([variant="large"], [variant="large-flexible"])) .actions {
        margin-inline-start: auto;
      }
    `,
  ];
  constructor() {
    super();
    this.variant = "small";
    this.xr = false;
    this.centerTitle = false;
    this.scrolled = false;
    this.scrollBehavior = "pinned";
    this.collapsed = false;
    this.onScroll = () => {
      const offset =
        this.scrollElement === window
          ? window.scrollY
          : this.scrollElement?.scrollTop || 0;
      this.scrolled = offset > 0;
      if (this.scrollBehavior === "exit-until-collapsed")
        this.collapsed = offset > 0;
      if (this.scrollBehavior === "enter-always")
        this.collapsed = offset > 0 && offset >= (this.lastScroll || 0);
      this.lastScroll = offset;
    };
  }
  connectedCallback() {
    super.connectedCallback();
    this.scrollElement = this.scrollTarget
      ? this.ownerDocument.getElementById(this.scrollTarget)
      : this.ownerDocument.defaultView;
    this.scrollElement?.addEventListener("scroll", this.onScroll, {
      passive: true,
    });
    this.onScroll();
  }
  disconnectedCallback() {
    this.scrollElement?.removeEventListener("scroll", this.onScroll);
    super.disconnectedCallback();
  }
  firstUpdated() {
    this.renderRoot
      .querySelector('slot[name="subtitle"]')
      ?.addEventListener("slotchange", () => this.syncSubtitle());
    this.syncSubtitle();
  }
  syncSubtitle() {
    const slot = this.renderRoot.querySelector('slot[name="subtitle"]');
    const assigned = slot?.assignedNodes({ flatten: true }) || [];
    const hasSubtitle = assigned.some((node) =>
      node.nodeType === Node.ELEMENT_NODE
        ? true
        : Boolean(node.textContent?.trim()),
    );
    this.toggleAttribute("has-subtitle", hasSubtitle);
  }
  render() {
    return html`<header part="container">
        <slot name="navigationIcon"></slot>
        <div class="title" part="title">
          <slot name="title"></slot>
          <div class="subtitle"><slot name="subtitle"></slot></div>
        </div>
        <div class="actions"><slot name="actionItems"></slot></div>
      </header>
      <slot name="image"></slot> <slot></slot>`;
  }
}
register("m3-top-app-bar", M3TopAppBar);

export class M3BottomAppBar extends LitElement {
  static styles = [
    base,
    css`
      :host {
        display: block;
      }
      :host([sticky]) {
        position: sticky;
        bottom: 0;
        z-index: 4;
      }
      footer {
        ${surface};
        min-height: 80px;
        padding: 12px 16px;
        display: flex;
        align-items: center;
        gap: 8px;
      }
      .actions {
        flex: 1;
        display: flex;
        align-items: center;
        gap: 4px;
      }
    `,
  ];
  render() {
    return html`<footer part="container">
      <div class="actions"><slot></slot></div>
      <slot name="fab"></slot>
    </footer>`;
  }
}
register("m3-bottom-app-bar", M3BottomAppBar);

export class M3Toolbar extends LitElement {
  static properties = {
    docked: { type: Boolean, reflect: true },
    floating: { type: Boolean, reflect: true },
    xr: { type: Boolean, reflect: true },
    expanded: { type: Boolean, reflect: true },
    scrollBehavior: {
      type: String,
      attribute: "scroll-behavior",
      reflect: true,
    },
    scrollTarget: { type: String, attribute: "scroll-target" },
    overflow: { type: Boolean, reflect: true },
    overflowItems: { state: true },
  };
  constructor() {
    super();
    this.docked = false;
    this.floating = true;
    this.xr = false;
    this.expanded = true;
    this.scrollBehavior = "none";
    this.overflow = false;
    this.overflowItems = [];
    this.handleScroll = () => {
      const offset =
        this.scrollElement === window
          ? window.scrollY
          : this.scrollElement?.scrollTop || 0;
      const down = offset > (this.lastOffset || 0);
      if (this.scrollBehavior === "collapse")
        this.expanded = offset === 0 || !down;
      this.toggleAttribute(
        "scroll-hidden",
        this.scrollBehavior === "exit-always" && offset > 0 && down,
      );
      this.lastOffset = offset;
    };
  }
  connectedCallback() {
    super.connectedCallback();
    if (this.hasAttribute("docked")) this.floating = false;
    this.scrollElement = this.scrollTarget
      ? this.ownerDocument.getElementById(this.scrollTarget)
      : window;
    this.scrollElement?.addEventListener("scroll", this.handleScroll, {
      passive: true,
    });
    this.updateComplete.then(() => {
      if (!this.isConnected) return;
      this.observer = new ResizeObserver(() => this.measureOverflow());
      this.observer.observe(this);
      this.measureOverflow();
    });
  }
  disconnectedCallback() {
    this.scrollElement?.removeEventListener("scroll", this.handleScroll);
    this.observer?.disconnect();
    super.disconnectedCallback();
  }
  measureOverflow() {
    const items = [...this.children].filter(
      (item) => !item.hidden && item.slot !== "fab",
    );
    items.forEach((item) => item.removeAttribute("data-toolbar-overflow"));
    if (!this.overflow) {
      if (this.overflowItems.length) this.overflowItems = [];
      return;
    }
    const container = this.renderRoot.querySelector(".bar");
    if (!container) return;
    const style = getComputedStyle(container);
    const available =
      container.clientWidth -
      parseFloat(style.paddingInlineStart) -
      parseFloat(style.paddingInlineEnd);
    const gap = parseFloat(style.columnGap) || 0;
    const widths = items.map((item) => item.getBoundingClientRect().width);
    const total =
      widths.reduce((sum, width) => sum + width, 0) +
      Math.max(0, items.length - 1) * gap;
    const hidden = [];
    if (total > available) {
      let used = 48;
      for (let index = 0; index < items.length; index++) {
        used += widths[index] + gap;
        if (used > available) {
          hidden.push(items[index]);
          items[index].setAttribute("data-toolbar-overflow", "");
        }
      }
    }
    if (
      hidden.length !== this.overflowItems.length ||
      hidden.some((item, index) => item !== this.overflowItems[index])
    )
      this.overflowItems = hidden;
  }
  static styles = [
    base,
    css`
      :host {
        display: inline-block;
      }
      .bar {
        ${surface};
        display: flex;
        align-items: center;
        gap: var(--m3e-comp-floating-toolbar-defaults-item-spacing, 0px);
        min-height: var(--m3e-comp-floating-toolbar-container-height, 64px);
        padding: 8px;
        border-radius: 32px;
      }
      :host([floating]) {
        margin: 16px;
      }
      :host([floating]) ::slotted(m3-icon-button) {
        min-inline-size: 48px;
        justify-content: center;
      }
      :host([vertical]) .bar {
        flex-direction: column;
      }
      :host([docked]) {
        display: block;
        margin: 0;
      }
      :host([docked]) .bar {
        gap: 32px;
        border-radius: 0;
        min-height: var(--m3e-comp-docked-toolbar-container-height, 64px);
        padding-inline: 16px;
        justify-content: center;
      }
      :host([floating]) .bar {
        box-shadow: 0 2px 6px #0002;
      }
      :host([vibrant]) .bar {
        background: var(--md-sys-color-primary-container, #eaddff);
        color: var(--md-sys-color-on-primary-container, #21005d);
      }
      :host([xr]) .bar {
        min-height: 72px;
        border-radius: 36px;
      }
      :host {
        transition: translate
          var(--m3e-sys-motion-spring-default-spatial-duration, 350ms)
          var(--m3e-sys-motion-spring-default-spatial-easing, ease);
      }
      :host([scroll-hidden]) {
        translate: 0 calc(100% + 16px);
      }
      ::slotted([data-toolbar-overflow]) {
        display: none !important;
      }
      :host(:not([expanded])) ::slotted(:not([slot="fab"])) {
        display: none;
      }
      :host([docked]) .bar {
        justify-content: center;
        gap: 32px;
      }
      @media (prefers-reduced-motion: reduce) {
        :host {
          transition: none;
        }
      }
    `,
  ];
  render() {
    return html`<div
      class="bar"
      part="container"
      role="toolbar"
      aria-label=${this.getAttribute("aria-label") || "Actions"}
    >
      <slot @slotchange=${() => this.measureOverflow()}></slot
      ><slot name="fab"></slot>
      ${this.expanded && this.overflowItems.length
        ? html`<m3-icon-button
              id="toolbar-overflow"
              variant="standard"
              label="More actions"
              @click=${() =>
                (this.renderRoot.querySelector("md-menu").open = true)}
              ><m3-icon name="more_horiz"></m3-icon></m3-icon-button
            ><md-menu anchor="toolbar-overflow"
              >${this.overflowItems.map(
                (item) =>
                  html`<md-menu-item
                    @click=${() => {
                      const control = item.shadowRoot?.querySelector("button");
                      if (control) control.click();
                      else item.click();
                    }}
                    >${item.label ||
                    item.getAttribute("aria-label") ||
                    item.textContent.trim() ||
                    "Action"}</md-menu-item
                  >`,
              )}</md-menu
            >`
        : ""}
    </div>`;
  }
}
register("m3-toolbar", M3Toolbar);

export class M3NavigationRail extends LitElement {
  static properties = {
    expanded: { type: Boolean, reflect: true },
    modal: { type: Boolean, reflect: true },
    open: { type: Boolean, reflect: true },
    adaptive: { type: Boolean, reflect: true },
    xr: { type: Boolean, reflect: true },
    label: { type: String },
  };
  static styles = [
    base,
    css`
      :host {
        display: inline-block;
        vertical-align: top;
      }
      nav {
        ${surface};
        width: 96px;
        min-height: 100%;
        padding: 16px 4px;
        display: flex;
        flex-direction: column;
        gap: 12px;
        align-items: center;
        border-radius: 0;
        transition: width
          var(--m3e-sys-motion-spring-default-spatial-duration, 350ms)
          var(--m3e-sys-motion-spring-default-spatial-easing, ease);
      }
      :host([xr]) nav {
        border-radius: 36px;
        padding: 20px 8px;
      }
      :host([expanded]) nav {
        width: 220px;
        align-items: stretch;
        --m3-nav-item-direction: row;
        --m3-nav-item-align: flex-start;
        --m3-nav-item-padding: 12px;
        --m3-nav-item-gap: 12px;
        --m3-nav-item-icon-width: 32px;
        --m3-nav-item-horizontal: 1;
        --m3-nav-item-active-bg: var(--md-sys-color-secondary-container);
        --m3-nav-item-icon-bg: transparent;
        --m3-nav-item-font-size: 14px;
      }
      .destinations {
        display: grid;
        gap: 8px;
        width: 100%;
      }
      dialog {
        padding: 0;
        border: 0;
        margin: 0;
        inset: 0 auto 0 0;
        height: 100dvh;
        max-height: 100dvh;
        border-radius: 0 24px 24px 0;
        background: transparent;
      }
      dialog {
        translate: -100% 0;
        transition:
          translate var(--m3e-sys-motion-spring-default-spatial-duration, 350ms)
            var(--m3e-sys-motion-spring-default-spatial-easing, ease),
          display var(--m3e-sys-motion-spring-default-spatial-duration, 350ms)
            allow-discrete,
          overlay var(--m3e-sys-motion-spring-default-spatial-duration, 350ms)
            allow-discrete;
      }
      :host(:dir(rtl)) dialog {
        translate: 100% 0;
        inset: 0 0 0 auto;
      }
      dialog[open],
      :host(:dir(rtl)) dialog[open] {
        translate: 0 0;
      }
      @starting-style {
        dialog[open] {
          translate: -100% 0;
        }
        :host(:dir(rtl)) dialog[open] {
          translate: 100% 0;
        }
      }
      dialog::backdrop {
        background: color-mix(
          in srgb,
          var(--md-sys-color-scrim, #000) 32%,
          transparent
        );
      }
      @media (prefers-reduced-motion: reduce) {
        nav,
        dialog {
          transition: none;
        }
      }
      dialog nav {
        height: 100%;
        width: min(220px, 90vw) !important;
      }
      .collapse {
        border: 0;
        background: none;
        color: inherit;
        width: 48px;
        height: 48px;
        margin: 0 auto;
        border-radius: 50%;
        font-size: 24px;
      }
      ::slotted([hide-when-collapsed]) {
        display: none;
      }
      :host([expanded]) ::slotted([hide-when-collapsed]) {
        display: initial;
      }
      @media (min-width: 840px) {
        :host([adaptive]:not([modal])) nav {
          width: 220px;
          align-items: stretch;
          --m3-nav-item-direction: row;
          --m3-nav-item-align: flex-start;
          --m3-nav-item-font-size: 14px;
        }
      }
    `,
  ];
  constructor() {
    super();
    this.expanded = false;
    this.modal = false;
    this.open = false;
    this.adaptive = false;
    this.xr = false;
    this.label = "Navigation";
  }
  show() {
    this.expanded = true;
    this.open = true;
  }
  close() {
    this.open = false;
    emit(this, "close", {});
  }
  updated() {
    const dialog = this.renderRoot.querySelector("dialog");
    if (dialog && this.isConnected) {
      if (this.open && !dialog.open) dialog.showModal();
      else if (!this.open && dialog.open) dialog.close();
    }
  }
  content() {
    return html`<nav part="container" aria-label=${this.label}>
      <button
        class="collapse"
        type="button"
        aria-label=${this.modal
          ? "Close navigation"
          : this.expanded
            ? "Collapse navigation"
            : "Expand navigation"}
        @click=${() => {
          if (this.modal) this.close();
          else this.expanded = !this.expanded;
        }}
      >
        <m3-icon
          name=${this.expanded || this.open ? "menu_open" : "menu"}
        ></m3-icon></button
      ><slot name="header"></slot><slot name="fab"></slot>
      <div class="destinations"><slot></slot></div>
    </nav>`;
  }
  render() {
    return this.modal
      ? html`<dialog
          aria-label=${this.label}
          @cancel=${this.close}
          @close=${() => {
            if (this.open && !this.renderRoot.querySelector("dialog").open)
              this.close();
          }}
        >
          ${this.content()}
        </dialog>`
      : this.content();
  }
}
register("m3-navigation-rail", M3NavigationRail);

export class M3NavigationItem extends LitElement {
  static properties = {
    href: { type: String },
    active: { type: Boolean, reflect: true },
  };
  static styles = [
    base,
    css`
      :host {
        display: block;
      }
      a,
      button {
        position: relative;
        display: flex;
        flex-direction: var(--m3-nav-item-direction, column);
        gap: var(--m3-nav-item-gap, 4px);
        align-items: center;
        justify-content: var(--m3-nav-item-align, center);
        width: 100%;
        min-height: 64px;
        color: inherit;
        border: 0;
        background: none;
        text-decoration: none;
        padding: var(--m3-nav-item-padding, 4px);
        font-size: var(--m3-nav-item-font-size, 12px);
        font-weight: 500;
        border-radius: 999px;
        overflow: visible;
      }
      a:focus-visible,
      button:focus-visible {
        outline: none;
      }
      .icon {
        display: grid;
        place-items: center;
        position: relative;
        overflow: hidden;
        border-radius: 999px;
        min-width: var(--m3-nav-item-icon-width, 56px);
        height: 32px;
        font-size: 24px;
        transition: background-color
          var(--m3e-sys-motion-spring-fast-effects-duration, 150ms)
          var(--m3e-sys-motion-spring-fast-effects-easing, ease);
      }
      .icon::after,
      :host([data-expanded]) :is(a, button)::after {
        content: "";
        position: absolute;
        inset: 0;
        border-radius: inherit;
        background: var(
          --md-sys-color-on-secondary-container,
          #1d192b
        );
        opacity: 0;
        pointer-events: none;
        transition: opacity
          var(--m3e-sys-motion-spring-fast-effects-duration, 150ms)
          var(--m3e-sys-motion-spring-fast-effects-easing, ease);
      }
      :host([data-expanded]) .icon::after {
        content: none;
      }
      a:hover .icon::after,
      button:hover .icon::after,
      :host([data-expanded]) :is(a, button):hover::after {
        opacity: 0.08;
      }
      a:active .icon::after,
      button:active .icon::after,
      a:focus-visible .icon::after,
      button:focus-visible .icon::after,
      :host([data-expanded]) :is(a, button):is(:active, :focus-visible)::after {
        opacity: 0.1;
      }
      a:focus-visible .icon,
      button:focus-visible .icon,
      :host([data-expanded]) :is(a, button):focus-visible {
        outline: var(--m3e-sys-state-focus-indicator-thickness, 3px) solid
          var(--md-sys-color-secondary, #625b71);
        outline-offset: var(--m3e-sys-state-focus-indicator-outer-offset, 2px);
      }
      :host([data-expanded]) :is(a, button) {
        min-height: 56px;
        overflow: hidden;
      }
      :host([data-expanded]) :is(a, button):focus-visible .icon {
        outline: none;
      }
      @media (prefers-reduced-motion: reduce) {
        .icon,
        .icon::after,
        a::after,
        button::after {
          transition: none;
        }
      }
      :host([active]) {
        color: var(--md-sys-color-secondary, #625b71);
      }
      :host([active]) :is(a, button) {
        background: var(--m3-nav-item-active-bg, transparent);
      }
      :host([active]) .icon {
        background: var(
          --m3-nav-item-icon-bg,
          var(--md-sys-color-secondary-container, #e8def8)
        );
        color: var(--md-sys-color-on-secondary-container, #1d192b);
      }
      .icon,
      slot {
        position: relative;
        z-index: 1;
      }
    `,
  ];
  constructor() {
    super();
    this.active = false;
  }
  connectedCallback() {
    super.connectedCallback();
    this.syncExpanded();
    const rail = this.closest("m3-navigation-rail");
    this.railObserver?.disconnect();
    this.adaptiveQuery?.removeEventListener("change", this.syncExpandedBound);
    this.syncExpandedBound = () => this.syncExpanded();
    if (rail) {
      this.railObserver = new MutationObserver(() => this.syncExpanded());
      this.railObserver.observe(rail, {
        attributes: true,
        attributeFilter: ["expanded", "adaptive", "modal"],
      });
    }
    this.adaptiveQuery = window.matchMedia("(min-width: 840px)");
    this.adaptiveQuery.addEventListener("change", this.syncExpandedBound);
  }
  disconnectedCallback() {
    this.railObserver?.disconnect();
    this.adaptiveQuery?.removeEventListener("change", this.syncExpandedBound);
    super.disconnectedCallback();
  }
  syncExpanded() {
    const rail = this.closest("m3-navigation-rail");
    const adaptiveExpanded =
      Boolean(rail?.adaptive) &&
      !rail?.modal &&
      window.matchMedia("(min-width: 840px)").matches;
    this.toggleAttribute(
      "data-expanded",
      Boolean(rail?.expanded || adaptiveExpanded),
    );
  }
  render() {
    const content = html`<span class="icon" part="icon"
        >${this.active
          ? html`<slot name="active-icon"><slot name="icon"></slot></slot>`
          : html`<slot name="icon"></slot>`}</span
      >
      <slot></slot><slot name="badge"></slot>`;
    return this.href
      ? html`<a href=${this.href} aria-current=${this.active ? "page" : "false"}
          >${content}</a
        >`
      : html`<button type="button" aria-pressed=${Boolean(this.active)}>
          ${content}
        </button>`;
  }
}
register("m3-navigation-item", M3NavigationItem);
