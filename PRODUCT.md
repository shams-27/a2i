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

Static site opened via `python3 -m http.server` or GitHub Pages; frames captured at fixed widths (1440px desktop, 390px mobile) and imported to Figma via html.to.design or Figma MCP as one frame per page. One 4-page PDF exported Frame 1→4. Light vanilla-JS interactivity only (stepper, overlays, text-size toggle, language toggle with localStorage).

## Capabilities and Constraints

- Four required frames: home desktop/mobile, birth-registration inner page desktop/mobile. Plus launcher `index.html`, component sheet, and static `/states/` pages (`home-english`, `birth-submitted` required).
- Bengali is the default language everywhere (`<html lang="bn">`); English only via the language switch — the `অ / a` button on desktop headers, the `বাংলা | EN` segmented toggle on mobile. Bengali numerals in Bengali mode; Latin in English mode.
- Auto-Layout-friendly CSS: flex/grid with explicit gaps, no absolute positioning (except tiny badges), no `backdrop-filter`/`mix-blend-mode`/`clip-path`/pseudo-element content/`position: fixed` in the four frames' default state.
- Live text only (never text in images), inline SVG icons, no icon fonts, no emoji icons. Sole raster exception: the challenge-supplied official logos `bd-logo-bengali.png` / `bd-logo-english.png`, used for the brand mark and footer mark.
- Body ≥17px, line-height ≥1.65 for Bengali; touch targets ≥44px (mobile primary 48px).
- No Figma MCP calls during the build. No lorem ipsum. No fake logos: the only logos are the official `bd-logo-*.png` files supplied with the brief.
- Decided facts: exact UI strings and terminology are pinned by the brief (see `DESIGN_NOTES.md`); hotline number ১৬১৫২ only — the brief supplied ৩৩৩ / ৯৯৯ / ১৬১৫২, but ৩৩৩ and ৯৯৯ were dropped as not relevant to this site (owner decision) and listed as an assumption in README.
- All sample data (certificate numbers, application numbers, notices, lookup results) is fictional demo data and is labelled as such; real-looking personal data is never used.
- Fees, deadlines (e.g., the 45-day window), and required documents come only from the brief or an official source; anything unverified is listed under README assumptions.

## Brand Commitments

Primary deep flag-green ≈ `#006A4E`, restrained flag-red ≈ `#F42A41` for small highlights only (never errors), warm amber for alerts/45-day window/active step. Noto Sans Bengali primary UI font, Inter Latin fallback, Space Grotesk on English pages. Motif set: nakshi kantha running stitch, alpona/jamdani line patterns, shapla (water lily) — all inline SVG, low contrast, never behind text, placed only in the footer (updated: footer-only motif rule). Calm, trustworthy, distinctive-not-kitsch civic identity.

## Evidence on Hand

The official challenge brief (challenge.gov.bd) with pinned strings, terminology, colors, and requirements; bdris.gov.bd and everify.bdris.gov.bd as service/terminology references only. No product screenshots, no user research, no analytics. Future work must not fabricate testimonials, statistics, or official claims.

## Product Principles

1. Bengali-first: every default state reads as native government-service Bengali; English is a complete counterpart, never a leftover.
2. Clarity over density: one obvious next action per screen, plain-language copy saying what to do, what documents, how long.
3. Accessible by construction: WCAG 2.2 AA, status never by color alone, keyboard and screen-reader complete.
4. Editable by design: every visual is live text, vector, or Auto-Layout-friendly flex/grid so Figma import yields real layers.
5. Distinctly Bangladeshi, never at the cost of legibility: motifs live only in the footer — its stitch divider, lattice band, and corner (updated: footer-only motif rule).
6. Respect the moment: birth is warm, death is restrained and compassionate, verification and correction are neutral and precise.
7. Honest by default: no invented fees, rules, statistics, or official claims; sample data is always labelled; public verification exposes minimal data.

## Accessibility & Inclusion

WCAG 2.2 AA required by the challenge: skip link, visible focus ≥3:1, labeled inputs with `aria-describedby` hints, `aria-live` status, `aria-current="step"`, focus trap + Esc in overlays, high-contrast theme, `prefers-reduced-motion`, no information by color alone, ≥44px targets.

## Success Criteria

A reviewer or first-time citizen can, without help:

1. Find how to start a birth application within one tap from the home screen (desktop and mobile).
2. See, on the first screen, which documents to bring and how long it takes.
3. Complete the 4-step birth application flow and reach a confirmation with an application number.
4. Check an application status and verify a 17-digit certificate (Bengali or Latin digits) and understand the result.
5. Switch language and contrast without losing their place or entered data.
6. Complete the same flows by keyboard only, and with 125% text scale, with no clipped content.

Delivery success: four frames import into Figma as editable layers with meaningful names, the 4-page PDF exports cleanly (Frame 1→4), and the view-only prototype link works.

## Tone by Service

Birth: warm and plain. Death: restrained, compassionate, factual, with one short condolence line at the start and no celebratory visuals. Correction, reprint, and verification: neutral and precise. Polite standard Bengali throughout.

## Data & Privacy

Birth and death records, especially children's data, are sensitive. The prototype collects nothing real. Public verification shows minimal data only; IDs and phone numbers are masked in summaries and never appear in URLs. A fake-agent warning and a "report suspected fake" path are part of the experience.
