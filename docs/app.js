import "../src/index.js";
import { renderInbox, bindInbox } from "./inbox.js";
import "../src/theme.css";
import {
  applyTheme,
  componentCatalog,
  createTheme,
  shapeNames,
  componentTokenCatalog,
  attachRipple,
} from "../src/index.js";
import {
  allLibraryPages,
  categories,
  extras,
  pageBySlug,
  pages,
} from "./library.js";
import { metadata } from "./metadata.js";
import { previewMarkup } from "./previews.js";
import { componentGuidance } from "./guidance.js";

const app = document.getElementById("app");
const foundationLinks = [
  ["/foundations", "Foundations overview"],
  ["/foundations/color", "Color"],
  ["/foundations/typography", "Typography"],
  ["/foundations/shape", "Shape"],
  ["/foundations/motion", "Motion"],
  ["/foundations/icons", "Icons"],
  ["/foundations/layout", "Layout"],
];
const getStartedLinks = [
  ["/get-started", "Installation"],
  ["/inbox", "Inbox demo"],
  ["/reference", "Element reference"],
];
let openSection = null;
let navQuery = "";
let mobileNavOpen = false;
const typeRoles = [
  "display-large",
  "display-medium",
  "display-small",
  "headline-large",
  "headline-medium",
  "headline-small",
  "title-large",
  "title-medium",
  "title-small",
  "body-large",
  "body-medium",
  "body-small",
  "label-large",
  "label-medium",
  "label-small",
];

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function currentPath() {
  const path = location.pathname.replace(/\/+$/, "");
  return path || "/";
}

function isCompactNav() {
  return window.matchMedia("(max-width: 960px)").matches;
}

function navLink(href, label) {
  const current = currentPath() === href ? ' aria-current="page"' : "";
  return `<a class="nav-list-item" href="${href}"${current}>${label}</a>`;
}

function sectionFor(path) {
  if (path === "/") return "home";
  if (path === "/inbox" || path === "/get-started" || path === "/reference") return "get-started";
  if (path.startsWith("/foundations")) return "foundations";
  if (path.startsWith("/components")) return "components";
  return "home";
}

function listTitle(section) {
  if (section === "search") return "Search";
  if (section === "get-started") return "Get started";
  if (section === "foundations") return "Foundations";
  if (section === "components") return "Components";
  return "Documentation";
}

function matchesQuery(label, query) {
  return !query || label.toLowerCase().includes(query);
}

function renderSearchList(query) {
  const links = [
    ["/", "Home"],
    ...getStartedLinks,
    ...foundationLinks,
    ["/components", "Components overview"],
    ...categories.flatMap((category) =>
      category.slugs.map((slug) => [`/components/${slug}`, pages[slug].family]),
    ),
    ...extras.map((item) => [`/components/${item.slug}`, item.family]),
  ].filter(([, label]) => matchesQuery(label, query));
  if (!links.length) return `<p class="nav-empty">No matching pages</p>`;
  return links.map(([href, label]) => navLink(href, label)).join("");
}

function renderNav(filter = navQuery) {
  const query = filter.trim().toLowerCase();
  const section = query ? "search" : openSection;
  if (!section || section === "home" || section === "reference") return "";
  if (section === "search") return renderSearchList(query);
  if (section === "get-started")
    return getStartedLinks
      .filter(([, label]) => matchesQuery(label, query))
      .map(([href, label]) => navLink(href, label))
      .join("");
  if (section === "foundations")
    return foundationLinks
      .filter(([, label]) => matchesQuery(label, query))
      .map(([href, label]) => navLink(href, label))
      .join("");

  const path = currentPath();
  const overview = matchesQuery("Components overview", query)
    ? navLink("/components", "Components overview")
    : "";
  const groups = [
    ...categories.map((category) => ({
      title: category.title,
      links: category.slugs.map((slug) => [
        `/components/${slug}`,
        pages[slug].family,
      ]),
    })),
    {
      title: "Additional patterns",
      links: extras.map((item) => [`/components/${item.slug}`, item.family]),
    },
  ];
  return (
    overview +
    groups
      .map((group) => {
        const links = group.links.filter(([, label]) => matchesQuery(label, query));
        if (!links.length) return "";
        const active = links.some(([href]) => href === path);
        const open = Boolean(query || active);
        return `<details class="nav-section" ${open ? "open" : ""}>
      <summary class="m3e-state-layer m3e-focus-ring">${group.title}<m3-icon name="expand_more" size="20"></m3-icon></summary>
      <div>${links.map(([href, label]) => navLink(href, label)).join("")}</div>
    </details>`;
      })
      .join("")
  );
}

function railItem({ id, label, icon, href }) {
  const active = sectionFor(currentPath()) === id;
  const current = active ? " active" : "";
  if (href)
    return `<m3-navigation-item href="${href}"${current}><m3-icon slot="icon" name="${icon}"></m3-icon>${label}</m3-navigation-item>`;
  return `<m3-navigation-item data-rail="${id}"${current}><m3-icon slot="icon" name="${icon}"></m3-icon>${label}</m3-navigation-item>`;
}

