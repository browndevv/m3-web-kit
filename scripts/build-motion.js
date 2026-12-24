import { writeFile } from "node:fs/promises";
import { motionSchemes, spring } from "../src/design.js";

const styles = [
  "/* Generated Material motion spring curves from AndroidX MotionScheme presets. */",
];
for (const [name, preset] of Object.entries(motionSchemes)) {
  const selector =
    name === "expressive"
      ? ':root, [data-m3-motion="expressive"]'
      : '[data-m3-motion="standard"]';
  styles.push(`${selector} {`);
  for (const [speed, kinds] of Object.entries(preset)) {
    for (const [kind, parameters] of Object.entries(kinds)) {
      const { duration, easing } = spring(...parameters);
      const reference = `--m3e-sys-motion-spring-${speed}-${kind}`;
      styles.push(
        `  --m3-${speed}-${kind}-duration: ${duration}ms;`,
        `  --m3-${speed}-${kind}-easing: ${easing};`,
        `  ${reference}-duration: var(--m3-${speed}-${kind}-duration);`,
        `  ${reference}-easing: var(--m3-${speed}-${kind}-easing);`,
        `  ${reference}-stiffness: ${parameters[0]};`,
        `  ${reference}-damping-ratio: ${parameters[1]};`,
      );
    }
  }
  styles.push(
    "  --m3-motion-fast: var(--m3-fast-spatial-duration);",
    "  --m3-motion-default: var(--m3-default-spatial-duration);",
    "  --m3-motion-slow: var(--m3-slow-spatial-duration);",
    "  --m3-motion-spatial: var(--m3-fast-spatial-easing);",
    "  --m3-motion-effects: var(--m3-fast-effects-easing);",
    "}",
  );
}
styles.push(
  "@media (prefers-reduced-motion: reduce) {",
  "  :root, [data-m3-motion] {",
);
for (const speed of ["fast", "default", "slow"])
  for (const kind of ["spatial", "effects"])
    styles.push(`    --m3-${speed}-${kind}-duration: 0ms;`);
styles.push("  }", "}");
await writeFile("src/generated/motion.css", styles.join("\n") + "\n");
