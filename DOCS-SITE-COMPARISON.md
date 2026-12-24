# Docs site vs m3.material.io — element comparison

Compared on 2026-12-24 at a 1031×732 viewport, light theme, using the text fields page on both sites:

- Reference: https://m3.material.io/components/text-fields/overview
- Ours: http://127.0.0.1:5173/components/text-fields

Values are computed styles read from the live DOM of each page. Small rounding differences (under 1px, or color channels within ±3) are left out.

## Summary

The biggest gaps are structural, not cosmetic:

1. **Hero header.** The reference uses a full-width rounded card with a very large title and the hero image underneath. Ours is a plain two-column header with a smaller title and a thumbnail on the right.
2. **Section tabs.** The reference has a tall pill-shaped tab bar with 4 tabs that link to separate pages. Ours is a flat row of 7 in-page anchor links with a divider line.
3. **Typography.** The reference uses Google Sans for headings and Google Sans Text for body copy, with a much larger type scale. Ours uses Google Sans Flex throughout at roughly half the heading size.
4. **Content column.** The reference sets body content in a 767px column with an "On this page" list, a copy-link button per block, and figures with captions. Ours runs content full width (887px) in live example cards.

Everything else (rail sizing, chip style, colors) is close and mostly comes down to theme tokens.

## Navigation rail

| Property | m3.material.io | Ours |
| --- | --- | --- |
| Rail width | 88px | 96px |
| Rail background | `rgb(242 236 238)` (neutral) | `rgb(247 242 250)` (surface-container-low, more purple) |
| Rail padding | 0 (items have their own margins) | 16px top, 20px bottom, 8px gap |
| Destinations | Home, Get started, Develop, Foundations, Styles, Components, Blog | Home, Get started, Foundations, Components, Reference |
| Item box | 80×60, 2px padding, 4px radius, 14px bottom margin | 88×64, no padding or radius |
| Item pitch (top to top) | 72px | 72px (same) |
| Inactive icon and label color | on-surface-variant `rgb(77 66 86)` | on-surface `rgb(29 27 32)` |
| Active indicator | 56×32 pill drawn by a pseudo-element, filled (`FILL 1`) icon | 56×32 pill in secondary-container `rgb(232 222 248)`, outlined icon |
| Indicator radius | 16px | 999px (same visual result at 32px tall) |
| Label type | Google Sans 12/16, weight 500, 0.1px tracking | Google Sans Flex 12/18, weight 500, no tracking |
| Icon font | Google Symbols | Material Symbols via `m3-icon` |

### Search button (top of the rail)

Shape and size now match (56×56, 16px radius, no shadow). Remaining differences:

| Property | m3.material.io | Ours |
| --- | --- | --- |
| Fill | `rgb(241 211 249)` (their tertiary-container) | `rgb(255 216 228)` (baseline tertiary-container, pink) |
| Position | x=16, y=18 | x=20, y=16 (rail is 8px wider) |
| Gap below | 24px | 16px + 8px rail gap (24px total, same) |

The fill difference comes from the theme seed, not the component.

### Bottom toggles

| Property | m3.material.io | Ours |
| --- | --- | --- |
| Toggles shown | Pause animations, then dark mode | Dark mode only |
| Shape | 48px circle, 1px `outline` color ring drawn with CSS `outline` | 48px circle, 1px ring drawn with inset `box-shadow` (same look) |
| Icon behavior | Two icons in a track that slides 48px | Same |
| Hover | on-surface-variant at low opacity, icon becomes filled and heavier | 8% currentColor state layer, icon weight unchanged |

## Page header (hero)

| Property | m3.material.io | Ours |
| --- | --- | --- |
| Layout | Full-width card, hero image underneath (`split-asset`) | Two columns: text on the left, 300px thumbnail on the right |
| Card | 927×314, 24px radius, 56px padding, background `rgb(248 241 246)` | No card: transparent, no padding, 887×216 |
| Breadcrumb | None | "Components › All other components" (14px, weight 500) |
| Title (`h1`) | Google Sans 88/96, weight 475 | Google Sans Flex ~43/48, weight 400, −1.08px tracking |
| Description | 22/30, on-surface, single short line | 16/25.6, on-surface-variant, three lines |
| Resource chip | "Resources" + platform icons + "+3", 36px tall, 8/16 padding, fully rounded, weight 400, `rgb(220 218 245)` | "Material specification" tonal button, 32px tall, 6/12 padding, fully rounded, weight 500, `rgb(232 222 248)` |
| Hero media | 927×466 image, 24px radius, 1px border `rgb(232 224 232)` | 300×216 live thumbnail, 28px radius, primary-container fill, no border |

## Section tabs