function table(headers, rows) {
  if (!rows?.length) return "";
  return `<table>
    <thead><tr>${headers.map((header) => `<th>${header}</th>`).join("")}</tr></thead>
    <tbody>${rows
      .map(
        (row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join("")}</tr>`,
      )
      .join("")}</tbody>
  </table>`;
}

function componentCard(slug, data) {
  const preview = previewMarkup[slug];
  return `<article class="m3e-card m3e-card--interactive component-card" data-component="${slug}">
    <div class="component-thumbnail" inert aria-hidden="true">${preview || ""}</div>
    <div class="component-card-body">
      <a class="m3e-card__action" href="/components/${slug}">${data.family}</a>
      <span>${data.summary}</span>
      <m3-icon class="card-arrow" name="arrow_forward" size="20" aria-hidden="true"></m3-icon>
    </div>
  </article>`;
}

function categoryCards(category) {
  return `<section class="catalog-category" id="${category.id}">
    <h2>${category.title}</h2>
    <div class="component-grid">${category.slugs.map((slug) => componentCard(slug, pages[slug])).join("")}</div>
  </section>`;
}

function pageHeading(kicker, title, description) {
  return `<header class="page-heading">
    <p class="kicker">${kicker}</p><h1>${title}</h1>
    <p class="lede">${description}</p>
  </header>`;
}

function renderHome() {
  const starts = [
    [
      "/get-started",
      "Get started",
      "Install the package, import components, and apply a theme.",
      "apps",
    ],
    [
      "/foundations",
      "Foundations",
      "Use color, type, shape, motion, icons, and adaptive layout.",
      "foundation",
    ],
    [
      "/components",
      "Components",
      "Browse interactive examples for all 37 families.",
      "widgets",
    ],
    [
      "/reference",
      "Develop",
      "Find element names, properties, and CSS contracts.",
      "code",
    ],
  ];
  return `<article class="page wide landing">
    <section class="hero landing-hero">
      <div class="hero-copy">
        <p class="kicker">Material 3 Web Kit</p>
        <h1>Material 3 Web Kit</h1>
        <p>Independent Material 3 and Expressive web components for building accessible interfaces.</p>
        <div class="row">
          <a class="m3e-button m3e-button--filled m3e-button--size-m" href="/get-started">Get started</a>
          <a class="m3e-button m3e-button--outlined m3e-button--size-m" href="https://github.com/browndevv/m3-web-kit">GitHub</a>
        </div>
      </div>
      <div class="hero-shapes" aria-hidden="true" inert>
        <div class="hero-tile shape-tile"><m3-shape shape="Flower"></m3-shape><m3-icon name="auto_awesome" size="40"></m3-icon></div>
        <div class="hero-tile button-tile"><m3-button size="m" shape="square" toggle selected><m3-icon slot="icon" name="favorite" filled></m3-icon>Favorite</m3-button></div>
        <div class="hero-tile toggle-tile"><m3e-floating-toolbar expanded><button class="m3e-icon-button m3e-icon-button--filled" aria-label="Edit"><m3-icon name="edit"></m3-icon></button><button class="m3e-icon-button" aria-label="Share"><m3-icon name="share"></m3-icon></button></m3e-floating-toolbar><md-switch selected icons></md-switch></div>
        <div class="hero-tile photo-tile photo-coast"><m3-fab variant="tertiary-container"><m3-icon name="add"></m3-icon></m3-fab></div>
      </div>
    </section>
    <div class="section-title"><h2>Start here</h2><a class="m3e-button m3e-button--text" href="/inbox">Try the inbox demo <m3-icon name="arrow_forward"></m3-icon></a></div>
    <div class="start-grid">${starts.map(([href, title, description, icon]) => `<article class="m3e-card m3e-card--interactive start-card"><m3-icon name="${icon}" size="28"></m3-icon><a class="m3e-card__action" href="${href}">${title}</a><p>${description}</p></article>`).join("")}</div>
    <div class="section-title"><h2>Explore components</h2><a class="m3e-button m3e-button--text" href="/components">View all <m3-icon name="arrow_forward"></m3-icon></a></div>
    <div class="component-grid">${["buttons", "carousel", "text-fields", "navigation-rail", "sliders", "toolbars"].map((slug) => componentCard(slug, pages[slug])).join("")}</div>
  </article>`;
}

function renderFoundations() {
  const cards = [
    ["/foundations/color", "Color", "Dynamic schemes, roles, and light or dark themes.", "palette"],
    ["/foundations/typography", "Typography", "Expressive type roles for display through label.", "text_fields"],
    ["/foundations/shape", "Shape", "The 35-shape library and morphing containers.", "category"],
    ["/foundations/motion", "Motion", "Spring presets for spatial and effects transitions.", "animation"],
    ["/foundations/icons", "Icons", "Material Symbols Rounded with fill, weight, and size.", "star"],
    ["/foundations/layout", "Layout", "Breakpoints, navigation, and supporting panes.", "dashboard"],
  ];
  return `<article class="page wide">
    ${pageHeading("Foundations", "Foundations", "Foundations set the color, type, shape, motion, icon, and layout system shared by every component.")}
    <div class="start-grid">${cards.map(([href, title, description, icon]) => `<article class="m3e-card m3e-card--interactive start-card"><m3-icon name="${icon}" size="28"></m3-icon><a class="m3e-card__action" href="${href}">${title}</a><p>${description}</p></article>`).join("")}</div>
  </article>`;
}

function renderGetStarted() {
  return `<article class="page">
    <p class="kicker">Get started</p>
    <h1>Installation</h1>
    <p class="lede">The package ships native ES modules and TypeScript declarations. Use an npm-aware bundler such as Vite. This library is independent of Google and is not an official Material implementation. It is not affiliated with or endorsed by Google.</p>
    <h2>Try it in your browser</h2>
    <div class="row">
      <m3-button toggle>Favorite</m3-button>
      <m3-button id="demo-save">Save</m3-button>
      <m3-snackbar id="demo-notice" dismissible></m3-snackbar>
    </div>
    <p>Toggle Favorite or select Save to show a snackbar. <a href="/components">Explore all components</a></p>
    <h2>Install</h2>
    <pre><code>git clone https://github.com/browndevv/m3-web-kit.git
cd m3-web-kit
npm ci
npm pack
# From your application directory
npm install ../m3-web-kit/m3-web-kit-0.8.0.tgz</code></pre>
    <h2>Import</h2>
    <pre><code>import "m3-web-kit";
import "m3-web-kit/theme.css";</code></pre>
    <pre><code>&lt;m3-button size="m" shape="square" toggle&gt;Favorite&lt;/m3-button&gt;
&lt;m3-snackbar id="notice" action="Undo" dismissible&gt;&lt;/m3-snackbar&gt;</code></pre>
    <h2>Smaller bundles</h2>
    <p>Import only the groups you need.</p>
    <pre><code>import "m3-web-kit/actions";
