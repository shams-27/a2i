# DESIGN_NOTES — BDRIS citizen portal (a2i UI Design Challenge)

Design contract for the four frames. Build follows this file; `PRODUCT.md` holds product truth, `.impeccable/surfaces/index-html.md` holds the direction contract.

## Mode and stance

**Operate** surface: citizens complete a task. Scanability, plain language, and one obvious next action outrank expression. Calm, trustworthy, crafted — modern civic Bangladesh, not kitsch, not a generic SaaS template, not the legacy dense portal.

## Color tokens (css/tokens.css → Figma Variables)

| Token | Value | Use |
|---|---|---|
| `--green-700` | `#006A4E` | primary (flag green), buttons, brand |
| `--green-800` | `#00553E` | hover/pressed, footer accents |
| `--green-900` | `#003E2D` | featured tile ground, deep accents |
| `--green-100/50` | `#E3F1EC` / `#F1F8F5` | tinted icon badges, tonal surfaces |
| `--red-600` | `#F42A41` | small highlights only — never errors, never text (4.0:1 on white fails) |
| `--amber-700/100` | `#B45309` / `#FEF3E2` | alerts, 45-day window, active step |
| `--color-text` / `-muted` / `-faint` (slate-900/700/600) | `#0F172A` / `#334155` / `#475569` | text, secondary, muted — contrast-raised one step within the slate family (≥7:1 on the cream ground) |
| `--color-border` (slate-400) | `#94A3B8` | card, pill, tab, divider, and menu-box chrome (2.6:1 on white — structure, not control boundaries) |
| `--color-border-strong` (slate-500) | `#64748B` | control boundaries: input, select, outline button, upload slot, language box (4.8:1 on white, ≥3:1) |
| `--canvas` / `--surface` | `#FDFAF3` / `#FFFFFF` | cream page ground at 50% strength (50% `#FBF6E7` + 50% white) / cards — white only on cards, controls and chrome; full-width section bands (`.section--sheet`) run `--canvas`, so the cream ground carries the page |
| `--color-surface-mint` / `--color-surface-peach` (green-200 / amber-200) | `#C4E2D8` / `#FBE3BF` | decorative card fills for the service tiles, plus the desktop language-switch ground. Own aliases because the matching `--color-primary-edge` / `--color-alert-edge` aliases turn black and dark brown in contrast mode; contrast theme keeps mint at `#C4E2D8` (black text passes, and the switch's hover step must stay visible) and lightens peach to `#FEF3E2` |

Semantic aliases (`--color-primary`, `--color-text`, `--color-border`, …) are what components consume; `[data-theme="contrast"]` overrides only the semantic layer (black text, `#000` borders, `#00563F` primary, tints become plain white). All text ≥4.5:1, large/UI ≥3:1. Status = icon + text + color, never color alone.

Verified pairs: `#006A4E` on white 6.6:1 · on `#FDFAF3` 6.4:1 · on `#E3F1EC` 5.7:1 · white on `#006A4E` 6.6:1 · white on `#003E2D` 12.2:1 · `#334155` on `#FDFAF3` 9.9:1 (muted) · `#475569` on `#FDFAF3` 7.3:1 (faint) · `#64748B` on white 4.8:1 (control boundary) · `#B45309` on white 5.0:1 · `#B45309` on `#FEF3E2` 4.6:1 (tight margin: do not lighten the amber or darken the tint) · tile fills: `#006A4E` (cue) on `#C4E2D8` 4.8:1 (tightest), `#475569` on `#C4E2D8` 5.5:1, `#334155` on `#FBE3BF` 8.3:1, badge glyphs on white chips `#B45309` 5.0 · `#D31F35` 5.2 · `#175CD3` 6.0 · `#006A4E` 6.6 · `#334155` 10.4:1 · language switch: `#006A4E` on `#E3F1EC` 5.7 · `#334155` on `#E3F1EC` 8.9 · hover `#00553E` on `#C4E2D8` 6.4:1. Re-check any new pair before use.

## Type

- Families: `'Noto Sans Bengali'` primary (Google Fonts, weights 400/500/600/700), `Inter` Latin fallback, system fallbacks.
- Scale (rem, so text scale works): 14 (secondary and footer micro; the floor for any text) · **17 (body, floor)** · 18 (tile title) · 20 · 24 · 28 · 40 (h1 desktop) · clamp down on mobile.
- Line-height: body **1.65**, headings **1.35**, no letter-spacing on Bengali, `font-variant-numeric: tabular-nums` on IDs/dates/fees/sizes.
- Layouts sized with flex/grid + gap and `min-height`, never fixed heights, so 125% text and the longer language never clip.

## Spacing / shape / depth

Space scale 4·8·12·16·24·32·48·64. Radii 8·12·16·24·pill. Shadows carry offset + soft blur (`0 1px 3px`, `0 8px 24px`), no hard offset blocks. Icon badges (`.tile__icon`, `.upload__icon`, `.result__icon`, `.confirm__icon`, `.step__index`) sit on `--shadow-sm`, and their SVG glyphs carry `--shadow-icon` (`0 1px 2px rgba(15,23,42,.2)`, applied as `filter: drop-shadow`) so icons read layered; contrast mode replaces both with crisp 1px black edges. Focus ring: `3px solid #0F172A` with `2px` offset (4px + `#000` in strong-focus/contrast mode).

## Components (css/components.css)

- **Button** `primary | secondary | outline | ghost | icon`, states `default hover focus disabled loading`, ≥44px (mobile primary 48), wrapping labels, action-verb copy.
- **Language switch (desktop header)** (`Control/LangSwitch`): one compact pill button showing both scripts side by side — `অ / a` at `text-md` (18px) bold on a pastel-mint `--color-primary-tint-strong` ground bordered `--color-border-strong`, `--radius-pill`, ≥44px tall. The current language's glyph is `--color-primary`, the other stays `--color-text-muted`; hover/focus steps the ground one shade deeper to `--color-surface-mint` and every glyph to `--color-primary-hover`, so the target script lights up to show where the press goes. It is a single action, not a group: the accessible name names the destination (`data-lang-switch` gets `lang.switchToEn` / `lang.switchToBn` from `applyLang`, i.e. "Switch to English" / "Switch to Bengali" — always the *other* language), and the click flips `setLang` both ways. The glyph pair itself carries no SR meaning (overridden by `aria-label`); the `/` is `aria-hidden`. The global `:focus-visible` rule stamps `--radius-xs`, so the pill restates `--radius-pill` on `:focus-visible`. At 125% text the button only grows in width — no wrap risk. In `/states/home-english.html` it is an `<a>` back to the Bengali frame (`data-current="en"`, `data-i18n-aria="lang.switchToBn"`), because that capture is language-locked.
- **Language toggle (mobile header + mobile menu)** (`Control/LangToggle`): a segmented control, not a pill in a pill — two equal segments (`flex: 1 1 0` plus an equal `min-width` floor: 80px in the header, 62px inside the menu's half-width cell) on a `--color-surface-sunken` track bordered `--color-border-strong`, radii by context — pill track and segments in the header, mobile menu box keeps `--radius-md` (12, matching its sibling boxes) with segments softened to `--radius-lg` (16); the global `:focus-visible` rule stamps `--radius-xs` on whatever it rings, so both contexts restate their segment radius on `:focus-visible` and the ring keeps the shape. Active segment `--color-primary` on white; inactive hover `--color-primary-tint-strong` with `--color-primary-hover` text (plain `--color-primary-tint` is invisible on the sunken track); explicit `background-color`/`color` transitions only. The `|` separator stays in the DOM for Figma and is `display: none` — adjacency carries the split. `aria-pressed` per segment, global `:focus-visible` ring (3px, 2px offset) lands on the 8px segment radius. At 125% text the header holds both segments on one line; in the menu cell বাংলা grows past its floor and the pair wraps to a second line instead of clipping.
- **Card / Tile**: surface card, tinted icon badge (36px inline SVG, 1.75–2px stroke, `currentColor`), title, hairline `--color-border` divider after the titles (`--color-on-dark-muted` on the featured tile; empty `Tile/Divider` span so Figma imports it as a layer), 1–2 line benefit, metadata pills, action cue preceded by a dashed `--color-border` rule (border-top on the cue itself). Varied sizes: one featured (dark green, spans 2), one wide checklist (spans 2), four standard. Each tile also carries its own tonal fill so the six services read as six distinct boxes (`.tile--tint-*`): featured dark green · মৃত্যু `--color-surface-sunken` · সংশোধন `--color-surface-peach` · পুনঃমুদ্রণ `--color-accent-tint` (pale pink as a decorative tint only — never an error signal, never `--red-600`) · সনদ যাচাই `--color-info-bg` · আবেদনের অবস্থা `--color-surface-mint`. On a tinted tile the icon badge flips to a white `--color-surface` chip with a hue-deep glyph (`--color-text-muted` / `--color-alert` / `--color-accent-text` / `--color-info-fg` / `--color-primary`), keeping the invariant *chip contrasts its ground* that the featured tile's dark chip follows. On the mobile home frame every tile also carries a low-opacity flower motif in its empty bottom-right cue band (see Motif set): 64px anchored with 7px past the card edge (≈80% of the artwork in view, clipped by the card), one different flower per tile, clear of all text at 100 % and 125 % text in both languages.
- **Pill / Badge / Tag**: metadata chips, status badges (icon+text+color), tag pills for notices. (The hero's four quick-action pills were removed at the owner's request — no `.chip` markup or CSS remains.)
- **Input**: label above, hint via `aria-describedby`, border `--color-border-strong`, error `.is-error` with icon+text.
- **Stepper**: 4 steps, `aria-current="step"`, active = amber ground + icon, complete = green check, clickable, wraps on mobile.
- **Upload slot**: button that cycles `প্রয়োজন → সংযুক্ত হয়েছে` (state class `.is-attached`), file-type/size reminder.
- **Tab / Tabpanel**: pill tabs with `role=tablist`, keyboard arrows.
- **Overlay**: dialog with backdrop (fixed only when open; in-flow in `/states/`), focus trap, Esc, close button.
- **Helpline**: hotline ১৬১৫২ as a disclosure (`aria-expanded`, Esc and outside-click close). The panel is a contact card: title `যোগাযোগ` plus four bordered `Contact/Row` containers, each with its own token tint — হটলাইন `--color-primary-tint-strong`, ফোন `--color-surface-sunken`, ইমেইল `--color-info-bg`, ঠিকানা `--color-alert-tint` (status tokens reused as decorative row tints; link hover is `--color-primary-edge` so it reads on every tint) — হটলাইন ১৬১৫২ (with the free-call note), ফোন `+৮৮০২২২৩৩৫৫৮৮৪`, ইমেইল ×3 (`help@` citizen/applicant, `support@` software, `grievance@` complaints, separated by hairline `--color-border` dividers), ঠিকানা (Local Government Division, Paribahan Pool Bhaban 9th floor) — every value a `tel:`/`mailto:` link; the two contact numbers render at 2× body size (`font-size: 2em` on `[href^="tel"]`, so they scale with 125% text) and must stay on one line at 390px: the panel is `min(380px, 100vw − 16px)` (8px edge margins; in the mobile menu it is `width: 100%` of the inner column) with `space-2` row padding and `space-1` link padding/gap, which fits the 286px-wide Bengali number; at 125% text it wraps instead of clipping (the desktop panel scrolls internally) — these contact details are owner-supplied, not invented. On desktop frames the trigger sits in the header actions (left of the `অ / a` language switch) and the panel drops below it; on mobile frames the trigger is the `সহায়তা` box in the hamburger menu's last row (right after `আবেদন করুন`) and the panel opens inline under that row — `position: static`, `width: 100%` of the menu's inner column, no shadow of its own, page scroll only — so nothing floats over the content; there the numbers drop to 1.6× body (`2em` breaks mid-digit in the 358px column) and still hold one line.
- **Mobile menu**: flat single list where every row is a bordered box with a `--color-primary-tint` fill (the status/verify outline frame is kept — 2px `--color-border-strong`, because the tint alone is ~1:1 on white and would fail the ≥3:1 control-boundary rule; hover steps to `--color-primary-tint-strong`; `আবেদন করুন` stays the solid `--color-primary` fill), each row led by a 20px inline-SVG icon at a shared left column (২০px, `currentColor`, `aria-hidden`) — nav links (হোম / সেবা / কাগজপত্র / বিজ্ঞপ্তি), status + verify, apply — each row its own box — then one row of two equal-width boxes (a 2-column `minmax(0, 1fr)` grid, so each is exactly half the menu width): the `সহায়তা` box (same tinted box, 20px phone icon) on the left, which expands the helpline contact panel as a full-width row beneath the pair, and on the right the language box — 2px `--color-border-strong` on a `--color-primary-tint` fill, globe at its left edge and the segmented `বাংলা` / `EN` toggle flush right (no `ভাষা` label here: at 125% text it would force the pair onto two lines; the group keeps `aria-label="ভাষা নির্বাচন"`, and its inner gap/padding drop to `space-1`/`space-2` so the toggle holds one line inside the half-width cell at 100% text), each box wrapping instead of clipping if it ever overflows. The hamburger button sits at the right edge of the mobile header (DOM order matches visual order). No identity block (the brand mark carries it in the header); help lives in the `সহায়তা` box of this menu's last row on mobile, in the header actions on desktop, and in the footer. On desktop the language control sits in the header actions instead, as the single `অ / a` switch.
- **Motif components** (`data-component="Motif/…"`): see below.

## Motif set and usage rules

All inline SVG, `aria-hidden="true"`, low contrast, token colors, never behind text, never a CSS background image, at most one or two families per page (approved exception: home carries four — kantha + jamdani + alpona + shapla — per the AlponaCorner placement decision and the tile corner flowers; alpona and shapla never share a tile).

1. **`Motif/KanthaDivider`** — dashed running-stitch line with jamdani diamonds; section dividers, under hero, above footer.
2. **`Motif/AlponaCorner`** — concentric arcs + petal lines; hero and footer corners (desktop `--br` rotation in the outer margin — the desktop frame is fixed-width, so that margin exists at every viewport and corners are never hidden; mobile home hero has a 64px corner in the top-right pocket above the tag line, plus the footer link-column pocket), page-head bottom-right clear of the pills, and the top-right band of narrow state pages — empty margin space only.
3. **`Motif/Shapla`** — stylized water-lily rosette (distinct from the national emblem); tile accent and hero illustration core. **`Motif/ShaplaRail`** — the same rosette strung on a dashed stitch line, vertical in the outer margin beside the application form (desktop ≥1410px only). (The brand mark itself uses the official `bd-logo-*.png` supplied with the brief.)
4. **`Motif/JamdaniBand`** — diamond lattice band; footer top band, featured-tile edge accent.
5. **`Illustration/FamilyWelcome`** — line-art family + certificate scene for the hero right column, framed by shapla and kantha dashes.
6. **Tile corner flowers** (`Motif/…`, mobile home frame only) — one different low-opacity flower per service tile, in the tile's empty bottom-right cue band: `ShaplaRosette` (featured tile, eight pointed petals around a centre ring), `KanthaRunningFlower` (death tile — six dashed running-stitch petals only, per the tone-by-service rule), `JamdaniButiFlower` (correction tile — six filled diamond petals radiating from a filled centre), `ShaplaBud` (reprint tile — closed lily bud on a stem with two leaves), `KanthaXFlower` (verify tile — a centre cross-stitch X ringed by six petal X's), `JamdaniBloom` (status tile — four outlined diamond petals on a lattice cross). All 64×64, `right/bottom: -7px` so ≈80 % of the artwork sits in view and the card's `overflow: hidden` clips the bleed; `--color-primary` at 18 % opacity (`--color-on-dark-muted` at 35 % on the dark featured tile, so it survives the contrast theme). They live only in the cue band, never behind text, and are drawn within the three approved home families (shapla ×2 + kantha ×2 + jamdani ×2) — not new families, and no alpona on the tiles (alpona stays in hero/footer/page-head corners).

If a motif competes with legibility, it is removed, not dimmed further.

## Pages

| Frame | File | Width | Notes |
|---|---|---|---|
| 1 Home Desktop | `frames/1-home-desktop.html` | 1440 | header (brand, nav, accessibility, language), hero + lookup, 6 tiles (varied), quick-guide tabs, notices, support footer |
| 2 Home Mobile | `frames/2-home-mobile.html` | 390 | compact header + menu, action bar, stacked/2-col tiles, ≥48px targets |
| 3 Birth App Desktop | `frames/3-birth-service-desktop.html` | 1440 | breadcrumb, 4-step stepper (default step 3), form, summary sidebar |
| 4 Birth App Mobile | `frames/4-birth-service-mobile.html` | 390 | compact stepper, single column, bottom action bar (see Bottom action bar rule) |

Extras: `index.html` launcher, `components/components.html` sheet, `states/` (`home-english`, `birth-submitted` required; optional states reuse `.is-active`, `.is-complete`, `.is-error`, `[data-theme="contrast"]`).

## Interaction inventory (light by design)

Stepper (switch/save/submit→confirmation) · address toggle · upload cycle · status/verify overlays with 17-digit dual-script validation and sample lookup (pending ↔ issued) · language switch — single `অ / a` button on desktop headers, `বাংলা | EN` segmented toggle on mobile headers and in the menu · mobile menu. All state persisted in `localStorage` inside `try/catch`. Contrast/motion/focus have no UI and stay attribute/localStorage-only.

## Copy rules

Bengali default (`<html lang="bn">`), natural government-service register, official terminology, Bengali numerals in Bengali mode, exact pinned strings from the challenge brief, no lorem, no stray English in Bengali mode. English is a complete counterpart in `js/app.js` (`data-i18n` → `[bn, en]`).

## Bottom action bar rule (Frame 4)

In the default captured state the mobile action bar is an in-flow element at the end of the form (no `position: fixed`, so it imports into Figma as normal Auto Layout). Sticky behavior is a progressive enhancement behind a class that is off in the frame capture, and it must never cover focused fields (use `scroll-padding-bottom`).

## States

Every flow and component must have a designed state, in both languages:

| State | Rule |
|---|---|
| Empty | Say what belongs here and the one action to take. |
| Loading | Skeleton or spinner with text; never a blank area; announce via `aria-live`. |
| Error (field) | Icon + text under the field, says how to fix, in the active language. |
| Error (page) | Plain explanation, retry action, helpline and grievance link. Never "something went wrong". |
| Needs action | Amber badge + the exact fix button (e.g., "Attach hospital card"). |
| Pending / Issued / Not found | Distinct icon, text, and color; never color alone. |
| Offline / slow | Keep entered data, explain, offer retry. |
| Disabled | Explain why nearby; do not rely on greyed-out alone. |

## Tone by service

- **Birth**: warm, encouraging, plain. Celebratory imagery is allowed on the birth path only.
- **Death**: restrained, compassionate, factual. One short condolence line at the start of the flow, never repeated. No celebratory color, motif emphasis, promotion, or illustration beyond calm line-art.
- **Correction / reprint / verify**: neutral and precise; state what is needed and how long it takes.
- Polite standard Bengali (আপনি); no archaic (সাধু) phrasing; explain acronyms (NID, BRN, OTP) at first use.

## Privacy and verification

- The verify overlay (public) shows minimal data only: certificate status, name, date, issuing registrar office, issue date. Never parents' IDs, addresses, or full NID/BRN.
- Mask IDs and phone numbers in confirmations and summaries (show last 3–4 digits). Never put IDs in URLs.
- Any result shown in the prototype is labelled as sample data in README and in the demo-result copy.
- A "report a suspected fake certificate" link appears next to verification results.
- Fake-agent ("দালাল") warning and the official fee statement appear on the home page and the application page; fee figures come from the brief or official source only.

## Sample data

All identifiers and notices are fictional: certificate `১৯৯০০১২৩৪৫৬৭৮৯০১২`, application `২০২৬-জন্ম-০১২৮৪৭`, hotline `১৬১৫২` (the brief supplied ৩৩৩ / ৯৯৯ / ১৬১৫২; only ১৬১৫২ is kept as relevant to this site). Do not replace them with real-looking personal data.

## Definition of done (per frame)

- [ ] Uses only tokens; no raw hex outside `tokens.css`
- [ ] Contrast verified for any new color pair; input borders use `--color-border-strong` (≥3:1)
- [ ] Bengali and English both complete; no clipping at 125% text
- [ ] Default state passes the Figma-import CSS rules (no fixed/backdrop-filter/clip-path/blend)
- [ ] Keyboard and screen-reader pass; focus visible everywhere
- [ ] All states in the States table designed where relevant
- [ ] 1440px and 390px captured with no horizontal scroll
