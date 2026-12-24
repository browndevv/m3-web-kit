import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

// The generated reference styles are scoped to a few compatibility elements' shadow roots.
// Component token imports are supplied by the public theme, so they must not be repeated here.
const groups = {
  actionStyles: [
    "button",
    "icon-button",
    "fab",
    "state-layer",
    "focus-ring",
    "icon",
  ],
  timePickerStyles: ["time-picker", "state-layer", "focus-ring", "icon"],
  splitStyles: ["split-button"],
  progressStyles: ["linear-progress", "circular-progress"],
  loadingStyles: ["loading-indicator"],
};
const output = [
  "/* Generated from @kyralabs/m3e-css 1.8.0, Apache-2.0. See M3E-NOTICE.txt. */",
];
for (const [name, files] of Object.entries(groups)) {
  const styles = await Promise.all(
    files.map(async (file) => {
      const path = fileURLToPath(
        import.meta.resolve(`@kyralabs/m3e-css/${file}.css`),
      );
      return (await readFile(path, "utf8")).replace(/@import[^;]+;/g, "");
    }),
  );
  // Shadow roots do not inherit the document layer order. Declare it first so
  // component rules keep winning over later base layers such as state-layer.
  const cssText = `@layer m3e.tokens, m3e.base, m3e.components;\n${styles.join("\n")}`;
  output.push(`export const ${name} = ${JSON.stringify(cssText)};`);
}
await writeFile("src/generated/reference-styles.js", output.join("\n") + "\n");
