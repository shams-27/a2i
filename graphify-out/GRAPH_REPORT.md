# Graph Report - a2i  (2026-12-12)

## Corpus Check
- 5417 files · ~5,513,644 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 865 file(s) not represented in the graph (top: .patch 649, .xsd 78, .ttf 54)

## Summary
- 99 nodes · 156 edges · 12 communities (11 shown, 1 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 2 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `fddd6db9`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- boot
- Product
- DESIGN_NOTES — BDRIS citizen portal (a2i UI Design Challenge)
- t
- BDRIS — জন্ম ও মৃত্যু নিবন্ধন তথ্য ব্যবস্থা
- runVerify
- Project rules
- app.js
- t
- setMenuLabel
- runLookup

## God Nodes (most connected - your core abstractions)
1. `DESIGN_NOTES — BDRIS citizen portal (a2i UI Design Challenge)` - 16 edges
2. `Product` - 15 edges
3. `t()` - 13 edges
4. `BDRIS — জন্ম ও মৃত্যু নিবন্ধন তথ্য ব্যবস্থা` - 11 edges
5. `announce()` - 10 edges
6. `runVerify()` - 10 edges
7. `applyLang()` - 9 edges
8. `Project rules` - 7 edges
9. `syncDynamic()` - 7 edges
10. `runLookup()` - 7 edges

## Surprising Connections (you probably didn't know these)
- `loadSettings()` --calls--> `applySetting()`  [EXTRACTED]
  js/app.js → js/app.js  _Bridges community 7 → community 0_
- `boot()` --calls--> `applyLang()`  [EXTRACTED]
  js/app.js → js/app.js  _Bridges community 0 → community 8_
- `runLookup()` --calls--> `openLayerEl()`  [EXTRACTED]
  js/app.js → js/app.js  _Bridges community 0 → community 11_
- `resetSettings()` --calls--> `announce()`  [EXTRACTED]
  js/app.js → js/app.js  _Bridges community 7 → community 3_
- `resetSettings()` --calls--> `t()`  [EXTRACTED]
  js/app.js → js/app.js  _Bridges community 7 → community 8_

## Import Cycles
- None detected.

## Communities (12 total, 1 thin omitted)

### Community 0 - "boot"
Cohesion: 0.32
Nodes (8): boot(), closeLayer(), focusables(), load(), loadSettings(), onLayerKey(), openLayerEl(), setService()

### Community 1 - "Product"
Cohesion: 0.12
Nodes (15): Accessibility & Inclusion, Brand Commitments, Capabilities and Constraints, Data & Privacy, Evidence on Hand, Operating Context, Platform, Positioning (+7 more)

### Community 2 - "DESIGN_NOTES — BDRIS citizen portal (a2i UI Design Challenge)"
Cohesion: 0.12
Nodes (16): Bottom action bar rule (Frame 4), Color tokens (css/tokens.css → Figma Variables), Components (css/components.css), Copy rules, Definition of done (per frame), DESIGN_NOTES — BDRIS citizen portal (a2i UI Design Challenge), Interaction inventory (light by design), Mode and stance (+8 more)

### Community 3 - "t"
Cohesion: 0.47
Nodes (6): announce(), attachedCount(), goToStep(), setKey(), submitApplication(), syncDynamic()

### Community 4 - "BDRIS — জন্ম ও মৃত্যু নিবন্ধন তথ্য ব্যবস্থা"
Cohesion: 0.17
Nodes (11): BDRIS — জন্ম ও মৃত্যু নিবন্ধন তথ্য ব্যবস্থা, Figma-য় আমদানি · Figma import, PDF রপ্তানি · PDF export, অ্যাক্সেসিবিলিটি · Accessibility, ইন্টার‍্যাকশন · What works, চালানো · Run, ডেলিভারির আগে চেকলিস্ট · Pre-delivery checklist, ডকুমেন্ট · Docs (+3 more)

### Community 5 - "runVerify"
Cohesion: 0.60
Nodes (6): clearFieldError(), esc(), fieldError(), resultBlock(), runStatus(), runVerify()

### Community 6 - "Project rules"
Cohesion: 0.14
Nodes (13): Accessibility (WCAG 2.2 AA, non-negotiable), AGENTS.md — BDRIS citizen portal (a2i UI Design Challenge), Always, at the start of EVERY task, Before reporting a task done, Design system, Do NOT use for implementation (conflicts with project rules), Figma-import-friendly CSS (default state of the four frames), graphify (+5 more)

### Community 7 - "app.js"
Cohesion: 0.60
Nodes (3): applySetting(), resetSettings(), store()

### Community 8 - "t"
Cohesion: 0.60
Nodes (5): applyLang(), applyText(), setLang(), t(), toggleUpload()

### Community 10 - "setMenuLabel"
Cohesion: 0.67
Nodes (3): closeMenu(), setMenuLabel(), toggleMenu()

### Community 11 - "runLookup"
Cohesion: 0.67
Nodes (3): runLookup(), toBnDigits(), toEnDigits()

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Should `Product` be split into smaller, more focused modules?**
  _Cohesion score 0.125 - nodes in this community are weakly interconnected._
- **Should `DESIGN_NOTES — BDRIS citizen portal (a2i UI Design Challenge)` be split into smaller, more focused modules?**
  _Cohesion score 0.11764705882352941 - nodes in this community are weakly interconnected._
- **Should `Project rules` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._