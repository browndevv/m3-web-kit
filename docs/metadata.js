import { allLibraryPages } from "./library.js";

export const siteOrigin = "https://m3-web-kit.pages.dev";
const overview = [
  ["/", "Material 3 Web Kit", "Explore independent Material 3 Expressive web components with live examples, themes and TypeScript APIs."],
  ["/get-started", "Installation", "Try a live button and snackbar, then install Material 3 Web Kit and import its components and theme."],
  ["/components", "Components", "Browse interactive Material 3 component examples, variants, accessibility guidance and API references."],
  ["/inbox", "Inbox demo", "Try adaptive panes, keyboard and touch controls, context menus and drag reordering in a Material 3 inbox."],
  ["/reference", "Reference", "Find custom element names, properties and CSS contracts for Material 3 Web Kit."],
  ["/foundations", "Foundations", "Explore color, typography, shape, motion, icons and adaptive layouts in Material 3 Web Kit."],
  ["/foundations/color", "Color", "Generate a Material color scheme and compare light and dark themes."],
  ["/foundations/typography", "Typography", "Compare Material typography roles and their font sizes, weights and line heights."],
  ["/foundations/shape", "Shape", "Preview Material shapes and experiment with shape transitions."],
  ["/foundations/motion", "Motion", "Explore motion tokens and spring animations for Material 3 interfaces."],
  ["/foundations/icons", "Icon foundations", "Try Material Symbols with different sizes, weights, fills and grades."],
  ["/foundations/layout", "Layout", "See how Material layouts adapt to compact, medium and expanded screens."],
];

export const metadata = new Map(
  [
    ...overview,
    ...allLibraryPages().map(({ slug, family, summary }) => [
      `/components/${slug}`, family, summary,
    ]),
  ].map(([path, title, description]) => [
    path,
    {
      title: path === "/" ? title : `${title} · Material 3 Web Kit`,
      description,
      canonical: siteOrigin + path,
    },
  ]),
);