| Property | m3.material.io | Ours |
| --- | --- | --- |
| Purpose | 4 tabs that load separate pages (Overview, Specs, Guidelines, Accessibility) | 7 in-page anchors (Overview, Variants, Specs, Usage, API, Guidelines, Accessibility) |
| Container | 927×79 pill, 40px radius, background `rgb(248 241 246)`, no border | 887×57 bar, square, page background, 1px bottom divider |
| Tab size | Fills the bar evenly (about 205–250px wide), 79px tall, 0/24 padding | Fits content (about 117–125px wide), 40px tall, 10/16 padding |
| Active tab | Full-height pill `rgb(220 218 245)`, 40px radius, filled icon, label `rgb(33 24 43)` | No active state |
| Label type | 16/24, weight 500 | 14/20, weight 500, 0.1px tracking |
| Icon | 24px Google Symbols, filled when active | 24px `m3-icon`, always outlined |
| Sticky | `top: 0`, inside the page scroll container | `top: 0` on desktop, `64px` at 960px and below |

## Body content

| Property | m3.material.io | Ours |
| --- | --- | --- |
| Column | 767px wide, starting 88px in from the main area | Full width, 887px |
| "On this page" list | Yes: 11px overline, items 16/24 weight 500 in primary `rgb(100 66 214)`, 40px tall, 20px radius | No (the section tabs serve this role) |
| Copy-link button per block | 48px button in the left gutter | None |
| `h2` | Google Sans 45/52, weight 475 | Google Sans Flex 28/36, weight 400 |
| `h3` | Not used on this page | 18/23.4, weight 500 (example titles) |
| Paragraphs | Google Sans Text 16/24 | Google Sans Flex 16/24 |
| Lists | No bullets; a sparkle icon marks each item, 16px between items | Standard lists |
| Inline links | Primary `rgb(100 66 214)`, glossary terms get a dashed underline and a tooltip | Primary `rgb(103 80 164)`, 14px weight 500 in breadcrumbs |
| Media | Static images with 16/24 captions, rounded frames | Live examples in 28px-radius cards (`surface-container-low`) with a white 16px-radius stage and code/copy buttons |

## Global tokens

| Token | m3.material.io | Ours |
| --- | --- | --- |
| Page background | `rgb(254 251 255)` | `rgb(254 247 255)` |
| Body text | `rgb(28 27 29)` | `rgb(29 27 32)` |
| Primary (links) | `rgb(100 66 214)` | `rgb(103 80 164)` |
| Body font | Google Sans Text | Google Sans Flex |
| Heading font | Google Sans | Google Sans Flex |
| Page scrolling | Inner `.page-content` container | Document (window) |

## Navigation bar component (`m3-navigation-bar`)

Compared against the flexible navigation bar specs and the "Nav bar - Common" token set on m3.material.io. "Before" is the Material Web labs tab with our overrides; "now" is the rebuilt `M3NavigationTab`.

| Property | Spec | Before | Now |
| --- | --- | --- | --- |
| Container | 64dp, `surface-container`, elevation 0 | 64px, elevation 2 (shadow) | 64px, elevation 0 |
| Vertical item | 6 top, 32 indicator, 4 gap, 16 label, 6 bottom | 8 top / 12 bottom padding | 6 / 32 / 4 / 16 / 6 |
| Active indicator | 56×32 pill, `secondary-container` | 56×32 pill | 56×32 pill that scales in from the center |
| Horizontal item | Fixed width, centered, extra space at the ends; 40dp pill with 16 padding and 4 icon-label gap | Stretched tabs; indicator hidden and the whole tab filled | Equal fixed-width items centered in the bar; 40px pill, 16px padding, 4px gap |
| Active icon / label | `on-secondary-container` / `secondary` | Switched to `on-surface` on hover, focus and press | `on-secondary-container` / `secondary` in every state |
| Inactive icon / label | `on-surface-variant` | Switched to `on-surface` on hover, focus and press | `on-surface-variant` |
| State layers | `on-secondary-container` at 8% hover, 10% focus, 10% press, on the indicator | `on-surface` at 8% / 12% / 12% across the whole 28px-radius tab | `on-secondary-container` at 8% / 10% / 10%, clipped to the indicator |
| Focus ring | Follows the indicator shape | 8px-radius ring inside the whole tab | Full-radius ring around the indicator |
| Label | Label medium 12/16, weight 500, tracking 0.5 | Active label bold, no tracking | 12/16, weight 500, 0.5px tracking |
| Badges | Small 6dp at the icon's top end; large 16dp, 12dp in from the icon start | Material Web default offsets | Small at (18, 0), large at (12, −2) relative to the 24px icon |

The `m3e-short-navigation-bar` examples already matched the vertical spec. Their horizontal active label used `on-secondary-container`; the docs now set it to `secondary`.

## Suggested order of work

1. Typography: load Google Sans and Google Sans Text, or map the Flex axes to match, then bring `h1` up to 88/96 and `h2` up to 45/52 on component pages.
2. Hero: wrap the header in a 24px-radius surface card with 56px padding and move the thumbnail below it at full width.
3. Section tabs: restyle `.page-sections` as a pill bar with an active pill tracking the current section (scroll spy), 16px labels, and filled icons when active.
4. Rail: set the width to 88px, use on-surface-variant for inactive items, fill the active icon, and use a more neutral rail background.
5. Content column: cap prose at about 767px and decide whether to add an "On this page" list and copy-link buttons.