import "m3-web-kit/feedback";
import "m3-web-kit/input";
import "m3-web-kit/theme.css";</code></pre>
    <h2>Theme</h2>
    <p>Set <code>data-m3-theme="light"</code> or <code>"dark"</code> on a themed subtree. Dynamic color is available from <code>m3-web-kit/design</code>.</p>
    <pre><code>import { applyTheme } from "m3-web-kit/design";

applyTheme(document.documentElement, "#006b5f", {
  dark: false,
  variant: "expressive",
});</code></pre>
    <h2>Local docs</h2>
    <pre><code>npm install
npm run dev</code></pre>
  </article>`;
}

function renderComponentsIndex() {
  return `<article class="page wide catalog-page">
    ${pageHeading("Library", "Components", "Explore components by purpose. Each family includes live variants, implementation guidance, and the public API.")}
    <nav class="category-shortcuts" aria-label="Component categories">${categories.map((category) => `<a class="m3e-button m3e-button--tonal m3e-button--size-xs" href="#${category.id}">${category.title}</a>`).join("")}</nav>
    ${categories.map(categoryCards).join("")}
    <section class="catalog-category" id="patterns"><h2>Additional patterns</h2><div class="component-grid">${extras.map((item) => componentCard(item.slug, item)).join("")}</div></section>
  </article>`;
}

function reportIssueLink(slug, family) {
  const url = new URL("https://github.com/browndevv/m3-web-kit/issues/new");
  url.searchParams.set("title", `[${family}] `);
  url.searchParams.set("body", [
    `Component: ${family}`,
    `Page: ${metadata.get(`/components/${slug}`).canonical}`,
    "",
    "### Steps to reproduce",
    "Which example and interaction did you try?",
    "",
    "### Expected behavior",
    "",
    "### Actual behavior",
    "",
    "### Environment",
    "Browser and version, device, viewport, theme",
    "",
    "### Screenshot or recording (optional)",
  ].join("\n"));
  return `<a class="m3e-button m3e-button--outlined m3e-button--size-xs" href="${escapeHtml(url.href)}" target="_blank" rel="noopener noreferrer"><m3-icon name="bug_report" size="16"></m3-icon>Report an issue</a>`;
}

function renderComponent(slug) {
  const page = pageBySlug(slug);
  if (!page) return renderNotFound();
  const examples = (page.examples || [])
    .map(
      (
        example,
        index,
      ) => `<section class="example m3e-card" id="variant-${index}">
      <div class="example-head"><h3>${example.title}</h3><div class="example-actions">
        <m3-icon-button variant="standard" size="s" label="Toggle code for ${escapeHtml(example.title)}" data-code-toggle="code-${index}" aria-expanded="false"><m3-icon name="code"></m3-icon></m3-icon-button>
        <m3-icon-button variant="standard" size="s" label="Copy code for ${escapeHtml(example.title)}" data-copy="code-${index}"><m3-icon name="content_copy"></m3-icon></m3-icon-button>
      </div></div>
      <div class="example-stage">${example.html}</div>
      <pre id="code-${index}" hidden><code>${escapeHtml(example.html)}</code></pre>
    </section>`,
    )
    .join("");
  const tokenGroups = componentTokenCatalog[slug] || {};
  const tokenList = Object.entries(tokenGroups).filter(
    ([, value]) => value && Object.keys(value).length,
  );
  return `<article class="page component-page" data-slug="${slug}">
    <header class="component-heading" id="overview">
      <div><p class="kicker"><a href="/components">Components</a><m3-icon name="chevron_right" size="16"></m3-icon>${page.category || "Components"}</p>
      <h1>${page.family}</h1><p class="lede">${page.summary}</p>
      <div class="meta">${reportIssueLink(slug, page.family)}${page.spec ? `<a class="m3e-button m3e-button--tonal m3e-button--size-xs" href="${page.spec}" target="_blank" rel="noreferrer"><m3-icon name="open_in_new" size="16"></m3-icon>Material specification</a>` : ""}</div>
      </div>
      <div class="detail-thumbnail component-thumbnail" inert aria-hidden="true">${previewMarkup[slug] || ""}</div>
    </header>
    <nav class="page-sections" aria-label="On this page">
      <a class="m3e-button m3e-button--text" href="#overview"><m3-icon name="info" size="20"></m3-icon>Overview</a>
      <a class="m3e-button m3e-button--text" href="#variants"><m3-icon name="widgets" size="20"></m3-icon>Variants</a>
      ${tokenList.length ? '<a class="m3e-button m3e-button--text" href="#specifications"><m3-icon name="tune" size="20"></m3-icon>Specs</a>' : ""}
      <a class="m3e-button m3e-button--text" href="#usage"><m3-icon name="code" size="20"></m3-icon>Usage</a>
      <a class="m3e-button m3e-button--text" href="#api"><m3-icon name="list" size="20"></m3-icon>API</a>
      <a class="m3e-button m3e-button--text" href="#guidance"><m3-icon name="design_services" size="20"></m3-icon>Guidelines</a>
      <a class="m3e-button m3e-button--text" href="#accessibility"><m3-icon name="accessibility_new" size="20"></m3-icon>Accessibility</a>
    </nav>
    <section id="variants" class="variant-section"><div class="section-title"><h2>Variants and configurations</h2><span class="count">${page.examples?.length || 0} examples</span></div>
    <div class="variant-grid">${examples}</div></section>
    ${
      tokenList.length
        ? `<section id="specifications"><h2>Specifications and design tokens</h2>
      <div class="spec-preview"><div class="component-thumbnail" inert aria-hidden="true">${previewMarkup[slug] || ""}</div><div><h3>${page.family} preview</h3><p>Compare the measurements and states in the live variants.</p><a class="m3e-button m3e-button--tonal" href="#variants">View interactive variants <m3-icon name="arrow_upward"></m3-icon></a></div></div>
      <div class="token-groups">${tokenList
        .map(
          ([name, values]) =>
            `<details class="token-detail m3e-card"><summary class="m3e-focus-ring">${name.replace(/([a-z])([A-Z])/g, "$1 $2")}<m3-icon name="expand_more"></m3-icon></summary>${table(
              ["Token", "Value"],
              Object.entries(values).map(([key, value]) => [
                `<code>${key}</code>`,
                `<code>${escapeHtml(typeof value === "object" ? JSON.stringify(value) : value)}</code>`,
              ]),
            )}</details>`,
        )
        .join("")}</div>
    </section>`
        : ""
    }
    <h2 id="usage">Usage</h2>
    <pre><code>${escapeHtml(page.usage || "")}</code></pre>
    <h2 id="api">API</h2>
    <div class="meta">${(page.elements || []).map((tag) => `<code class="tag">&lt;${tag}&gt;</code>`).join("")}</div>
    ${table(
      ["Name", "Type", "Description"],
      (page.api || []).map(([name, type, description]) => [
        `<code>${name}</code>`,
        type,
        description,
      ]),
    )}
    ${
      page.slots
        ? `<h2>Slots</h2>${table(
            ["Slot", "Description"],
            page.slots.map(([name, description]) => [
              `<code>${name}</code>`,
              description,
            ]),
          )}`
        : ""
    }
    ${
      page.events
        ? `<h2>Events</h2>${table(
            ["Event", "Description"],
            page.events.map(([name, description]) => [
              `<code>${name}</code>`,
              description,
            ]),
          )}`
        : ""
    }
    ${
      page.methods
        ? `<h2>Methods</h2>${table(
            ["Method", "Description"],
            page.methods.map(([name, description]) => [
              `<code>${name}</code>`,
              description,
            ]),
          )}`
        : ""
    }
    <section id="guidance"><h2>Guidelines</h2>
      <p>${componentGuidance[slug]?.[0] || page.summary}</p>
      ${page.spec?.includes("m3.material.io/components/") ? `<a class="m3e-button m3e-button--outlined" href="${page.spec}/guidelines" target="_blank" rel="noreferrer">Material guidelines <m3-icon name="open_in_new" size="18"></m3-icon></a>` : ""}
    </section>
    <section id="accessibility"><h2>Accessibility</h2>
      <p>${componentGuidance[slug]?.[1] || "Give controls clear names and check their keyboard and focus behavior."}</p>
      ${page.spec?.includes("m3.material.io/components/") ? `<a class="m3e-button m3e-button--outlined" href="${page.spec}/accessibility" target="_blank" rel="noreferrer">Material accessibility guidance <m3-icon name="open_in_new" size="18"></m3-icon></a>` : ""}
    </section>
  </article>`;
}

function renderColor() {
  return `<article class="page">
    <p class="kicker">Foundations</p>
    <h1>Color</h1>
    <p class="lede">Components share Material color roles. Generate a dynamic scheme from a source color, variant, contrast, and light or dark mode.</p>
    <section class="panel theme-controls">
      <div class="row">
        <label>Source color <input type="color" id="seed" value="#6750a4" /></label>
        <md-filled-select label="Color scheme" id="scheme">
          ${[
            ["expressive", "Expressive"],
            ["tonal-spot", "Tonal spot"],
            ["vibrant", "Vibrant"],
            ["monochrome", "Monochrome"],
            ["fidelity", "Fidelity"],
            ["content", "Content"],
            ["neutral", "Neutral"],
            ["rainbow", "Rainbow"],
            ["fruit-salad", "Fruit salad"],
          ]
            .map(
              ([value, label]) =>
                `<md-select-option value="${value}" ${value === "expressive" ? "selected" : ""}><div slot="headline">${label}</div></md-select-option>`,
            )
            .join("")}
        </md-filled-select>
        <md-outlined-button id="reset-theme">Reset</md-outlined-button>
      </div>
      <div class="swatches">
        <div class="swatch primary">Primary</div>
        <div class="swatch secondary">Secondary</div>
        <div class="swatch tertiary">Tertiary</div>
        <div class="swatch surface">Surface</div>
        <div class="swatch error">Error</div>
      </div>
    </section>
    <h2>Usage</h2>
    <pre><code>import { applyTheme } from "m3-web-kit/design";
