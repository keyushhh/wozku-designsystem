# Wozku Design System

The canonical design foundation for the **Wozku** ecosystem - brand guidelines, tokens, components, and the Master Presentation language, formalized (not redesigned) from Wozku's existing product code.

> **Wozku** is an advocacy marketing platform that activates employees, customers, partners, and advocates to organically distribute marketing content across professional and social networks. Rather than relying on paid ads, Wozku amplifies authentic voices at scale through coordinated campaigns, measurable engagement, and performance analytics.

This system documents two related but distinct surfaces:

1. **The Application Shell** - the **Master Template Generator**, an internal tool that turns a structured Business Record (Markdown) into a polished, on-brand slide deck with live editing, reordering, and PDF/PPTX export.
2. **The Master Presentation** - the editorial slide language the Generator produces. The presentation *is* the product; it is its own design system built on top of the core foundations.

---

## Sources (single source of truth)

Everything here was extracted from Wozku's own repositories and codebase. Nothing was invented; where the system had gaps, additions extend the existing language rather than replace it.

- **Master Template Generator** (the app + presentation) - GitHub: `keyushhh/master-template-generator`
  https://github.com/keyushhh/master-template-generator
  Key files studied: `src/theme/tokens.css`, `src/theme/BrandGuidelines.css`, `src/features/generator/PresentationCanvas.tsx` (all 14 slide renderers), `src/features/generator/GeneratorSidebar.tsx`, `SlideNavList.tsx`, `UploadPanel.tsx`, `src/features/deck/{types,deckBuilder}.ts`, `samples/planview-business-record.md`.
- **Wozku Website Redesign** (marketing site + themeable token engine) - GitHub: `keyushhh/wozku-redesign`
  https://github.com/keyushhh/wozku-redesign
  Key files: `src/index.css`, `src/lib/designSystem.ts`, `src/lib/colorScale.ts`, `src/brand-guidelines/wozku-brand-guidelines.html`, `src/components/*`.
- **Local codebase** - mounted at `Wozku/` (same website redesign project).

> Readers with access are encouraged to explore both repositories directly; they contain the live, themeable OKLCH color engine, the Framer Motion interactions, and the full component set that this system distills into a reusable reference.

---

## The emerald decision

The website redesign ships a *themeable* engine: a neutral primary (`indigo` slots) that any of eight presets - or a custom hex - can recolor at runtime. The **Master Template Generator hard-locks `theme-emerald` on load** (`index.html` adds `class="theme-emerald"`), and the brief names **Emerald Green** as the canonical brand color.

So this design system **formalizes emerald as THE brand color**. The token architecture is preserved (neutral scale, semantic aliases, spacing/radius/shadow scales), but `--brand-*` resolves to the emerald scale directly rather than the runtime-swappable abstraction.

**Dark mode.** Light is the default and canonical brand appearance; a **dark variant is now available as an opt-in theme**, toggled from the switch in the Design System sidebar. It is implemented as a single override layer (`tokens/colors-dark.css`, scoped to `:root[data-theme="dark"]`) that remaps the neutral ladder, re-points the semantic aliases, and **darkens the light tint steps (50/100/200) of every colored ramp** so raw-tint usage (subtle badges, alert surfaces) adapts automatically; the deep "text-on-tint" step (700) is lightened to keep those pairs legible, while vivid mids (400–600) and deep ends (800/900) stay canonical so solid accents, focus rings, and brand gradients are untouched. The raw primitives themselves remain the source of truth — the docs palette page reads live token values, so swatches and their hex/RGB reflect the active theme. Components need no per-theme code because they already target these tokens. The choice persists in `localStorage` (`wozku-theme`) and is shared across the docs SPA, the standalone specimen pages, and the Brand Guidelines book via `theme-init.js`. Artifacts that are light by design — the presentation slides (their own `--presentation-light/-dark` pair), the Master Presentation template/PPTX, and the *exported* brand-guidelines bundle — deliberately stay light regardless of theme.

---

## Content fundamentals - how Wozku writes

**Voice: editorial, precise, executive.** Copy reads like a strategy consultancy, not a consumer app. Confidence without hype.

