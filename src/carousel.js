import { LitElement, html, css } from "lit";
import { repeat } from "lit/directives/repeat.js";
import {
  carouselStrategy,
  calculateMaxScrollOffset,
  carouselItemLayout,
  carouselItemScrollOffset,
  carouselCurrentItem,
  carouselItemZIndex,
  SpringAnimatable,
} from "@kyralabs/m3e-motion";
import { base, register, emit } from "./shared.js";
import "./icon.js";

const clamp = (value, minimum, maximum) =>
  Math.min(maximum, Math.max(minimum, value));
const px = (value) => `${Math.round(value * 1000) / 1000}px`;
const variants = new Set([
  "multi-browse",
  "uncontained",
  "uncontained-multi-aspect",
  "hero",
  "centered-hero",
  "full-screen",
]);

/** Material keyline carousel. The fixed-size pager and moving mask follow Compose's
 * Arrangement, Strategy and Modifier.carouselItem through the reference motion package.
 * Keeping the pager and mask separate preserves the native snap geometry during resizing. */
export class M3Carousel extends LitElement {
  static shadowRootOptions = {
    ...LitElement.shadowRootOptions,
    slotAssignment: "manual",
  };
  static properties = {
    variant: { type: String, reflect: true },
    alignment: { type: String, reflect: true },
    pagination: { type: Boolean, reflect: true },
    vertical: { type: Boolean, reflect: true },
    itemWidth: { type: Number, attribute: "item-width" },
    itemSpacing: { type: Number, attribute: "item-spacing" },
    contentPadding: { type: Number, attribute: "content-padding" },
    index: { state: true },
    showAll: { type: Boolean, attribute: "show-all", reflect: true },
    allVisible: { type: Boolean, attribute: "all-visible", reflect: true },
  };
  static styles = [
    base,
    css`
      :host {
        display: block;
        min-width: 0;
        --_shape: var(
          --m3-carousel-item-shape,
          var(--m3e-comp-carousel-item-shape, 28px)
        );
      }
      .track {
        display: flex;
        align-items: stretch;
        gap: var(--_spacing, 0px);
        overflow: auto hidden;
        scroll-snap-type: x mandatory;
        scrollbar-width: none;
        overscroll-behavior-x: contain;
        outline: none;
      }
      .track::-webkit-scrollbar {
        display: none;
      }
      .item {
        position: relative;
        flex: none;
        inline-size: var(--_item-size, var(--_focal-size, 100%));
        scroll-snap-align: start;
        scroll-snap-stop: always;
        scroll-margin-inline-start: var(--_snap, 0px);
        outline: none;
        z-index: var(--_item-z, auto);
      }
      .mask {
        display: block;
        box-sizing: border-box;
        block-size: 100%;
        inline-size: 100%;
        border-radius: var(--_shape);
        clip-path: inset(
          0 var(--_mask-end, 0px) 0 var(--_mask-start, 0px) round var(--_shape)
        );
        translate: var(--_shift, 0px) 0;
        overflow: hidden;
      }
      .mask::after {
        content: "";
        position: absolute;
        inset: 0;
        border-radius: inherit;
        background: var(--md-sys-color-on-surface);
        opacity: 0;
        pointer-events: none;
      }
      .item:hover .mask::after {
        opacity: var(--m3e-sys-state-hover-state-layer-opacity, 0.08);
      }
      .item:active .mask::after,
      .item:focus-visible .mask::after {
        opacity: var(--m3e-sys-state-pressed-state-layer-opacity, 0.1);
      }
      :host([all-visible]) .track {
        flex-wrap: wrap;
        overflow: visible;
        scroll-snap-type: none;
      }
      :host([all-visible]) .controls .arrow,
      :host([all-visible]) .pagination {
        display: none;
      }
      .show-all {
        border: none;
        background: var(--md-sys-color-secondary-container);
        color: var(--md-sys-color-on-secondary-container);
        border-radius: 999px;
        padding-inline: 16px;
        min-height: 48px;
      }
      :host([variant="uncontained-multi-aspect"]) .track {
        scroll-snap-type: none;
      }
      .item:focus-visible::after {
        content: "";
        position: absolute;
        inset-block: 0;
        inset-inline: var(--_mask-start, 0px) var(--_mask-end, 0px);
        border: 3px solid var(--md-sys-color-primary, #6750a4);
        border-radius: var(--_shape);
        translate: var(--_shift, 0px) 0;
        pointer-events: none;
      }
      ::slotted(img),
      ::slotted(video),
      ::slotted(svg) {
        display: block;
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
      .track.vertical {
        flex-direction: column;
        overflow: hidden auto;
        overscroll-behavior-y: contain;
        scroll-snap-type: y mandatory;
        block-size: var(--m3-carousel-height, 360px);
      }
      .vertical .item {
        inline-size: 100%;
        block-size: var(--_item-size, var(--_focal-size, 100%));
        scroll-margin-inline: 0;
        scroll-margin-block-start: var(--_snap, 0px);
      }
      .vertical .mask {
        clip-path: inset(
          var(--_mask-start, 0px) 0 var(--_mask-end, 0px) 0 round var(--_shape)
        );
        translate: 0 var(--_shift, 0px);
      }
      .vertical .item:focus-visible::after {
        inset-inline: 0;
        inset-block: var(--_mask-start, 0px) var(--_mask-end, 0px);
        translate: 0 var(--_shift, 0px);
      }
      :host([variant="full-screen"]) {
        --_shape: 0px;
      }
      :host([variant="uncontained"]) .track,
      :host([data-scrolling]) .track {
        scroll-snap-type: none;
      }
      .controls {
        display: flex;
        justify-content: flex-end;
        gap: 8px;
        margin-top: 8px;
        align-items: center;
      }
      .arrow {
        background: var(--md-sys-color-secondary-container, #e8def8);
        color: var(--md-sys-color-on-secondary-container, #1d192b);
        border: 0;
        border-radius: 999px;
        width: 48px;
        height: 48px;
        display: grid;
        place-items: center;
      }
      :host(
          :not([variant="hero"]):not([variant="centered-hero"]):not(
              [variant="full-screen"]
            )
        )
        .arrow {
        opacity: 0;
        transition: opacity 100ms;
      }
      @media (hover: none) {
        :host(
            :not([variant="hero"]):not([variant="centered-hero"]):not(
                [variant="full-screen"]
              )
          )
          .arrow {
          opacity: 1;
        }
      }
      :host(:hover) .arrow,
      :host(:focus-within) .arrow {
        opacity: 1 !important;
      }
      .pagination {
        display: flex;
        gap: 4px;
        margin-inline: auto;
        align-items: center;
      }
      .dot {
        width: 24px;
        height: 24px;
        border: 0;
        background: transparent;
        padding: 8px;
        display: grid;
        place-items: center;
        border-radius: 50%;
      }
      .dot::after {
        content: "";
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: var(--md-sys-color-outline, #79747e);
      }
      .dot[aria-current="true"]::after {
        background: var(--md-sys-color-primary, #6750a4);
        width: 12px;
        height: 12px;
      }
      @media (prefers-reduced-motion: reduce) {
        .arrow {
          transition: none;
        }
      }
    `,
  ];
  constructor() {
    super();
    this.variant = "multi-browse";
    this.alignment = "center"; // preserve existing hero alignment; start is explicit
    this.pagination = false;
    this.vertical = false;
    this.index = 0;
    this.maximum = 0;
    this.rests = [];
    this.handleScroll = () => this.place();
    this.stopOnInput = () => this.stopAnimation();
  }
  get items() {
    return Array.from(this.children).filter((child) => !child.hidden);
  }
  get wrappers() {
    return Array.from(this.renderRoot?.querySelectorAll(".item") || []);
  }
  get track() {
    return this.renderRoot?.querySelector(".track");
  }
  get isVertical() {
    return this.vertical || this.variant === "full-screen";
  }
  get layout() {
    return this.variant === "hero" && this.alignment === "center"
      ? "centered-hero"
      : variants.has(this.variant)
        ? this.variant
        : "multi-browse";
  }
  get currentItem() {
    return this.index;
  }
  get keylineStrategy() {
    return this.strategy;
  }
  connectedCallback() {
    super.connectedCallback();
    this.childObserver = new MutationObserver((records) => {
      if (
        records.some(
          (record) =>
            record.target === this || record.target.parentElement === this,
        )
      )
        this.requestUpdate();
    });
    this.childObserver.observe(this, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["hidden"],
    });
    this.updateComplete.then(() => {
      if (!this.isConnected || this.resizeObserver) return;
      this.resizeObserver = new ResizeObserver(() => this.measure(true));
      this.resizeObserver.observe(this.track);
      this.measure(true);
    });
  }
  disconnectedCallback() {
    this.childObserver?.disconnect();
    this.resizeObserver?.disconnect();
    this.resizeObserver = null;
    this.stopAnimation();
    super.disconnectedCallback();
  }
  updated(changed) {
    const items = this.items;
    const slots = [...this.renderRoot.querySelectorAll(".item slot")];
    slots.forEach((slot, index) => {
      if (slot.assignedElements()[0] !== items[index])
        slot.assign(items[index]);
    });
    if (
      items.length !== this.lastCount ||
      changed.size === 0 ||
      [...changed.keys()].some((key) => key !== "index")
    ) {
      this.lastCount = items.length;
      this.measure(true);
    }
  }
  dimension(value, available, fallback) {
    if (typeof value === "number")
      return Number.isFinite(value) && value >= 0 ? value : fallback;
    const text = String(value || "").trim();
    if (!text) return fallback;
    if (text.endsWith("%")) return (available * Number.parseFloat(text)) / 100;
    const numeric = Number.parseFloat(text);
    return Number.isFinite(numeric) ? numeric : fallback;
  }
  measure(preserveIndex = false) {
    const track = this.track;
    const wrappers = this.wrappers;
    if (!track || !wrappers.length) {
      this.strategy = null;
      this.maximum = 0;
      this.rests = [];
      return;
    }
    const size = this.isVertical ? track.clientHeight : track.clientWidth;
    if (size <= 0) return;
    const style = getComputedStyle(this);
    const defaultSpacing = this.layout === "full-screen" ? 16 : 8;
    const spacing = Math.max(
      0,
      this.dimension(
        this.itemSpacing ??
          style.getPropertyValue("--m3-carousel-item-spacing"),
        size,
        defaultSpacing,
      ),
    );
    const padding = Math.max(
      0,
      this.dimension(
        this.contentPadding ??
          style.getPropertyValue("--m3-carousel-content-padding"),
        size,
        this.layout === "full-screen" ? 0 : 16,
      ),
    );
    const oldSize = this.strategy?.itemMainAxisSize;
    const oldRests = this.rests;
    const remembered = clamp(this.index, 0, wrappers.length - 1);
    const requested =
      this.itemWidth ??
      style
        .getPropertyValue(
          this.isVertical
            ? "--m3-carousel-item-height"
            : "--m3-carousel-item-width",
        )
        .trim();
    const defaultItemSize =
      this.layout === "hero" || this.layout === "centered-hero" ? null : 186;
    const preferred =
      typeof requested === "number" || requested
        ? this.dimension(requested, size, defaultItemSize)
        : defaultItemSize;
    this.strategy = null;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const multiAspect = this.layout === "uncontained-multi-aspect";
    if (
      multiAspect ||
      this.allVisible ||
      (reduce && this.layout !== "full-screen")
    ) {
      const baseSize = Math.min(
        size,
        preferred || Math.max(1, size - 2 * padding),
      );
      const widths = this.items.map((item) => {
        if (!multiAspect) return baseSize;
        const explicit = Number(item.getAttribute("item-width"));
        if (explicit > 0) return Math.min(size, explicit);
        const ratio = (
          item.getAttribute("aspect-ratio") ||
          getComputedStyle(item).aspectRatio ||
          ""
        )
          .split("/")
          .map(Number);
        return ratio[0] > 0 && ratio[1] > 0
          ? Math.min(
              size,
              baseSize *
                (this.isVertical ? ratio[1] / ratio[0] : ratio[0] / ratio[1]),
            )
          : baseSize;
      });
      let offset = 0;
      const positions = widths.map((width) => {
        const start = offset;
        offset += width + spacing;
        return start;
      });
      this.maximum = this.allVisible ? 0 : Math.max(0, offset - spacing - size);
      this.rests = positions.map((rest) => clamp(rest, 0, this.maximum));
      track.style.setProperty("--_spacing", px(spacing));
      wrappers.forEach((wrapper, index) => {
        wrapper.style.setProperty("--_item-size", px(widths[index]));
        wrapper.style.removeProperty("--_snap");
      });
      this.removeAttribute("data-keylines");
      if (preserveIndex && !this.allVisible)
        this.setPosition(this.rests[remembered], true);
      this.place();
      return;
    }
    wrappers.forEach((wrapper) => wrapper.style.removeProperty("--_item-size"));
    if (this.layout !== "full-screen") {
      const strategy = carouselStrategy({
        layout: this.layout,
        availableSpace: size,
        itemSize: preferred,
        itemSpacing: spacing,
        itemCount: wrappers.length,
        minSmallItemSize: 40,
        maxSmallItemSize: 56,
        beforeContentPadding: padding,
        afterContentPadding: padding,
      });
      if (strategy.isValid) this.strategy = strategy;
    }
    const focal = this.strategy?.itemMainAxisSize ?? size;
    this.maximum = this.strategy
      ? calculateMaxScrollOffset(this.strategy, wrappers.length)
      : Math.max(0, wrappers.length * (focal + spacing) - spacing - size);
    this.rests = wrappers.map((_, index) =>
      this.strategy
        ? clamp(
            carouselItemScrollOffset(this.strategy, index, wrappers.length),
            0,
            this.maximum,
          )
        : clamp(index * (focal + spacing), 0, this.maximum),
    );
    track.style.setProperty("--_spacing", px(spacing));
    track.style.setProperty("--_focal-size", px(focal));
    this.toggleAttribute("data-keylines", Boolean(this.strategy));
    wrappers.forEach((wrapper, index) =>
      wrapper.style.setProperty(
        "--_snap",
        px(index * (focal + spacing) - this.rests[index]),
      ),
    );
    if (
      preserveIndex &&
      (oldSize !== focal ||
        oldRests.length !== this.rests.length ||
        oldRests.some((val, i) => Math.abs(val - this.rests[i]) > 0.5))
    ) {
      this.stopAnimation();
      this.setPosition(this.rests[remembered], true);
    }
    this.place();
  }
  position() {
    return this.isVertical
      ? this.track.scrollTop
      : Math.abs(this.track.scrollLeft);
  }
  setPosition(value, skipScroll = false) {
    const position = clamp(value, 0, this.maximum);
    if (this.isVertical) this.track.scrollTop = position;
    else
      this.track.scrollLeft =
        getComputedStyle(this.track).direction === "rtl" ? -position : position;
    if (!skipScroll) this.place();
  }
  place() {
    if (!this.track || !this.rests.length) return;
    const offset = clamp(this.position(), 0, this.maximum);
    let current = 0;
    if (this.strategy)
      current = carouselCurrentItem(this.strategy, this.rests.length, offset);
    else
      this.rests.forEach((rest, index) => {
        if (Math.abs(rest - offset) < Math.abs(this.rests[current] - offset))
          current = index;
      });
    if (offset >= this.maximum - 1 && this.maximum > 1)
      current = this.rests.length - 1;
    const rtl =
      !this.isVertical && getComputedStyle(this.track).direction === "rtl";
    this.wrappers.forEach((wrapper, index) => {
      const placed = this.strategy
        ? carouselItemLayout(this.strategy, index, offset, this.maximum)
        : null;
      const insetStart = placed?.maskStart ?? 0;
      const insetEnd = placed
        ? this.strategy.itemMainAxisSize - placed.maskEnd
        : 0;
      wrapper.style.setProperty(
        "--_mask-start",
        px(rtl ? insetEnd : insetStart),
      );
      wrapper.style.setProperty("--_mask-end", px(rtl ? insetStart : insetEnd));
      wrapper.style.setProperty(
        "--_shift",
        px((rtl ? -1 : 1) * (placed?.translation ?? 0)),
      );
      wrapper.style.setProperty(
        "--_item-z",
        String(Math.round(1000 * carouselItemZIndex(index, current))),
      );
      wrapper.dataset.visibleSize = px(
        placed?.size ??
          (this.isVertical ? wrapper.clientHeight : wrapper.clientWidth),
      );
    });
    if (this.index !== current) {
      this.index = current;
      emit(this, "change", { index: current });
    }
  }
  stopAnimation() {
    cancelAnimationFrame(this.animationFrame);
    this.animationFrame = 0;
    this.removeAttribute("data-scrolling");
  }
  goTo(
    index,
    animate = !matchMedia("(prefers-reduced-motion: reduce)").matches,
  ) {
    if (!this.rests.length) return;
    const target =
      this.rests[clamp(Math.round(index), 0, this.rests.length - 1)];
    this.stopAnimation();
    if (!animate || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      this.setPosition(target);
      return;
    }
    this.setAttribute("data-scrolling", "");
    const spring = new SpringAnimatable(this.position(), 1);
    spring.animateTo(
      target,
      { stiffness: 1500, dampingRatio: 1 },
      performance.now(),
      0,
    );
    const step = (now) => {
      this.setPosition(spring.sample(now));
      if (spring.isRunning) this.animationFrame = requestAnimationFrame(step);
      else {
        this.setPosition(target);
        this.stopAnimation();
      }
    };
    this.animationFrame = requestAnimationFrame(step);
  }
  scrollItems(direction) {
    this.goTo(this.index + direction);
  }
  handleKeydown(event) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey)
      return;
    const wrapper = event
      .composedPath()
      .find((node) => this.wrappers.includes(node));
    if (wrapper && event.target !== wrapper) return;
    const rtl = getComputedStyle(this.track).direction === "rtl";
    const previous = this.isVertical
      ? "ArrowUp"
      : rtl
        ? "ArrowRight"
        : "ArrowLeft";
    const next = this.isVertical
      ? "ArrowDown"
      : rtl
        ? "ArrowLeft"
        : "ArrowRight";
    if (![previous, next, "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const index = wrapper ? this.wrappers.indexOf(wrapper) : this.index;
    const target = clamp(
      event.key === "Home"
        ? 0
        : event.key === "End"
          ? this.items.length - 1
          : index + (event.key === next ? 1 : -1),
      0,
      this.items.length - 1,
    );
    this.wrappers[target]?.focus({ preventScroll: true });
    this.goTo(target);
  }
  render() {
    const items = this.items;
    const showPagination =
      this.pagination ||
      ["hero", "centered-hero", "full-screen"].includes(this.variant);
    return html`<div
      role="region"
      aria-roledescription="carousel"
      aria-label=${this.getAttribute("aria-label") || "Carousel"}
    >
      <div
        class="track ${this.isVertical ? "vertical" : ""}"
        part="track"
        tabindex="0"
        @scroll=${this.handleScroll}
        @wheel=${this.stopOnInput}
        @pointerdown=${this.stopOnInput}
        @touchstart=${this.stopOnInput}
        @keydown=${this.handleKeydown}
      >
        ${repeat(
          items,
          (item) => item,
          (_, index) =>
            html`<div
              class="item"
              role="group"
              aria-roledescription="slide"
              aria-label=${`${index + 1} of ${items.length}`}
              tabindex="0"
              @focusin=${() => {
                if (!this.allVisible) this.goTo(index);
              }}
            >
              <div class="mask" part="item"><slot></slot></div>
            </div>`,
        )}
      </div>
      <div class="controls">
        ${this.showAll
          ? html`<button
              type="button"
              class="show-all"
              aria-expanded=${Boolean(this.allVisible)}
              @click=${() => {
                this.allVisible = !this.allVisible;
                emit(this, "show-all", { expanded: this.allVisible });
              }}
            >
              ${this.allVisible ? "Show carousel" : "Show all"}
            </button>`
          : ""}
        <button
          class="arrow"
          type="button"
          aria-label="Previous item"
          ?disabled=${this.index <= 0}
          @click=${() => this.scrollItems(-1)}
        >
          <m3-icon
            name=${this.isVertical ? "keyboard_arrow_up" : "chevron_left"}
          ></m3-icon>
        </button>
        ${showPagination
          ? html`<div class="pagination">
              ${items.map(
                (_, index) =>
                  html`<button
                    class="dot"
                    type="button"
                    aria-label=${`Item ${index + 1}`}
                    aria-current=${this.index === index}
                    @click=${() => this.goTo(index)}
                  ></button>`,
              )}
            </div>`
          : ""}
        <button
          class="arrow"
          type="button"
          aria-label="Next item"
          ?disabled=${this.index >= items.length - 1}
          @click=${() => this.scrollItems(1)}
        >
          <m3-icon
            name=${this.isVertical ? "keyboard_arrow_down" : "chevron_right"}
          ></m3-icon>
        </button>
      </div>
    </div>`;
  }
}
register("m3-carousel", M3Carousel);