applyTheme(document.documentElement, "#006b5f", { variant: "expressive" });</code></pre>
  </article>`;
}

function renderTypography() {
  return `<article class="page">
    <p class="kicker">Foundations</p>
    <h1>Typography</h1>
    <p class="lede">The theme includes fifteen baseline type roles and fifteen emphasized counterparts.</p>
    ${typeRoles
      .map(
        (role) => `<div class="type-row">
        <small>${role}</small>
        <div style="font-family:var(--md-sys-typescale-${role}-font);font-size:var(--md-sys-typescale-${role}-size);line-height:var(--md-sys-typescale-${role}-line-height);font-weight:var(--md-sys-typescale-${role}-weight);letter-spacing:var(--md-sys-typescale-${role}-tracking)">Make it yours.</div>
        <div style="font-family:var(--md-sys-typescale-${role}-emphasized-font);font-size:var(--md-sys-typescale-${role}-emphasized-size);line-height:var(--md-sys-typescale-${role}-emphasized-line-height);font-weight:var(--md-sys-typescale-${role}-emphasized-weight);letter-spacing:var(--md-sys-typescale-${role}-emphasized-tracking)">Make it yours, emphasized.</div>
      </div>`,
      )
      .join("")}
  </article>`;
}

function renderShape() {
  return `<article class="page wide">
    <p class="kicker">Foundations</p>
    <h1>Shape</h1>
    <p class="lede">The shape library includes 35 Material shapes and morphs between any pair.</p>
    <section class="panel">
      <div class="row">
        <m3-shape id="morph" shape="Circle" morph-to="Flower" progress="0" style="--m3-shape-size:120px;color:var(--md-sys-color-primary)"></m3-shape>
        <div style="flex:1;min-width:220px">
          <div class="row"><md-filled-select id="shape-from" label="From"></md-filled-select><md-filled-select id="shape-to" label="To"></md-filled-select></div>
          <m3-slider id="morph-progress" min="0" max="100" value="0" aria-label="Morph progress"></m3-slider>
        </div>
      </div>
    </section>
    <div class="shape-library" id="shape-library" aria-label="All 35 Material shapes"></div>
  </article>`;
}

function renderMotion() {
  return `<article class="page">
    <p class="kicker">Foundations</p>
    <h1>Motion</h1>
    <p class="lede">Expressive motion uses springs. Standard easing is available with <code>data-m3-motion="standard"</code>.</p>
    <section class="panel motion-demo" id="motion-demo" data-m3-motion="expressive">
      <div class="row"><m3-button-group id="motion-scheme" selection="single" required label="Motion scheme"><m3-button toggle selected value="expressive">Expressive</m3-button><m3-button toggle value="standard">Standard</m3-button></m3-button-group><m3-button id="motion-play" variant="tonal"><m3-icon slot="icon" name="play_arrow"></m3-icon>Move</m3-button></div>
      <div class="motion-track"><div class="motion-object"><m3-shape shape="Flower"></m3-shape></div></div>
    </section>
    <pre><code>import { spring, motionSchemes } from "m3-web-kit/design";