- **Casing** - Sentence case for body and most UI. Titles use Title Case. Labels, eyebrows, and metadata are `UPPERCASE` in JetBrains Mono with wide tracking (e.g. `EXECUTIVE SUMMARY`, `PROPRIETARY AND CONFIDENTIAL`, `PART 01`).
- **Person** - Neutral/institutional third person in the presentation ("This proposal shifts investment toward…"). The app UI addresses the user with plain imperative verbs ("Upload Document", "Generate Deck", "Export PDF").
- **Sentence shape** - Declarative, structural, benefit-led. Real product copy: *"Leveraging the partner ecosystem to carry the PlanView narrative into every ICP network."* Numbers are specific and framed as proof points ("2M potential reach in seven days").
- **Emoji** - Never in product UI or presentations. (GitHub READMEs use them decoratively; the brand surfaces do not.)
- **Punctuation motif** - Headlines frequently **end in a period** ("Core Strategic Objective.", "Pathway to Execution.", "Thank You.") - a deliberate editorial full-stop that gives titles finality.
- **Terminology** - "Business Record" (the input Markdown), "Deck", "Slide", "Template", "Advocacy", "Amplification", "Reach", "Advocates", "Campaign", "Leaderboard".

---

## Visual foundations

- **Color** - Emerald (`--brand-500 #10b981`) is the single accent, used sparingly: eyebrow rules, the active data bar, the delta column, timeline dots, hotspots, links. Everything else is a **near-monochrome neutral scale** on white. High text/neutral contrast does the heavy lifting; color is punctuation, not decoration. Max one or two background colors per surface.
- **Type** - Three families, strict roles. **Space Grotesk** (display: oversized headlines, numerals, titles - set very tight, `-0.05em`, line-height `0.85`). **Satoshi** (interface + body: nav, forms, paragraphs, cards). **JetBrains Mono** (labels, metadata, status, IDs, numbers, HUD chrome - always uppercase, wide tracking).
- **Layout** - Generous editorial margins (presentation uses 140px side / 160px top padding on a 1920×1080 canvas). Hairline rules (`1px var(--neutral-200)`) separate zones instead of boxes. A faint `120px` grid overlay sits behind light slides. Fixed 236px sidebar in the app.
- **Backgrounds** - Flat. White (`#ffffff`) for light surfaces, pure black (`#000000`) for the two "dark" slide templates (Section Divider, Exit). No photographic hero backgrounds in the deck; the marketing site adds subtle dotted-grid textures (`bg-grid-dots`, 24px radial dots) and slow ambient blur "orbs".
- **Gradients** - Avoided as a rule. The only permitted use is a barely-there radial **glow** on light slides: `radial-gradient(circle, color-mix(in srgb, var(--brand-500) 8%, transparent), transparent 70%)`. No aggressive multi-stop gradients.
- **Elevation** - Minimal. Interface relies on spacing + contrast, not shadow. When used: `--shadow-soft` for cards/pages, `--shadow-lift` for the rare raised panel. Borders are single hairlines, never colored-left-accent cards.
- **Corner radius** - The Generator + presentation are deliberately **sharp** (`--radius-sharp: 0`) for an editorial, print-like feel; buttons, inputs, cards, the deck's session bar are all square. The marketing site uses the soft scale (`--radius-lg 12px` cards, `--radius-full` pills). Use `--radius-sharp` for the product/deck; the soft scale for web surfaces.
- **Cards** - Flat: `1px var(--neutral-200)` border, white or `--neutral-50` fill, no or minimal shadow, square corners in-product.
- **Animation** - Subtle and functional. `150–200ms` transitions on hover/color with `--ease-standard`. Fades and gentle position shifts; the site adds long (18–28s) ambient orb drifts. **No bounces, no springy overshoot** in product chrome.
- **Hover states** - Neutral surfaces darken one step (`--neutral-100 → --neutral-200`); primary neutral button `900 → 800`. Links go `brand-600 → brand-700`. Icon buttons gain a subtle neutral fill.
- **Press / active** - Primary button deepens to `--neutral-950`. No scale-shrink in product.
- **Selection** - Active nav row: `--brand-50` fill with `--brand-700` text. Editable slide slots: dashed `--brand-500` outline on hover, solid on focus with a 6% brand tint.
- **Focus** - 2px `--focus-ring` (emerald) outline / ring; inputs show a `0 0 0 2px --brand-100` halo.
- **Transparency & blur** - Used sparingly: `color-mix` tints for subtle brand washes, low-opacity ghost numerals (`rgba(0,0,0,0.02)`) behind dark divider slides.
- **Imagery vibe** - Clean, cool, professional. Avatars are real headshots; product imagery leans neutral and corporate. Image slots in the deck are explicit dashed/labeled placeholders ("Image Asset Placeholder"); the system prefers honest placeholders over decorative filler.

