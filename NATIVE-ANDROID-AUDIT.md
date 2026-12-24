# AndroidX native reference audit (0.8.0)

## Revisions and method

The complete pinned AndroidX Material 3 golden archive contained **1,305 PNGs**. The source revision was `3272d4db072d2911dba376a3db257910127e17cf`; the golden revision was `f47044eddd302dd620ec92f3013861f006e1eff2`. The original screenshot fixtures were rendered on an Android API 35 emulator, generally at 2.625 pixels per dp. The browser comparison uses the same device pixel ratio and reproduces the selected Kotlin test setup.

**395** screenshot pairs across **36** component families and static color-role fixtures were directly compared. Median mean absolute RGB error was **4.917/255**. **182** pairs had equal raster dimensions. The measured error includes font shaping, antialiasing, shadows, ripple rendering, and discrepancies in older goldens drawn with different default palettes. The comparisons are measurements, not a zero-difference pass criterion.

The full family inventory, all 1,305 native PNG dimensions and SHA-256 hashes, comparison dimensions and errors, and separate Android typography samples are in [test/native-golden-inventory.json](test/native-golden-inventory.json).

## Coverage by family

| Family | Native PNGs in inventory | Direct comparisons | Kotlin screenshot tests |
| --- | ---: | ---: | --- |
| button-groups | 26 | 2 | ButtonGroupScreenshotTest.kt |
| buttons | 74 | 68 | ButtonScreenshotTest.kt, ToggleButtonScreenshotTest.kt |
| extended-fab | 9 | 8 | FloatingActionButtonScreenshotTest.kt |
| fab-menu | 12 | 4 | FloatingActionButtonMenuScreenshotTest.kt |
| floating-action-button | 19 | 11 | FloatingActionButtonScreenshotTest.kt |
| icon-buttons | 33 | 31 | IconButtonScreenshotTest.kt |
| segmented-buttons | 8 | 4 | SegmentedButtonScreenshotTest.kt |
| split-button | 30 | 24 | SplitButtonScreenshotTest.kt |
| date-pickers | 54 | 6 | DatePickerScreenshotTest.kt, DateRangePickerScreenshotTest.kt, DateInputScreenshotTest.kt, DateRangeInputScreenshotTest.kt |
| time-pickers | 44 | 8 | TimePickerScreenshotTest.kt, TimeInputScreenshotTest.kt, TimePickerDialogScreenshotTest.kt |
| loading-indicator | 18 | 6 | LoadingIndicatorScreenshotTest.kt |
| progress-indicators | 57 | 4 | ProgressIndicatorScreenshotTest.kt, WavyProgressIndicatorScreenshotTest.kt |
| navigation-bar | 47 | 4 | NavigationBarScreenshotTest.kt, ShortNavigationBarScreenshotTest.kt, FloatingNavigationBarScreenshotTest.kt, NavigationItemScreenshotTest.kt |
| navigation-drawer | 19 | 2 | ModalNavigationDrawerScreenshotTest.kt, NavigationDrawerItemScreenshotTest.kt |
| navigation-rail | 44 | 2 | NavigationRailScreenshotTest.kt, WideNavigationRailScreenshotTest.kt, ModalWideNavigationRailScreenshotTest.kt |
| bottom-sheets | 5 | 5 | ModalBottomSheetScreenshotTest.kt |
| side-sheets | 0 | 0 | No matching screenshot class in the inspected device-test directory |
| app-bars | 50 | 2 | AppBarScreenshotTest.kt, AppBarRowScreenshotTest.kt, AppBarColumnScreenshotTest.kt |
| badges | 4 | 4 | BadgeScreenshotTest.kt |
| cards | 28 | 24 | CardScreenshotTest.kt |
| carousel | 16 | 1 | carousel/CarouselItemScopeTest.kt, carousel/CarouselParallaxScrollEffectScreenshotTest.kt |
| checkbox | 100 | 60 | CheckboxScreenshotTest.kt |
| chips | 34 | 14 | ChipScreenshotTest.kt |
| dialogs | 6 | 2 | AlertDialogScreenshotTest.kt |
| divider | 4 | 2 | DividerScreenshotTest.kt |
| lists | 46 | 6 | ListItemScreenshotTest.kt, InteractiveListScreenshotTest.kt |
| menus | 13 | 2 | MenuScreenshotTest.kt |
| radio-button | 21 | 19 | RadioButtonScreenshotTest.kt |
| scroll-fields | 7 | 4 | ScrollFieldScreenshotTest.kt |
| search | 48 | 2 | SearchBarScreenshotTest.kt |
| sliders | 51 | 14 | SliderScreenshotTest.kt |
| snackbar | 10 | 6 | SnackbarScreenshotTest.kt |
| switch | 17 | 14 | SwitchScreenshotTest.kt |
| tabs | 29 | 8 | TabScreenshotTest.kt |
| text-fields | 76 | 4 | TextFieldScreenshotTest.kt, OutlinedTextFieldScreenshotTest.kt, SecureTextFieldScreenshotTest.kt |
| toolbars | 70 | 2 | FloatingToolbarScreenshotTest.kt |
| tooltips | 4 | 2 | TooltipScreenshotTest.kt |