const motion = spring(380, 0.8);</code></pre>
    <a href="/inbox">Compare short and long movements in the inbox Controls tab</a>
    <p class="note">Use the generated CSS variables for duration and easing in component styles. Honor <code>prefers-reduced-motion</code> for non-essential animation.</p>
  </article>`;
}

function renderIcons() {
  return renderComponent("icons");
}

function renderLayout() {
  return `<article class="page">
    <p class="kicker">Foundations</p>
    <h1>Layout</h1>
    <a href="/inbox">Try the adaptive inbox demo</a>
    <p class="lede"><code>m3-adaptive-layout</code> switches from a bottom navigation bar to a rail at 600px and reveals a supporting pane at 840px.</p>
    <div class="layout-preview-grid">
      ${[
        ["Compact", "<600 px"],
        ["Medium", "600–839 px"],
        ["Expanded", "840+ px"],
      ]
        .map(
          ([name, size], index) =>
            `<m3-filled-card class="layout-preview-card"><div class="layout-preview layout-preview-${index}" aria-hidden="true" inert><m3-top-app-bar><span slot="title">Explore</span></m3-top-app-bar><div class="layout-preview-body">${index ? '<m3e-wide-navigation-rail selected="home" label="Navigation"><m3e-navigation-item value="home" icon="home">Home</m3e-navigation-item><m3e-navigation-item value="saved" icon="favorite">Saved</m3e-navigation-item></m3e-wide-navigation-rail>' : ""}<div class="layout-preview-content"><div class="sample-photo photo-city"></div><div class="sample-photo photo-coast"></div></div>${index === 2 ? '<div class="layout-preview-support"></div>' : ""}</div>${index === 0 ? '<m3e-short-navigation-bar selected="home" label="Navigation"><m3e-navigation-item value="home" icon="home">Home</m3e-navigation-item><m3e-navigation-item value="saved" icon="favorite">Saved</m3e-navigation-item></m3e-short-navigation-bar>' : ""}</div><h2>${name}</h2><small>${escapeHtml(size)}</small></m3-filled-card>`,
        )
        .join("")}
    </div>
    <pre><code>&lt;m3-adaptive-layout&gt;
  &lt;m3-top-app-bar slot="header"&gt;...&lt;/m3-top-app-bar&gt;
  &lt;m3-navigation-rail slot="rail"&gt;...&lt;/m3-navigation-rail&gt;
  &lt;m3-navigation-bar slot="navigation-bar"&gt;...&lt;/m3-navigation-bar&gt;
  &lt;main&gt;Content&lt;/main&gt;
