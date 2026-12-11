# DESIGN_NOTES — BDRIS citizen portal (a2i UI Design Challenge)

Design contract for the four frames. Build follows this file; `PRODUCT.md` holds product truth, `.impeccable/surfaces/index-html.md` holds the direction contract.

## Mode and stance

**Operate** surface: citizens complete a task. Scanability, plain language, and one obvious next action outrank expression. Calm, trustworthy, crafted — modern civic Bangladesh, not kitsch, not a generic SaaS template, not the legacy dense portal.

## Color tokens (css/tokens.css → Figma Variables)

| Token | Value | Use |
|---|---|---|
| `--green-700` | `#006A4E` | primary (flag green), buttons, brand |
| `--green-800` | `#00553E` | hover/pressed, utility strip |
| `--green-900` | `#003E2D` | featured tile ground, deep accents |
| `--green-100/50` | `#E3F1EC` / `#F1F8F5` | tinted icon badges, tonal surfaces |
| `--red-600` | `#F42A41` | small highlights only — never errors |
| `--amber-700/100` | `#B45309` / `#FEF3E2` | alerts, 45-day window, active step |
| `--ink-900/700/600` | `#0F172A` / `#1E293B` / `#475569` | text, secondary, muted |
| `--line` | `#E2E8F0` | borders |
| `--canvas` / `--surface` | `#F7F8F5` / `#FFFFFF` | page ground / cards |

Semantic aliases (`--color-primary`, `--color-text`, `--color-border`, …) are what components consume; `[data-theme="contrast"]` overrides only the semantic layer (black text, `#000` borders, `#00563F` primary, tints become plain white). All text ≥4.5:1, large/UI ≥3:1. Status = icon + text + color, never color alone.

## Type

- Families: `'Noto Sans Bengali'` primary (Google Fonts, weights 400/500/600/700), `Inter` Latin fallback, system fallbacks.
- Scale (rem, so text scale works): 12 (footer micro only) · 14 (secondary) · **17 (body, floor)** · 18 (tile title) · 20 · 24 · 28 · 40 (h1 desktop) · clamp down on mobile.
- Line-height: body **1.65**, headings **1.35**, no letter-spacing on Bengali, `font-variant-numeric: tabular-nums` on IDs/dates/fees/sizes.
- Layouts sized with flex/grid + gap and `min-height`, never fixed heights, so 125% text and the longer language never clip.

## Spacing / shape / depth

Space scale 4·8·12·16·24·32·48·64. Radii 8·12·16·24·pill. Shadows carry offset + soft blur (`0 1px 3px`, `0 8px 24px`), no hard offset blocks. Focus ring: `3px solid #0F172A` with `2px` offset (4px + `#000` in strong-focus/contrast mode).

## Components (css/components.css)

- **Button** `primary | secondary | outline | ghost | icon`, states `default hover focus disabled loading`, ≥44px (mobile primary 48), wrapping labels, action-verb copy.
- **Card / Tile**: surface card, tinted icon badge (36px inline SVG, 1.75–2px stroke, `currentColor`), title, 1–2 line benefit, metadata pills, action cue. Varied sizes: one featured (dark green, spans 2), one wide checklist (spans 2), four standard.
- **Pill / Badge / Tag**: metadata chips, status badges (icon+text+color), tag pills for notices.
- **Input**: label above, hint via `aria-describedby`, error `.is-error` with icon+text.
- **Stepper**: 4 steps, `aria-current="step"`, active = amber ground + icon, complete = green check, clickable, wraps on mobile.
- **Upload slot**: button that cycles `প্রয়োজন → সংযুক্ত হয়েছে` (state class `.is-attached`), file-type/size reminder.
- **Tab / Tabpanel**: pill tabs with `role=tablist`, keyboard arrows.
- **Overlay**: dialog with backdrop (fixed only when open; in-flow in `/states/`), focus trap, Esc, close button.
- **Drawer**: accessibility panel, `aria-expanded` trigger, in-flow variant for states.
- **Motif components** (`data-component="Motif/…"`): see below.

## Motif set and usage rules

All inline SVG, `aria-hidden="true"`, low contrast, token colors, never behind text, never a CSS background image, at most one or two families per page.

1. **`Motif/KanthaDivider`** — dashed running-stitch line with jamdani diamonds; section dividers, under hero, above footer.
2. **`Motif/AlponaCorner`** — concentric arcs + petal lines; hero and footer corners, in empty margin space only.
3. **`Motif/Shapla`** — stylized water-lily rosette (distinct from the national emblem); tile accent and hero illustration core. (The brand mark itself uses the official `bd-logo-*.png` supplied with the brief.)
4. **`Motif/JamdaniBand`** — diamond lattice band; footer top band, featured-tile edge accent.
5. **`Illustration/FamilyWelcome`** — line-art family + certificate scene for the hero right column, framed by shapla and kantha dashes.

If a motif competes with legibility, it is removed, not dimmed further.

## Pages

| Frame | File | Width | Notes |
|---|---|---|---|
| 1 Home Desktop | `frames/1-home-desktop.html` | 1440 | utility strip, header (3 actions), hero + chips, 6 tiles (varied), quick-guide tabs, notices, support footer |
| 2 Home Mobile | `frames/2-home-mobile.html` | 390 | compact header + menu, action bar, stacked/2-col tiles, ≥48px targets |
| 3 Birth App Desktop | `frames/3-birth-service-desktop.html` | 1440 | breadcrumb, 4-step stepper (default step 3), form, summary sidebar, help callout |
| 4 Birth App Mobile | `frames/4-birth-service-mobile.html` | 390 | compact stepper, single column, sticky bottom action bar |

Extras: `index.html` launcher, `components/components.html` sheet, `states/` (`home-english`, `birth-submitted` required; optional states reuse `.is-active`, `.is-complete`, `.is-error`, `[data-theme="contrast"]`, `[data-text-scale="125"]`).

## Interaction inventory (light by design)

Stepper (switch/save/submit→confirmation) · address toggle · upload cycle · status/verify overlays with 17-digit dual-script validation and sample lookup (pending ↔ issued) · accessibility drawer (contrast, text scale 100/125, reduced motion, strong focus) · `বাংলা | EN` toggle · mobile menu. All state persisted in `localStorage` inside `try/catch`.

## Copy rules

Bengali default (`<html lang="bn">`), natural government-service register, official terminology, Bengali numerals in Bengali mode, exact pinned strings from the challenge brief, no lorem, no stray English in Bengali mode. English is a complete counterpart in `js/app.js` (`data-i18n` → `[bn, en]`).
