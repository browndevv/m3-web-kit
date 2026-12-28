# Contributing to Material 3 Web Kit

Use Node.js 22.12+ or 24 and npm. Run `npm ci` from the repository root, then `npm run dev` to open the examples. The site loads the local source directly. No Figma export or Android emulator is required.

## Choose a change

Start with the [component findings](MATERIAL3-COMPONENT-FINDINGS.md). For a bug report, include a minimal example, browser and version, viewport, theme, direction, keyboard or pointer steps, and the expected result. Link the relevant Material specification and identify the element family (`m3-*`, `md-*` or `m3e-*`).

- `src/` contains public elements, styles and TypeScript declarations. Update the declarations when changing the API.
- `docs/library.js` defines interactive examples. Check these separately from the catalog thumbnails in `docs/previews.js`.
- `scripts/` contains the build generators and optional AndroidX comparison tools. Regenerate `src/generated/` with `npm run build` and include any relevant output changes.
- `test/` contains browser, accessibility and visual checks. Add a regression case when a change fixes behavior that the existing tests miss.

## Validate a change

```sh
npm run build
npx playwright install chromium firefox webkit
npm test -- --grep-invert "screenshot stays stable|screenshots stay stable"
npm pack --dry-run
```

The committed screenshot baselines are for Chromium on macOS. Run `npm test` there for the full suite. If an intentional visual change affects a baseline, inspect the image diff before running `npm run test:update-screenshots`. Include the relevant screenshots in your pull request.

Keep local research data, design files, credentials and package archives out of commits. For native comparisons, follow the [AndroidX audit](NATIVE-ANDROID-AUDIT.md). Include the fixture name and source revision with any reported discrepancy.

## Publishing releases

Update the version in `package.json` and `package-lock.json` and merge the change before publishing a GitHub release. Use a matching tag such as `v0.9.0`. Mark preview releases as prereleases to publish to npm's `beta` tag. Regular releases publish to `latest`. Run **Publish to npm** manually for a dry run. The workflow uses npm trusted publishing for `browndevv/m3-web-kit` and `publish.yml`.

