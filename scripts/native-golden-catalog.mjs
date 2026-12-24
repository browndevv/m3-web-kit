import { createHash } from "node:crypto";
import { readFile, readdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const [goldenDir, comparisonFile] = process.argv.slice(2);
if (!goldenDir || !comparisonFile) {
  throw new Error("Usage: node scripts/native-golden-catalog.mjs GOLDEN_DIR RESULTS_JSON");
}
const inventoryPath = new URL("../test/native-golden-inventory.json", import.meta.url);
const inventory = JSON.parse(await readFile(inventoryPath, "utf8"));
const results = JSON.parse(await readFile(comparisonFile, "utf8"));
const names = (await readdir(goldenDir)).filter(name => name.endsWith(".png")).sort();
const expected = new Set([...Object.values(inventory.families).flatMap(family => family.goldens), ...inventory.otherGoldens]);
if (names.length !== inventory.goldenCount || names.some(name => !expected.has(name))) {
  throw new Error("Golden archive does not match the pinned inventory");
}
const comparisons = new Map(results.map(result => [result.name, result]));
const inspected = await Promise.all(names.map(async name => {
  const png = await readFile(join(goldenDir, name));
  if (png.readUInt32BE(0) !== 0x89504e47 || png.toString("ascii", 12, 16) !== "IHDR") {
    throw new Error(`Invalid PNG header: ${name}`);
  }
  return {
    name,
    nativeSize: [png.readUInt32BE(16), png.readUInt32BE(20)],
    sha256: createHash("sha256").update(png).digest("hex"),
    status: comparisons.get(name)?.status ?? "fixture-not-reproduced"
  };
}));
const comparedHashes = new Map(inspected.filter(r => r.status === "compared").map(r => [r.sha256, r.name]));
for (const reference of inspected) {
  if (reference.status !== "compared" && comparedHashes.has(reference.sha256)) {
    reference.identicalComparedReference = comparedHashes.get(reference.sha256);
  }
}
inventory.pixelComparisons = results.filter(result => expected.has(result.name) && result.status === "compared");
inventory.nativeInspection = inspected;
for (const family of Object.values(inventory.families)) {
  family.comparedFixtures = family.goldens.filter(name => comparisons.get(name)?.status === "compared");
}
await writeFile(inventoryPath, JSON.stringify(inventory, null, 2) + "\n");
console.log(`Indexed ${inspected.length} PNGs; ${inventory.pixelComparisons.length} direct comparisons.`);
