# AGENTS.md — BDRIS citizen portal (a2i UI Design Challenge)

Read this file first. Load skills (see below). Then read `PRODUCT.md` (product truth) and `DESIGN_NOTES.md` (design contract) before changing any UI. If a request conflicts with them, flag it instead of silently breaking a rule.

## Skills (automatic, mandatory first step)

Many skills are installed. Use them without being asked.

### Always, at the start of EVERY task
1. Review the skills listed in the `skill` tool description before reading files, writing code, or answering.
2. Load `impeccable` (this project's design direction lives under `.impeccable/`) for any task that touches UI, layout, visuals, or copy.
3. In your first message, state in one line which skills you loaded (or "no matching skill"). No `skill(...)` call means the task was not started correctly.
4. Re-check the list when the task changes direction (layout → forms → review) and load newly relevant skills.
5. Pass this skills rule to every subagent prompt.
6. Do not skip this because a task looks small. Small changes are where design and accessibility rules get broken.

### Load by task (load all that apply; when in doubt, load)
| Task | Skills to load |
|---|---|
| New or changed page, section, component, visual hierarchy | `impeccable`, `frontend-design-direction`, `design-system`, `frontend-patterns`, `taste`, `taste-application` |
| Forms, stepper, overlays, drawer, tabs, focus, keyboard, contrast, text scale | `frontend-a11y`, `accessibility` (always together with the design skills above) |
| Polish, spacing, hover/focus feel | `make-interfaces-feel-better` (stay within DESIGN_NOTES.md and the Figma-import CSS rules) |
| Motion or transitions | `motion-foundations`, `motion-patterns` (respect `prefers-reduced-motion`; keep captured frames static) |
| Bengali copy, terminology, numerals, translation | `bengali-nlp`, `i18n-sync` (keep `bn`/`en` keys in parity) |
| Interactive prototype behavior (stepper, overlays, lookup, toggles) | `prototype`, `click-path-audit` |
| Visual or flow verification | `browser-qa`, `e2e-testing`, `verification-loop` |
| Reviewing a diff before reporting done | `code-review`, `delivery-gate`, `change-impact` |
| Codebase questions | `graphify` (see graphify rules below) |
| Docs edits (PRODUCT.md, DESIGN_NOTES.md, README) | `docs-governance` |
| Cleaning generic or AI-sounding copy | `unslop` |

### Do NOT use for implementation (conflicts with project rules)
- `react-*`, `vue-*`, `ui-to-vue`, `nextjs-*`, `nuxt4-*`, `angular-developer`, `vite-patterns`, `bun-runtime`: this project is static HTML/CSS/vanilla JS with no build step.
- `liquid-glass-design`: relies on `backdrop-filter` and blur, which break Figma import in the four frames.
- `motion-advanced`: no heavy or scroll-driven animation in the frames.
- Healthcare or HIPAA skills: not applicable (Bangladesh, fictional demo data); follow the privacy rules in DESIGN_NOTES.md instead.
- If a skill's advice conflicts with this file, `PRODUCT.md`, or `DESIGN_NOTES.md`: `DESIGN_NOTES.md` wins for tokens, `PRODUCT.md` wins for scope, and you state the conflict in your report.

## Project rules

### Stack and scope
- Static HTML + CSS + vanilla JS only. No build step, no framework, no bundler, no npm runtime dependencies.
- Four required frames (home desktop 1440, home mobile 390, birth application desktop 1440, birth application mobile 390) are the deliverable. Everything else (launcher, components sheet, `/states/`) is supporting.
- Do not call Figma MCP during the build. Figma import happens at the end, from the finished static site.

### Language and copy
- Bengali is the default (`<html lang="bn">`). English appears only through the `বাংলা | EN` toggle.
- Every user-facing string goes through `data-i18n` → `[bn, en]` in `js/app.js`. Never hardcode a string in one language only. No stray English in Bengali mode.
- Bengali numerals in Bengali mode, Latin digits in English mode. Inputs for IDs and phone numbers accept both digit systems.
- Use the exact strings and terminology pinned by the challenge brief. No lorem ipsum.
- Never invent fees, deadlines, legal rules, statistics, testimonials, or official claims. Mark any assumption in README "Assumptions".
- All sample data (certificate numbers, application numbers, notices, results) is fictional and must be treated as demo data.

### Design system
- Use only tokens from `css/tokens.css`. Components consume the semantic aliases (`--color-primary`, `--color-text`, `--color-border`, …), not raw palette values. Do not add new colors, fonts, or spacing values without updating `DESIGN_NOTES.md` first.
- Live text only (never text in images), inline SVG icons with `currentColor`, no icon fonts, no emoji icons.
- The only raster images allowed are the official `bd-logo-bengali.png` and `bd-logo-english.png`. Never create or alter a logo, flag, or emblem.
- Motifs follow the rules in `DESIGN_NOTES.md`: inline SVG, `aria-hidden="true"`, low contrast, never behind text, never a CSS background image, at most one or two families per page.

### Figma-import-friendly CSS (default state of the four frames)
- Flex/grid with explicit `gap`. No absolute positioning except tiny badges and corner motifs.
- No `position: fixed`, `backdrop-filter`, `mix-blend-mode`, `clip-path`, or pseudo-element generated content in the default state.
- Use `min-height`, never fixed heights, so 125% text and the longer language never clip.
- Every component carries `data-frame` / `data-section` / `data-component` attributes so layers import with meaningful names.

### Accessibility (WCAG 2.2 AA, non-negotiable)
- Body text ≥ 17px, Bengali line-height ≥ 1.65, no text below 14px, touch targets ≥ 44px (mobile primary 48px).
- Text contrast ≥ 4.5:1; UI component boundaries (input borders, focus ring) ≥ 3:1. Status is always icon + text + color.
- Skip link, visible focus, labelled inputs with `aria-describedby`, `aria-live` status, `aria-current="step"`, focus trap + Esc in overlays, `prefers-reduced-motion`.
- All persisted state uses `localStorage` inside `try/catch` and must render correctly when storage is empty or unavailable.

### Before reporting a task done
1. Check 1440px and 390px frames, `[data-theme="contrast"]`, `[data-text-scale="125"]`, and the English toggle.
2. Keyboard-only pass through stepper, overlays, drawer, and language toggle.
3. No console errors, no missing i18n keys, no horizontal scroll at 390px.
4. Report what changed, what you verified, and anything you could not verify.

## graphify

This project has a knowledge graph at graphify-out/ with god nodes, community structure, and cross-file relationships.

When the user types `/graphify`, use the installed graphify skill or instructions before doing anything else.

Rules:
- When graphify-out/graph.json exists, run `graphify query "<question>"` before your first grep, search or source-file read for a codebase question, and put this rule in every subagent prompt that explores code. Read raw files only for lines the graph or an earlier read already located. Use `graphify path "<A>" "<B>"` for relationships and `graphify explain "<concept>"` for focused concepts. When the answer is under a Markdown heading, `graphify section "<heading>"` prints that section's text, so the .md need not be opened. These return a scoped subgraph, usually much smaller than GRAPH_REPORT.md or raw grep output.
- Dirty graphify-out/ files are expected after hooks or incremental updates; dirty graph files are not a reason to skip graphify. Only skip graphify if the task is about stale or incorrect graph output, or the user explicitly says not to use it.
- If graphify-out/wiki/index.md exists, use it for broad navigation instead of raw source browsing.
- Read graphify-out/GRAPH_REPORT.md only for broad architecture review or when query/path/explain do not surface enough context.
- After modifying code, run `graphify update .` to keep the graph current (AST-only, no API cost).
- A committed graphify-out/graph.json is rewritten whole on every build, so a large diff to it in a pull request is expected. Do not flag it as churn or suggest skipping the graph rebuild or its hooks.
