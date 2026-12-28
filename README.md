# Material 3 Web Kit

Material 3 and Material 3 Expressive Web Components for any framework, built with Lit and Google's Material Web. The library includes 37 component families and provides dynamic color, a complete 35-shape library, emphasized typography, motion helpers and adaptive layout.

The original `md-*` elements continue to expose their upstream APIs. The `m3-*` elements implement additional and Expressive patterns. The library is independent of Google and is not an official platform implementation. It is not affiliated with or endorsed by Google.

[Live examples](https://m3-web-kit.pages.dev/components) · [Inbox demo](https://m3-web-kit.pages.dev/inbox) · [Report an issue](https://github.com/browndevv/m3-web-kit/issues/new) · [Component guide](docs/COMPONENTS.md) · [Known issues](MATERIAL3-COMPONENT-FINDINGS.md) · [Contributing](CONTRIBUTING.md) · [Apache 2.0 license](LICENSE)

## Installation

Install the public preview in your application.

```sh
npm install m3-web-kit@beta
```

Import the components and theme in your application entry point.

```js
import "m3-web-kit";
import "m3-web-kit/theme.css";
```

```html
<m3-button size="m" shape="square" toggle>Favorite</m3-button>
<m3-button id="save">Save</m3-button>
<m3-snackbar id="notice" action="Undo" dismissible></m3-snackbar>
<script type="module">
  document.querySelector("#save").addEventListener("click", () => {
    document.querySelector("#notice").show("Changes saved");
  });
</script>
```

The package ships native ES modules and TypeScript declarations for each entry point. Self-hosted fonts are delivered by the pinned token dependency. Use an npm-aware bundler such as Vite. For production, import the specific groups you need.

```js
import "m3-web-kit/actions";
import "m3-web-kit/feedback";
import "m3-web-kit/input";
import "m3-web-kit/theme.css";
```

## React and TypeScript

Version 0.9.0 adds `m3-web-kit/react` for React 18 and 19. Import components by class name, including `M3Button`, `MdFilledButton` and `M3eDatePicker`. TypeScript infers props and event details. For refs, import the element type from `m3-web-kit`.

```tsx
import { useState } from "react";
import { M3Button } from "m3-web-kit/react";
import "m3-web-kit/theme.css";

export function Favorite() {
  const [selected, setSelected] = useState(false);
  return (
    <M3Button toggle selected={selected} onChange={event => setSelected(event.detail.selected)}>
      Favorite
    </M3Button>
  );
}
```

## Run the documentation

From the checkout, run `npm run dev` and open the local URL printed by Vite. Visit `/components` for live examples and `/reference` for the API mapping. Run `npm run build` to generate the static site in `dist/`. Configure your host to serve `index.html` for client-side routes.

## Project status

The [component review](MATERIAL3-COMPONENT-FINDINGS.md) tracks layout, interaction and accessibility issues. The [AndroidX audit](NATIVE-ANDROID-AUDIT.md) documents the measured native comparisons and outstanding coverage. The [design kit review](MATERIAL3-FIGMA-KIT-AUDIT.md) and [specification history](MATERIAL3-SPEC-AUDIT.md) provide additional context.

## Material Symbols

The package bundles Google's self-hosted variable Material Symbols Rounded font through `theme.css`. Use Material icon names, with adjustable fill, weight, grade and optical size. All the gallery control glyphs use these icons; `md-icon` also uses the same font.

```html
<m3-icon name="favorite" filled size="24"></m3-icon>
<m3-icon-button label="Delete" variant="outlined"
  ><m3-icon name="delete"></m3-icon
></m3-icon-button>
<m3-button><m3-icon slot="icon" name="add"></m3-icon>New note</m3-button>
```

## Browser support

The library targets the latest two major versions of current browsers, matching the Material Web support floor:

| Browser | Version |
| --- | --- |
| Chrome | 120+ |
| Edge | 120+ |
| Firefox | 119+ |
| Safari | 16.4+ |

These browsers include `ElementInternals`. Older Safari needs an `ElementInternals` polyfill. Safari’s default Tab key moves between text fields; enable Full Keyboard Access to Tab through buttons and links. The Playwright suite runs Chromium, Firefox, and WebKit.

## Scope and upstream

All 37 catalog families now have a source-derived Expressive implementation path through the pinned reference elements and native CSS contracts, alongside our existing `m3-*` API. Carousel resizing uses the Compose `Arrangement`, `Strategy`, `KeylineSnapPosition`, and per-item translations and masks, with measured container changes and RTL/vertical support. Buttons, FABs, progress/loading indicators, and sliders use the same reference CSS or interaction drivers; the December scroll-field, chip, and inside-label text-field updates are implemented directly. The browser suite verifies the catalog tags, source token groups, CSS contracts, measured action geometry, and keyline interpolation. Documentation pages are screenshot-tested in Chromium. Native-platform rasterization, OS gesture details, and every possible combination of states are still compared separately from those docs screenshots; the reference source is AndroidX Compose Material3 1.5.0-beta01 plus the documented newer Expressive updates.

- [Material 3 component catalog](https://m3.material.io/components/)
- [Material 3 Expressive updates, 2026](https://m3.material.io/blog/2026-wrapped)
- [Material Web](https://github.com/material-components/material-web) (Apache-2.0)
- [M3 Expressive Web / Kyra Labs](https://github.com/kyra-labs/m3exp-web) (Apache-2.0), pinned 1.8.0: generated component tokens, CSS, reference custom elements, spring simulation and carousel keyline math. Source licenses and notices accompany the npm dependencies and generated style adapter.
- [Google Material Symbols](https://github.com/google/material-design-icons) (Apache-2.0), self-hosted rounded variable font from the pinned token package.
- [Material Color Utilities](https://github.com/material-foundation/material-color-utilities) (Apache-2.0). The generated color runtime bundles the 0.4.0 release to resolve extensionless imports in its published ESM; the reproducible entry is in `scripts/color-runtime-entry.js`.
- [Material Shapes TypeScript](https://github.com/ruanspies/material-shapes-ts) (Apache-2.0), a port of AndroidX Graphics Shapes and MaterialShapes, provides all 35 normalized shapes and morphs.

Material 2 migration remains supported through familiar top app bar slots and snackbar methods and properties. No legacy `@material/mwc-*` runtime is required.