&lt;/m3-adaptive-layout&gt;</code></pre>
  </article>`;
}

function renderReference() {
  return `<article class="page wide">
    <p class="kicker">Reference</p>
    <h1>Element mapping</h1>
    <p class="lede">Each catalog family lists the compatibility elements and the source-derived reference implementation.</p>
    <m3-data-table>
      <table>
        <thead>
          <tr>
            <th>Material component</th>
            <th>Library elements</th>
            <th>Reference implementation</th>
          </tr>
        </thead>
        <tbody id="coverage"></tbody>
      </table>
    </m3-data-table>
  </article>`;
}

function renderNotFound() {
  return `<article class="page">
    <h1>Page not found</h1>
    <p class="lede">That documentation path does not exist.</p>
    <p><a href="/">Return to the overview</a></p>
  </article>`;
}

function renderPage(path) {
  if (path === "/") return renderHome();
  if (path === "/inbox") return renderInbox();
  if (path === "/get-started") return renderGetStarted();
  if (path === "/components") return renderComponentsIndex();
  if (path === "/reference") return renderReference();
  if (path === "/foundations") return renderFoundations();
  if (path === "/foundations/color") return renderColor();
  if (path === "/foundations/typography") return renderTypography();
  if (path === "/foundations/shape") return renderShape();
  if (path === "/foundations/motion") return renderMotion();
  if (path === "/foundations/icons") return renderIcons();
  if (path === "/foundations/layout") return renderLayout();
  if (path.startsWith("/components/"))
    return renderComponent(path.slice("/components/".length));
  return renderNotFound();
}

function updateMetadata(path) {
  const page = metadata.get(path);
  document.title = page?.title ?? "Not found · Material 3 Web Kit";
  document.querySelector('meta[name="description"]').content = page?.description ?? "Page not found.";
  document.querySelector('link[rel="canonical"]').href = page?.canonical ?? "";
}

function renderShell(path) {
  const dark = document.documentElement.dataset.m3Theme === "dark";
  const compact = isCompactNav();
  const listVisible = Boolean(openSection && openSection !== "home");
  const drawerOpen = compact ? mobileNavOpen : listVisible;
  app.innerHTML = `
    <a class="skip" href="#content">Skip to content</a>
    <div class="site-frame ${!compact && listVisible ? "list-open" : ""} ${mobileNavOpen ? "mobile-nav-open" : ""}">
      <m3-top-app-bar class="site-app-bar" sticky>
        <m3-icon-button class="nav-toggle" slot="navigationIcon" variant="standard" label="Open documentation" id="nav-toggle" aria-expanded="${mobileNavOpen}"><m3-icon name="menu"></m3-icon></m3-icon-button>
        <a class="brand" slot="title" href="/" aria-label="Material 3 Web Kit home"><span class="logo"><m3-icon name="category" size="24"></m3-icon></span><span>Material 3 Web Kit</span></a>
        <m3-icon-button slot="actionItems" id="mobile-search" label="Search documentation"><m3-icon name="search"></m3-icon></m3-icon-button>
        <m3-icon-button slot="actionItems" id="theme" label="${dark ? "Light theme" : "Dark theme"}"><m3-icon name="${dark ? "light_mode" : "dark_mode"}"></m3-icon></m3-icon-button>
      </m3-top-app-bar>
      <div class="rail-column">
        <button type="button" class="rail-search" id="rail-search" aria-label="Search documentation" title="Search documentation"><m3-icon name="search" size="24"></m3-icon></button>
        <m3-navigation-rail class="site-rail" label="Main">
          ${railItem({ id: "home", label: "Home", icon: "home", href: "/" })}
          ${railItem({ id: "get-started", label: "Get started", icon: "apps" })}
          ${railItem({ id: "foundations", label: "Foundations", icon: "foundation" })}
          ${railItem({ id: "components", label: "Components", icon: "widgets" })}
          ${railItem({ id: "reference", label: "Reference", icon: "code", href: "/reference" })}
        </m3-navigation-rail>
        <button type="button" class="rail-theme" id="rail-theme" role="switch" aria-checked="${dark}" aria-label="Dark theme" title="${dark ? "Switch to light mode" : "Switch to dark mode"}"><span class="rail-theme-track" aria-hidden="true"><m3-icon name="dark_mode" size="24"></m3-icon><m3-icon name="light_mode" size="24"></m3-icon></span></button>
      </div>
      <aside class="nav ${drawerOpen ? "open" : ""}" id="nav" aria-label="Documentation">
        <div class="nav-mobile-sections">
          <a href="/">Home</a>
          <button type="button" data-rail="get-started">Get started</button>
          <button type="button" data-rail="foundations">Foundations</button>
          <button type="button" data-rail="components">Components</button>
          <a href="/reference">Reference</a>
        </div>
        <div class="nav-head">
          <h2>${listTitle(navQuery ? "search" : openSection)}</h2>
          <m3-icon-button id="list-close" label="Close navigation list"><m3-icon name="close"></m3-icon></m3-icon-button>
        </div>
        <m3-filled-text-field class="nav-search" id="nav-search" type="search" label="Find a component"><m3-icon slot="leading-icon" name="search"></m3-icon></m3-filled-text-field>
        <nav id="nav-links" aria-label="Documentation pages">${renderNav()}</nav>
      </aside>
      <div class="site-main">
        <main id="content">${renderPage(path)}</main>
        <footer class="site shell-footer">Independent Material 3 web components. Not affiliated with or endorsed by Google.</footer>
      </div>
    </div>
    <m3e-snackbar-host id="docs-snack"></m3e-snackbar-host>
  `;
  const rail = document.querySelector("m3-navigation-rail.site-rail");
  rail?.updateComplete?.then(() => {
    const collapse = rail.shadowRoot?.querySelector(".collapse");
    if (collapse) collapse.hidden = true;
  });
  for (const region of document.querySelectorAll("pre, .demo-scroll-box")) {
    region.tabIndex = 0;
    if (!region.getAttribute("aria-label") && region.classList.contains("demo-scroll-box"))
      region.setAttribute("aria-label", "Scrollable example");
  }
}

function fillCoverage() {
  const body = document.getElementById("coverage");
  if (!body) return;
  body.replaceChildren();
  for (const { family, slug, elements, url, reference } of componentCatalog) {
    const row = document.createElement("tr");
    const name = document.createElement("td");
    const tags = document.createElement("td");
    const referenceCell = document.createElement("td");
    const link = document.createElement("a");
    link.href = `/components/${slug}`;
    link.textContent = family;
    name.append(link);
    if (url) link.title = url;
    for (const tag of elements) {
      const code = document.createElement("code");
      code.textContent = `<${tag}>`;
      tags.append(code, " ");
    }
    for (const tag of reference.elements) {
      const code = document.createElement("code");
      code.textContent = `<${tag}>`;
      referenceCell.append(code, " ");
    }
    for (const cls of reference.classes) {
      const code = document.createElement("code");
      code.textContent = `.${cls}`;
      referenceCell.append(code, " ");
    }
    row.append(name, tags, referenceCell);
    body.append(row);
  }
}

function fillShapes() {
  const library = document.getElementById("shape-library");
  if (!library) return;
  library.replaceChildren();
  for (const shape of shapeNames) {
    const cell = document.createElement("div");
    cell.className = "shape-cell";
    const element = document.createElement("m3-shape");
    element.shape = shape;
    const name = document.createElement("small");
    name.textContent = shape;
    cell.append(element, name);
    library.append(cell);
    for (const id of ["shape-from", "shape-to"]) {
      const option = document.createElement("md-select-option");
      option.value = shape;
      option.selected = shape === (id === "shape-from" ? "Circle" : "Flower");
      const headline = document.createElement("div");
      headline.slot = "headline";
      headline.textContent = shape;
      option.append(headline);
      document.getElementById(id)?.append(option);
    }
  }
  const to = document.getElementById("shape-to");
  if (to) to.value = "Flower";
}

const docTheme = { seed: null, variant: "expressive" };

function bindTheme() {
  const themeButtons = [
    document.getElementById("theme"),
    document.getElementById("rail-theme"),
  ].filter(Boolean);
  const seed = document.getElementById("seed");
  const scheme = document.getElementById("scheme");
  if (seed && docTheme.seed) seed.value = docTheme.seed;
  if (scheme) scheme.value = docTheme.variant;
  const updateTheme = () => {
    if (!docTheme.seed) return;
    applyTheme(document.documentElement, docTheme.seed, {
      dark: document.documentElement.dataset.m3Theme === "dark",
      variant: docTheme.variant,
    });
  };
  for (const themeButton of themeButtons) {
    themeButton.addEventListener("click", () => {
      const dark = document.documentElement.dataset.m3Theme === "dark";
      document.documentElement.dataset.m3Theme = dark ? "light" : "dark";
      const label = dark ? "Dark theme" : "Light theme";
      for (const button of themeButtons) {
        if (button.getAttribute("role") === "switch") {
          button.setAttribute("aria-checked", String(!dark));
          button.title = dark ? "Switch to dark mode" : "Switch to light mode";
          continue;
        }
        button.label = label;
        const icon = button.querySelector("m3-icon");
        if (icon) icon.name = dark ? "dark_mode" : "light_mode";
      }
      updateTheme();
    });
  }
  for (const control of [seed, scheme]) {
    const update = () => {
      docTheme.seed = seed?.value || docTheme.seed || "#6750a4";
      docTheme.variant = scheme?.value || docTheme.variant;
      updateTheme();
    };
    control?.addEventListener("input", update);
    control?.addEventListener("change", update);
  }
  document.getElementById("reset-theme")?.addEventListener("click", () => {
    docTheme.seed = null;
    docTheme.variant = "expressive";
    if (seed) seed.value = "#6750a4";
    if (scheme) scheme.value = docTheme.variant;
    for (const property of Object.keys(createTheme()))
      document.documentElement.style.removeProperty(property);
  });
}

function bindExamples() {
  const byId = (id) => document.getElementById(id);
  for (const button of document.querySelectorAll("[data-demo-target]")) {
    button.addEventListener("click", () => {
      const component = byId(button.dataset.demoTarget);
      const action = button.dataset.demoAction;
      if (action === "expanded") component.expanded = !component.expanded;
      else if (typeof component?.[action] === "function") component[action]();
    });
  }
  byId("sheet-trigger")?.addEventListener("click", () => byId("sheet")?.show());
  byId("sheet-close")?.addEventListener("click", () => byId("sheet")?.close());
  byId("snack-trigger")?.addEventListener("click", () =>
    byId("snack")?.show("Changes saved"),
  );
  byId("dialog-trigger")?.addEventListener("click", () =>
    byId("dialog")?.show(),
  );
  byId("dialog-close")?.addEventListener("click", () =>
    byId("dialog")?.close(),
  );
  byId("fullscreen-trigger")?.addEventListener("click", () =>
    byId("full-dialog")?.show(),
  );
  byId("fullscreen-close")?.addEventListener("click", () =>
    byId("full-dialog")?.close(),
  );
  byId("list-dialog-trigger")?.addEventListener("click", () =>
    byId("list-dialog")?.show(),
  );
  byId("list-dialog-close")?.addEventListener("click", () =>
    byId("list-dialog")?.close(),
  );
  byId("side-trigger")?.addEventListener("click", () => byId("side")?.show());
  byId("side-close")?.addEventListener("click", () => byId("side")?.close());
  byId("standard-side-trigger")?.addEventListener("click", () => {
    const sheet = byId("standard-side");
    if (sheet) sheet.open = !sheet.open;
  });
  byId("rail-trigger")?.addEventListener("click", () =>
    byId("modal-rail")?.show(),
  );
  byId("modal-rail")?.addEventListener("click", (event) => {
    if (
      event
        .composedPath()
        .some((item) => item.localName === "m3-navigation-item")
    )
      byId("modal-rail")?.close();
  });
  byId("menu-anchor")?.addEventListener("click", () => {
    const menu = byId("expressive-menu");
    if (menu) menu.open = !menu.open;
  });
  byId("group-menu-anchor")?.addEventListener("click", () => {
    const menu = byId("group-menu");
    if (menu) menu.open = !menu.open;
  });
  for (const anchor of document.querySelectorAll("[data-menu-target]"))
    anchor.addEventListener("click", () => {
      const menu = byId(anchor.dataset.menuTarget);
      if (menu) menu.open = !menu.open;
    });
  byId("split")?.addEventListener("action", () =>
    byId("snack")?.show("New item created."),
  );
  const searchView = byId("search-view");
  if (searchView)
    searchView.suggestions = componentCatalog.map(
      (component) => component.family,
    );
  const autocomplete = byId("autocomplete");
  if (autocomplete)
    autocomplete.options = [
      "London",
      "Lisbon",
      "New York",
      "San Francisco",
      "Tokyo",
    ];
  byId("shape-from")?.addEventListener("change", (event) => {
    const morph = byId("morph");
    if (morph) morph.shape = event.target.value;
  });
  byId("shape-to")?.addEventListener("change", (event) => {
    const morph = byId("morph");
    if (morph) morph.morphTo = event.target.value;
  });
  byId("motion-scheme")?.addEventListener("change", (event) => {
    const demo = byId("motion-demo");
    if (demo) demo.dataset.m3Motion = event.detail.values[0] || "expressive";
  });
  byId("motion-play")?.addEventListener("click", () =>
    byId("motion-demo")?.classList.toggle("moved"),
  );
  byId("morph-progress")?.addEventListener("input", (event) => {
    const morph = byId("morph");
    if (morph) morph.progress = event.target.value / 100;
  });
}

function setListOpen(section, { mobile = mobileNavOpen } = {}) {
  openSection = section;
  mobileNavOpen = mobile;
  route();
}

function bindNav() {
  const nav = document.getElementById("nav");
  const toggle = document.getElementById("nav-toggle");
  const search = document.getElementById("nav-search");
  const closeList = (restoreFocus = false) => {
    openSection = null;
    navQuery = "";
    mobileNavOpen = false;
    nav?.classList.remove("open");
    document.querySelector(".site-frame")?.classList.remove("list-open", "mobile-nav-open");
    toggle?.setAttribute("aria-expanded", "false");
    if (restoreFocus) toggle?.focus();
    const links = document.getElementById("nav-links");
    if (links) links.innerHTML = "";
  };
  const openSearch = () => {
    openSection = "search";
    navQuery = "";
    mobileNavOpen = isCompactNav();
    route();
    document.getElementById("nav-search")?.focus();
  };
  toggle?.addEventListener("click", () => {
    mobileNavOpen = !mobileNavOpen;
    if (mobileNavOpen && !openSection) openSection = sectionFor(currentPath()) === "home" ? "components" : sectionFor(currentPath());
    route();
    if (mobileNavOpen) document.getElementById("nav-search")?.focus();
  });
  document.getElementById("list-close")?.addEventListener("click", () => closeList(true));
  document.getElementById("rail-search")?.addEventListener("click", openSearch);
  document.getElementById("mobile-search")?.addEventListener("click", openSearch);
  for (const control of document.querySelectorAll("[data-rail]")) {
    control.addEventListener("click", () => {
      const section = control.dataset.rail;
      const path = currentPath();
      const alreadyHere =
        (section === "get-started" && (path === "/get-started" || path === "/reference")) ||
        (section === "foundations" && path.startsWith("/foundations")) ||
        (section === "components" && path.startsWith("/components"));
      if (openSection === section && !navQuery) {
        closeList();
        return;
      }
      openSection = section;
      navQuery = "";
      mobileNavOpen = isCompactNav() || mobileNavOpen;
      if (!alreadyHere) {
        const href =
          section === "get-started"
            ? "/get-started"
            : section === "foundations"
              ? "/foundations"
              : "/components";
        history.pushState({}, "", href);
      }
      route();
    });
  }
  nav?.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && (nav.classList.contains("open") || mobileNavOpen)) {
      event.preventDefault();
      closeList(true);
    }
  });
  document.getElementById("content")?.addEventListener("pointerdown", () => {
    if (mobileNavOpen) closeList();
  });
  search?.addEventListener("input", (event) => {
    navQuery = event.target.value;
    if (navQuery) openSection = "search";
    const heading = document.querySelector(".nav-head h2");
    if (heading) heading.textContent = listTitle(navQuery ? "search" : openSection);
    document.getElementById("nav-links").innerHTML = renderNav(navQuery);
  });
  if (navQuery && search) search.value = navQuery;
}

function route() {
  route.abort?.abort();
  const path = currentPath();
  updateMetadata(path);
  renderShell(path);
  bindTheme();
  bindNav();
  fillCoverage();
  fillShapes();
  bindExamples();
  bindInbox();
  document.getElementById("demo-save")?.addEventListener("click", () => {
    document.getElementById("demo-notice").show("Changes saved");
  });
  if (isCompactNav() ? !mobileNavOpen : !(openSection && openSection !== "home"))
    document.getElementById("nav")?.classList.remove("open");
  const anchor = location.hash
    ? document.getElementById(decodeURIComponent(location.hash.slice(1)))
    : null;
  if (anchor)
    requestAnimationFrame(() =>
      anchor.scrollIntoView({ block: "start", behavior: "instant" }),
    );
  else window.scrollTo({ top: 0, behavior: "instant" });
  const signal = (route.abort = new AbortController()).signal;
  for (const control of app.querySelectorAll(
    ".m3e-button, .m3e-navigation-drawer-item, .m3e-card--interactive",
  ))
    if (!control.closest("[inert]")) attachRipple(control, signal);
  for (const toggle of app.querySelectorAll("[data-code-toggle]")) {
    toggle.addEventListener(
      "click",
      () => {
        const code = document.getElementById(toggle.dataset.codeToggle);
        code.hidden = !code.hidden;
        toggle.setAttribute("aria-expanded", String(!code.hidden));
      },
      { signal },
    );
  }
  for (const button of app.querySelectorAll("[data-copy]")) {
    button.addEventListener(
      "click",
      async () => {
        const source = document.getElementById(
          button.dataset.copy,
        )?.textContent;
        if (!source) return;
        try {
          await navigator.clipboard.writeText(source);
          document.getElementById("docs-snack")?.showSnackbar("Code copied");
        } catch {
          document.getElementById(button.dataset.copy).hidden = false;
        }
      },
      { signal },
    );
  }
}

document.addEventListener("click", (event) => {
  const link = event
    .composedPath()
    .find(
      (node) =>
        node instanceof HTMLAnchorElement &&
        node.getAttribute("href")?.startsWith("/"),
    );
  if (
    !link ||
    link.target ||
    event.defaultPrevented ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey ||
    event.button !== 0
  )
    return;
  event.preventDefault();
  const href = link.getAttribute("href");
  history.pushState({}, "", href);
  mobileNavOpen = false;
  navQuery = "";
  if (href === "/" || href === "/reference") {
    openSection = null;
  } else if (isCompactNav() || openSection === "search") {
    const section = sectionFor(href);
    openSection = section === "home" ? null : section;
  }
  route();
});

window.addEventListener("popstate", route);
window.matchMedia("(max-width: 960px)").addEventListener("change", () => {
  // Preserve open pickers and in-progress edits when the navigation changes.
  mobileNavOpen = false;
  const showList = !isCompactNav() && Boolean(openSection);
  const frame = document.querySelector(".site-frame");
  frame.classList.remove("mobile-nav-open");
  frame.classList.toggle("list-open", showList);
  document.getElementById("nav").classList.toggle("open", showList);
  document.getElementById("nav-toggle").setAttribute("aria-expanded", "false");
});
route();

export { allLibraryPages };