---

## Iconography

- **System** - [Lucide](https://lucide.dev) line icons (the source uses inline Lucide-style SVG paths throughout: share, download, eye/eye-off, plus, trash, edit-pencil, rotate/reset, chevrons, upload-cloud). Stroke-based, `strokeWidth: 2` (occasionally `1.5` for the upload glyph, `2.5` for chevrons), `strokeLinecap/Linejoin: round`, `viewBox 0 0 24 24`.
- **Sizes** - 12–15px inside buttons and nav rows; ~20px for standalone/upload glyphs. `currentColor` fill so icons inherit text color.
- **Delivery** - Inline SVG in components (no icon font, no PNG icon sprites). This system links **Lucide via CDN** for the component/UI-kit recreations to avoid hand-rolling paths - the closest match to (and effectively the same set as) the source.
- **Emoji / Unicode** - Not used as UI icons in product. The Do/Don't table in the source brand guidelines uses `✓`/`✕` glyphs; the deck uses a typographic `"` for quotes. Otherwise glyphs are avoided.
- **Brand & partner logos** - Real SVG/PNG assets live in `assets/`. The Wozku wordmark is a distinctive winged-"W" mark. Partner logos (Salesforce, Veeam, HPE, Confluent, Rubrik, SentinelOne) and channel icons (LinkedIn, Slack, HubSpot, etc.) exist in the source `src/assets/logos/` - copy them in as needed rather than recreating.

---

## Index / manifest

**Foundations & tokens**
- `styles.css` - global entry (import this one file)
- `tokens/colors.css` · `typography.css` · `spacing.css` · `fonts.css`
- Specimen cards populate the **Design System** tab (Type, Colors, Spacing, Brand).

**Components** (`components/`) - reusable primitives distilled from the source; grouped under `core/`, `forms/`, `presentation/`. See each directory's card. Full inventory in the "Components" section below.

**Master Template Generator** - the real, live application (a separate repo, deployed at https://wozku-ppt.vercel.app); linked directly from the "Master Template Generator" section rather than recreated here.

**Slides** (`slides/`) - sample renders of the 14-template Master Presentation (Cover, Index, Executive Summary, Section Divider, Two-Column Context, Data Monument, Metrics Dashboard, Comparative Table, Strategic Roadmap, Image Editorial, Process Architecture, Global Reach Map, Featured Quote, Exit).

**Templates** (`templates/master-presentation/`) - `MasterPresentation.dc.html` (live reference) plus a downloadable `MasterPresentation.pptx`: the same 14-slide deck as a fully editable, font-embedded PowerPoint file (opens in PowerPoint, Google Slides, and Canva). Regenerated from the Master Template Generator's default (unfilled) deck - re-export and replace this file whenever the generator's templates change.

**Assets** (`assets/`) - Wozku wordmark (black/white), logo mark, avatars, India map, LinkedIn glyph.

**Skill** - `SKILL.md` makes this folder usable as a downloadable Agent Skill.

---

## Components inventory

Built to the source's actual inventory, extended with the standard primitives a documented system needs:

- **core/** - `Button`, `IconButton`, `Badge`, `Card`, `Icon`
- **forms/** - `Input`, `Select`, `Checkbox`, `Radio`, `Switch`, `UploadZone`
- **navigation/** - `Tabs`
- **feedback/** - `Tooltip`, `Toast`
- **presentation/** - `Eyebrow` (editorial label with leading rule), `HudBar` (slide top HUD), `SlideFrame` (1920×1080 slide shell), `MetricValue` (oversized data monument numeral)

**Intentional additions:** `Icon` (thin Lucide wrapper so kits reference glyphs by name), plus `Select`, `Checkbox`, `Radio`, `Switch`, `Tabs`, `Tooltip`, `Toast` - standard primitives added so the set is complete for real product screens; each follows the existing emerald + sharp-corner language (the `Switch` is the one intentionally rounded control, since a toggle reads as a switch).

The full, live, presentable reference for all of the above is **`DesignSystem.html`** - a single scrollable documentation site (foundations, token tables with copy-to-clipboard + Figma-token export, and every component shown across its states).

---

## Font substitution note

All three families load from the same CDNs the product uses - **Space Grotesk** & **JetBrains Mono** (Google Fonts), **Satoshi** (Fontshare). No local font binaries were provided, so none were bundled. If you need offline/self-hosted fonts, upload the `.woff2` files and they'll be wired into `tokens/fonts.css`.
