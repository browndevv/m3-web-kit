import { rolldown } from "rolldown";
const bundle = await rolldown({ input: "scripts/color-runtime-entry.js" });
try {
  await bundle.write({
    file: "src/generated/material-color.js",
    format: "esm",
    banner:
      "/* Generated from @material/material-color-utilities 0.4.0 (Google LLC, Apache-2.0). See LICENSE. */",
    minify: true,
  });
} finally {
  await bundle.close();
}
