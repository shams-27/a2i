# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

static HTML + CSS + vanilla JS, no build step. Chosen by the challenge brief itself (plain HTML/CSS/JS mandated for code-to-Figma import); not offered as a question because the brief pins it.

## Users

Bangladeshi citizens registering a birth or death (or verifying/ correcting a certificate), on desktop and mobile, in Bengali by default. Secondary audience: expatriates applying from abroad, and persons with disabilities using assistive tech. Evaluating audience: the a2i UI Design Challenge jury, who judge the four frames in Figma.

## Product Purpose

A modern, accessible bilingual (বাংলা default, EN secondary) presentation of BDRIS (Birth & Death Registration Information System) services: start an application, check application status, verify a 17-digit certificate, correct/re-print, and read the document checklist. Success = a citizen understands what to do next, what documents to bring, and how long it takes, within one screen; and the four frames import into Figma as editable layers.

## Positioning

Citizen-first re-presentation of bdris.gov.bd: card/tile service discovery, a plain-language 4-step application flow, and status/verification overlays — instead of the legacy dense portal layout. The mechanism a neighboring entry could not copy: the exact official Bengali service terminology and citizen steps, presented with a distinct Bangladeshi motif identity (nakshi kantha, alpona, jamdani, shapla) built as editable SVG vectors.

## Operating Context

Static site opened via `python3 -m http.server` or GitHub Pages; frames captured at fixed widths (1440px desktop, 390px mobile) and imported to Figma via html.to.design or Figma MCP as one frame per page. One 4-page PDF exported Frame 1→4. Light vanilla-JS interactivity only (stepper, overlays, a11y drawer, language toggle with localStorage).

## Capabilities and Constraints

- Four required frames: home desktop/mobile, birth-registration inner page desktop/mobile. Plus launcher `index.html`, component sheet, and static `/states/` pages (`home-english`, `birth-submitted` required).
- Bengali is the default language everywhere (`<html lang="bn">`); English only via the `বাংলা | EN` toggle. Bengali numerals in Bengali mode; Latin in English mode.
- Auto-Layout-friendly CSS: flex/grid with explicit gaps, no absolute positioning (except tiny badges), no `backdrop-filter`/`mix-blend-mode`/`clip-path`/pseudo-element content/`position: fixed` in the four frames' default state.
- Live text only (never text in images), inline SVG icons, no icon fonts, no emoji icons. Sole raster exception: the challenge-supplied official logos `bd-logo-bengali.png` / `bd-logo-english.png`, used for the brand mark, strip emblem and footer mark.
- Body ≥17px, line-height ≥1.65 for Bengali; touch targets ≥44px (mobile primary 48px).
- No Figma MCP calls during the build. No lorem ipsum. No fake logos: the only logos are the official `bd-logo-*.png` files supplied with the brief.
- Decided facts: exact UI strings and terminology are pinned by the brief (see `DESIGN_NOTES.md`); hotline numbers ৩৩৩ / ৯৯৯ / ১৬১৫২ supplied by the brief and listed as assumptions in README.

## Brand Commitments

Primary deep flag-green ≈ `#006A4E`, restrained flag-red ≈ `#F42A41` for small highlights only (never errors), warm amber for alerts/45-day window/active step. Noto Sans Bengali primary UI font, Inter Latin fallback. Motif set: nakshi kantha running stitch, alpona/jamdani line patterns, shapla (water lily) — all inline SVG, low contrast, never behind text, at most one or two motif families per page. Calm, trustworthy, distinctive-not-kitsch civic identity.

## Evidence on Hand

The official challenge brief (challenge.gov.bd) with pinned strings, terminology, colors, and requirements; bdris.gov.bd and everify.bdris.gov.bd as service/terminology references only. No product screenshots, no user research, no analytics. Future work must not fabricate testimonials, statistics, or official claims.

## Product Principles

1. Bengali-first: every default state reads as native government-service Bengali; English is a complete counterpart, never a leftover.
2. Clarity over density: one obvious next action per screen, plain-language copy saying what to do, what documents, how long.
3. Accessible by construction: WCAG 2.2 AA, status never by color alone, keyboard and screen-reader complete.
4. Editable by design: every visual is live text, vector, or Auto-Layout-friendly flex/grid so Figma import yields real layers.
5. Distinctly Bangladeshi, never at the cost of legibility: motifs live in margins, dividers, and empty space.

## Accessibility & Inclusion

WCAG 2.2 AA required by the challenge: skip link, visible focus ≥3:1, labeled inputs with `aria-describedby` hints, `aria-live` status, `aria-current="step"`, focus trap + Esc in overlays, high-contrast theme, 100%/125% text scale, `prefers-reduced-motion`, no information by color alone, ≥44px targets.