The native PNG counts include historical and custom-configuration fixtures. There are also 173 foundation/other screenshots, including 14 directly compared static color-role fixtures. The inventory records 910 native PNGs without a directly reproduced browser fixture. Of those, 19 have an identical SHA-256 hash to a directly compared reference. The duplicate data do not establish that the corresponding browser interaction was exercised. Side sheets have no native golden files in this archive.

## Corrections implemented

- Default light and dark color roles now follow the AndroidX palette source, including the previously divergent light on-container roles and fixed colors.
- Filled, elevated and outlined disabled cards composite their content and container independently. State overlays sit behind content and apply source elevation levels. Inset focus rings and selectable layer indication are available.
- New `m3-checkbox`, `m3-radio` and `m3-switch` controls inherit Material Web keyboard and form functionality and implement the native checkmark path, radio radius and thumb motion. The default inset focus rings match the newer Compose focus treatment. Use `focus-indication="layer"` for the older state-layer indication.
- Extended FAB width is interpolated using the fast spatial spring between measured expanded and collapsed widths. FAB appearance uses the native 0.2 to 1 scale and independent effects fade. The deprecated surface color variant uses the native tonal elevation blend and primary icon. FAB menu outer spacing follows the 16dp horizontal and bottom padding.
- Scroll field disabled surface and labels use native compositing, numeric values render with two digits and localized glyphs, and the 52dp slots use native motion tokens.
- Badges use direct native anchor offsets and content geometry, including programmatic value changes and RTL. Filter chips accept a decorative trailing Material Symbol. Standalone sliders retain their declared width instead of flattening into the surrounding layout.
- An optional root `data-m3-platform="android"` typography profile uses the packaged Roboto variable font.
- Bottom-sheet predictive-back scaling now uses the AndroidX 48dp horizontal and 24dp vertical distances with inverse child scaling. All five native progress snapshots were compared.
- Plain tooltips use the native 24dp geometry. Floating toolbar width reserves a 48dp target per button. Extended FAB text-only configurations no longer add an icon gap.

## 0.8.0 corrections

