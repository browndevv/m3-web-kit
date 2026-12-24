/** Compose-derived Expressive elements and their public event/geometry APIs.
 * The 1.8.0 release is pinned to keep its documented token and behavior contract.
 * Import theme.css for the self-hosted fonts, generated tokens, and styles. */
export * from "@kyralabs/m3e-elements";
export {
  carouselStrategy,
  carouselKeylineList,
  carouselItemLayout,
  carouselItemScrollOffset,
  carouselCurrentItem,
  calculateMaxScrollOffset,
  SpringAnimatable,
  SpringSimulation,
  sliderTrackGeometry,
  sliderThumbBounds,
  springValue,
  springVelocity,
  springDurationMillis,
  circularIndeterminateFrame,
  indeterminateFrame,
  DatePickerModel,
  DateRangePickerModel,
  ClockDialModel,
  TimePickerModel,
  SheetState,
} from "@kyralabs/m3e-motion";
export * from "./reference-catalog.js";
export * from "./component-tokens.js";
