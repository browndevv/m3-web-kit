import "../src/index.js";
import "../src/theme.css";
const byId = (id) => document.getElementById(id);
byId("autocomplete").options = [
  "London",
  "Lisbon",
  "New York",
  "San Francisco",
  "Tokyo",
];
byId("theme").addEventListener("click", () => {
  const dark = document.documentElement.dataset.m3Theme === "dark";
  document.documentElement.dataset.m3Theme = dark ? "light" : "dark";
  byId("theme").textContent = dark ? "Dark theme" : "Light theme";
});
byId("sheet-trigger").addEventListener("click", () => byId("sheet").show());
byId("sheet-close").addEventListener("click", () => byId("sheet").close());
byId("snack-trigger").addEventListener("click", () => byId("snack").show());
byId("dialog-trigger").addEventListener("click", () => byId("dialog").show());
byId("dialog-close").addEventListener("click", () => byId("dialog").close());
byId("split").addEventListener("action", () =>
  byId("snack").show("New item created."),
);

import {
  applyTheme,
  componentCatalog,
  shapeNames,
  createTheme,
} from "../src/index.js";
let customTheme = false;
function updateTheme() {
  if (customTheme)
    applyTheme(document.documentElement, byId("seed").value, {
      dark: document.documentElement.dataset.m3Theme === "dark",
      variant: byId("scheme").value,
    });
}
byId("theme").addEventListener("click", updateTheme);
for (const id of ["seed", "scheme"])
  byId(id).addEventListener("input", () => {
    customTheme = true;
    updateTheme();
  });
byId("reset-theme").addEventListener("click", () => {
  customTheme = false;
  for (const property of Object.keys(createTheme()))
    document.documentElement.style.removeProperty(property);
});
const shapeLibrary = byId("shape-library");
for (const shape of shapeNames) {
  const cell = document.createElement("div");
  cell.className = "shape-cell";
  const element = document.createElement("m3-shape");
  element.shape = shape;
  const name = document.createElement("small");
  name.textContent = shape;
  cell.append(element, name);
  shapeLibrary.append(cell);
  for (const id of ["shape-from", "shape-to"]) {
    const option = document.createElement("option");
    option.value = shape;
    option.textContent = shape;
    byId(id).append(option);
  }
}
byId("shape-to").value = "Flower";
byId("shape-from").addEventListener(
  "change",
  () => (byId("morph").shape = byId("shape-from").value),
);
byId("shape-to").addEventListener(
  "change",
  () => (byId("morph").morphTo = byId("shape-to").value),
);
byId("morph-progress").addEventListener(
  "input",
  () => (byId("morph").progress = byId("morph-progress").value / 100),
);
for (const { family, slug, elements, url, reference } of componentCatalog) {
  const row = document.createElement("tr"),
    name = document.createElement("td"),
    tags = document.createElement("td"),
    link = document.createElement("a");
  link.href = url || `https://m3.material.io/components/${slug}`;
  link.textContent = family;
  name.append(link);
  for (const tag of elements) {
    const code = document.createElement("code");
    code.textContent = `<${tag}>`;
    tags.append(code);
  }
  const referenceCell = document.createElement("td");
  for (const tag of reference.elements) {
    const code = document.createElement("code");
    code.textContent = `<${tag}>`;
    referenceCell.append(code);
  }
  for (const cls of reference.classes) {
    const code = document.createElement("code");
    code.textContent = `.${cls}`;
    referenceCell.append(code);
  }
  row.append(name, tags, referenceCell);
  byId("coverage").append(row);
}
byId("search-view").suggestions = componentCatalog.map(
  (component) => component.family,
);
byId("side-trigger").addEventListener("click", () => byId("side").show());
byId("side-close").addEventListener("click", () => byId("side").close());
byId("standard-side-trigger").addEventListener(
  "click",
  () => (byId("standard-side").open = !byId("standard-side").open),
);
byId("rail-trigger").addEventListener("click", () => byId("modal-rail").show());
byId("modal-rail").addEventListener("click", (event) => {
  if (
    event.composedPath().some((item) => item.localName === "m3-navigation-item")
  )
    byId("modal-rail").close();
});
byId("menu-anchor").addEventListener(
  "click",
  () => (byId("expressive-menu").open = !byId("expressive-menu").open),
);

byId("fullscreen-trigger").addEventListener("click", () =>
  byId("full-dialog").show(),
);
byId("fullscreen-close").addEventListener("click", () =>
  byId("full-dialog").close(),
);

for (const trigger of document.querySelectorAll("[data-reference-open]")) {
  trigger.addEventListener("click", () =>
    byId(trigger.dataset.referenceOpen).show(),
  );
}
// Reference elements move their content into a rendered DOM contract. Delegation keeps the close
// controls working after that move, including when the native dialog is in the top layer.
document.addEventListener("click", (event) => {
  const trigger = event.target.closest?.("[data-reference-close]");
  if (!trigger) return;
  const element = byId(trigger.dataset.referenceClose);
  if (typeof element.hide === "function") element.hide();
  else element.close();
});
byId("ref-snack-trigger").addEventListener("click", () =>
  byId("ref-snackbar").showSnackbar({
    message: "Reference notification saved",
    actionLabel: "Undo",
    withDismissAction: true,
  }),
);
