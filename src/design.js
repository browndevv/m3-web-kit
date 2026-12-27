import { springToLinear, springValue } from "@kyralabs/m3e-motion";
import {
  argbFromHex,
  hexFromArgb,
  Hct,
  SchemeExpressive,
  SchemeTonalSpot,
  SchemeVibrant,
  SchemeFidelity,
  SchemeContent,
  SchemeMonochrome,
  SchemeNeutral,
  SchemeRainbow,
  SchemeFruitSalad,
} from "./generated/material-color.js";
import {
  MaterialShapes,
  Morph,
  morphToPath,
  roundedPolygonToPath,
  RoundedPolygon,
} from "material-shapes-ts";
import { LitElement, html, css } from "lit";
import { styleMap } from "lit/directives/style-map.js";
import { register } from "./shared.js";

export { MaterialShapes, Morph, morphToPath, roundedPolygonToPath };
const schemes = {
  expressive: SchemeExpressive,
  "tonal-spot": SchemeTonalSpot,
  vibrant: SchemeVibrant,
  fidelity: SchemeFidelity,
  content: SchemeContent,
  monochrome: SchemeMonochrome,
  neutral: SchemeNeutral,
  rainbow: SchemeRainbow,
  "fruit-salad": SchemeFruitSalad,
};
const colorRoles = [
  "background",
  "onBackground",
  "surface",
  "surfaceDim",
  "surfaceBright",
  "surfaceContainerLowest",
  "surfaceContainerLow",
  "surfaceContainer",
  "surfaceContainerHigh",
  "surfaceContainerHighest",
  "onSurface",
  "surfaceVariant",
  "onSurfaceVariant",
  "inverseSurface",
  "inverseOnSurface",
  "outline",
  "outlineVariant",
  "shadow",
  "scrim",
  "surfaceTint",
  "primary",
  "onPrimary",
  "primaryContainer",
  "onPrimaryContainer",
  "primaryFixed",
  "primaryFixedDim",
  "onPrimaryFixed",
  "onPrimaryFixedVariant",
  "inversePrimary",
  "secondary",
  "onSecondary",
  "secondaryContainer",
  "onSecondaryContainer",
  "secondaryFixed",
  "secondaryFixedDim",
  "onSecondaryFixed",
  "onSecondaryFixedVariant",
  "tertiary",
  "onTertiary",
  "tertiaryContainer",
  "onTertiaryContainer",
  "tertiaryFixed",
  "tertiaryFixedDim",
  "onTertiaryFixed",
  "onTertiaryFixedVariant",
  "error",
  "onError",
  "errorContainer",
  "onErrorContainer",
];
export function createTheme(
  seed = "#6750a4",
  { dark = false, variant = "expressive", contrast = 0 } = {},
) {
  const Scheme = schemes[variant];
  if (!Scheme) throw new RangeError(`Unknown color scheme: ${variant}`);
  const source = Hct.fromInt(
    typeof seed === "number" ? seed : argbFromHex(seed),
  );
  const scheme = new Scheme(
    source,
    dark,
    Math.max(-1, Math.min(1, contrast)),
    "2025",
  );
  return Object.fromEntries(
    colorRoles.map((role) => [
      `--md-sys-color-${role.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)}`,
      hexFromArgb(scheme[role]),
    ]),
  );
}
export function applyTheme(target, seed, options = {}) {
  const tokens = createTheme(seed, options);
  target.setAttribute("data-m3-theme", options.dark ? "dark" : "light");
  for (const [name, value] of Object.entries(tokens))
    target.style.setProperty(name, value);
  return tokens;
}
// An analytic damped spring response, sampled into a CSS linear() timing function.
export const motionSchemes = {
  expressive: {
    fast: { spatial: [800, 0.6], effects: [3800, 1] },
    default: { spatial: [380, 0.8], effects: [1600, 1] },
    slow: { spatial: [200, 0.8], effects: [800, 1] },
  },
  standard: {
    fast: { spatial: [1400, 0.9], effects: [3800, 1] },
    default: { spatial: [700, 0.9], effects: [1600, 1] },
    slow: { spatial: [300, 0.9], effects: [800, 1] },
  },
};
export function spring(stiffness = 380, damping = 0.8) {
  if (
    !Number.isFinite(stiffness) ||
    stiffness <= 0 ||
    !Number.isFinite(damping) ||
    damping <= 0 ||
    damping > 1
  )
    throw new RangeError(
      "Spring requires positive stiffness and damping ratio in (0, 1].",
    );
  const spec = { stiffness, dampingRatio: damping };
  const { durationMillis: duration, easing } = springToLinear(spec);
  const response = (progress) => springValue(spec, progress * duration, 0, 1);
  return { duration, easing, response };
}
/** Desktop motion heuristic. Size and travel are measured in CSS pixels. */
export function desktopMotion(size, distance) {
  const scale = Math.max(0, size) + Math.abs(distance);
  const speed = scale < 240 ? "fast" : scale < 720 ? "default" : "slow";
  const { duration, easing } = spring(...motionSchemes.expressive[speed].spatial);
  return {
    duration: globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches ? 0 : duration,
    easing,
  };
}
let nextClip = 0;
const hexagon = RoundedPolygon.createFromNumVertices(6);
const kitShapeNames = MaterialShapes.names.map((name) =>
  name === "ClamShell" ? "Hexagon" : name,
);
export const shapeNames = kitShapeNames;
const getShape = (name) => {
  if (name === "Hexagon") return hexagon;
  if (name === "ClamShell") return MaterialShapes.byName("ClamShell");
  return MaterialShapes.byName(
    MaterialShapes.names.includes(name) ? name : "Circle",
  );
};
export function shapePath(name) {
  return roundedPolygonToPath(getShape(name)).toSvgPathData();
}
export function morphShapePath(from, to, progress) {
  return morphToPath(
    new Morph(getShape(from), getShape(to)),
    Math.min(1, Math.max(0, progress)),
  ).toSvgPathData();
}
export class M3Shape extends LitElement {
  static properties = {
    shape: { type: String },
    morphTo: { type: String, attribute: "morph-to" },
    progress: { type: Number },
    path: { state: true },
  };
  static styles = [
    css`
      :host {
        display: inline-block;
        position: relative;
        width: var(--m3-shape-size, 96px);
        aspect-ratio: 1;
      }
      svg {
        width: 100%;
        height: 100%;
        display: block;
      }
      .content {
        position: absolute;
        inset: 0;
        display: grid;
        place-items: center;
      }
      ::slotted(img) {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
      :host([hidden]) {
        display: none;
      }
    `,
  ];
  constructor() {
    super();
    this.shape = "Circle";
    this.morphTo = "";
    this.progress = 0;
    this.path = "";
    this.clipId = `m3-shape-${++nextClip}`;
  }
  willUpdate(changed) {
    if (changed.has("shape") || changed.has("morphTo"))
      this.morph = this.morphTo
        ? new Morph(getShape(this.shape), getShape(this.morphTo))
        : null;
    if (
      changed.has("shape") ||
      changed.has("morphTo") ||
      changed.has("progress")
    )
      this.path = this.morph
        ? morphToPath(
            this.morph,
            Math.max(0, Math.min(1, this.progress)),
          ).toSvgPathData()
        : shapePath(this.shape);
  }
  render() {
    return html`<svg
        viewBox="0 0 1 1"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <clipPath id=${this.clipId} clipPathUnits="objectBoundingBox">
            <path d=${this.path} />
          </clipPath>
        </defs>
        <path d=${this.path} fill="currentColor" />
      </svg>
      <div
        class="content"
        style=${styleMap({ clipPath: `url(#${this.clipId})` })}
      >
        <slot></slot>
      </div>`;
  }
}
register("m3-shape", M3Shape);