- Added explicit historical checkbox geometry and mark stroke configuration alongside the newer fixed-size mark.
- Reduced excessive action-button pressed ripple opacity to the Material pressed-state token. Corrected the source-transcribed dark tonal pressed fixture, whose Kotlin implementation actually uses the filled Button.
- Standard side sheets reserve width in coplanar layouts, support logical start and end edges, and release the space on close. Detached sheets use 16px margins and corners. The header, scrollable content, dividers and optional actions support the variants visible in the [official design kit](https://www.figma.com/community/file/1035203688168086460/material-3-design-kit) Sheets canvas and [Material side-sheet specifications](https://m3.material.io/components/side-sheets/specs). The public Figma preview exposes the canvas visually; design-node inspection requires access to a design file.
- The controlled side-sheet predictive-back transform follows [Material Android’s side-container implementation](https://github.com/material-components/material-components-android/blob/master/lib/java/com/google/android/material/motion/MaterialSideContainerBackHelper.java) and [dimension resources](https://github.com/material-components/material-components-android/blob/master/lib/java/com/google/android/material/motion/res/values/dimens.xml): 24dp shrink from the opposite edge, 12dp growth from the matching edge, 48dp vertical shrink and the native progress interpolator. Browser tests measure the scale endpoints and reset. System gesture dispatch and a native filmstrip require platform execution.

## Selected corrections measured against native screenshots (0.7.0 baseline)

| Fixture | Before (mean RGB error) | After |
| --- | ---: | ---: |
| Light checkbox default focus | 33.439 | 1.448 |
| Light radio default focus | 43.244 | 6.000 |
| Light badge with content | 19.720 | 3.181 |
| Dark badge with content | 19.341 | 1.984 |
| Dark surface FAB | 50.127 | 1.480 |
| Light slider | 27.163 | 2.350 |
| Dark slider | 40.770 | 1.365 |
| Light floating toolbar | 12.327 | 1.821 |
| Dark floating toolbar | 14.081 | 1.793 |
| Medium text-only extended FAB | 13.313 | 7.216 |

Before/after comparisons used the same source fixture and theme, except for corrected fixture icon/placement setup where the original fixture was inaccurate.

## Transition verification

The browser tests independently sample the twelve AndroidX motion presets and compare intermediate extended FAB widths, radio dot radii, switch thumb diameters and predictive-back sheet geometry with the source formulas. Pixel screenshots also include checked-to-unchecked, unchecked-to-checked and radio/switch animation fixtures at their native test clock times. The archive contains discrete snapshots; it does not contain a continuous sequence for every transition. The Android SDK, Java runtime and emulator are absent from the current workspace, so no newly rendered native traces or exhaustive per-frame native certification are available.

## Reproduce

Start the documentation server, unpack the official golden archive and run:

```sh
M3_NATIVE_GOLDENS=/path/to/androidx/golden/compose/material3/material3 \
  M3_NATIVE_URL=http://127.0.0.1:5173 \
  M3_NATIVE_OUTPUT=/tmp/m3-native-pixel-results \
  node scripts/native-pixel-audit.mjs
```

Set `M3_NATIVE_FILTER` to a case-insensitive filename regex to recheck a family. Set `M3_NATIVE_ANDROID_TYPE=1` to use the Android typography profile. The process writes the measured browser PNGs and a JSON report.

## Official sources

- [AndroidX screenshot testing guidance](https://androidx.github.io/androidx/testing.html)
- [Pinned Material 3 device-test sources](https://android.googlesource.com/platform/frameworks/support/+/3272d4db072d2911dba376a3db257910127e17cf/compose/material3/material3/src/androidDeviceTest/kotlin/androidx/compose/material3/)
- [Pinned golden archive](https://android.googlesource.com/platform/frameworks/support-golden/+/f47044eddd302dd620ec92f3013861f006e1eff2/compose/material3/material3/)
- [AndroidX implementation sources](https://android.googlesource.com/platform/frameworks/support/+/3272d4db072d2911dba376a3db257910127e17cf/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/)

The Android typography profile reduced the light scroll-field comparison from 24.056 to 9.962 mean RGB error and the light baseline button from 10.193 to 2.320. Other glyph and shape differences remain.

## Remaining differences

Individual variant/state fixtures without a reproduced browser equivalent remain open, along with the measured nonzero pixel errors. Native RenderThread ripple shaders, device font rasterization, platform shadow pixels, historical versus current token variants, operating-system predictive-back event integration and full transition traces require further device-level comparison. Five sheet scale snapshots are now measured with mean RGB errors from 0.957 to 1.515. These limits prevent claiming exhaustive pixel-perfect parity.

Rebuild the complete reference catalog after the unfiltered comparison:

```sh
node scripts/native-golden-catalog.mjs /path/to/goldens /tmp/m3-native-pixel-results/results.json
```

Each reference is indexed individually. The difference metrics describe the overlapping raster area; `unmappedPixelPercent` records the area outside that comparison. A comparison can have nonzero RGB error and unequal dimensions.
