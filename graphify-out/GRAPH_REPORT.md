# Graph Report - a2i  (2026-12-11)

## Corpus Check
- 5 files · ~31,909 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: .css 3, (none) 1)

## Summary
- 73 nodes · 131 edges · 7 communities (6 shown, 1 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 2 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `da163d99`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- app.js
- Product
- DESIGN_NOTES — BDRIS citizen portal (a2i UI Design Challenge)
- t
- BDRIS — জন্ম ও মৃত্যু নিবন্ধন তথ্য ব্যবস্থা
- runVerify
- AGENTS.md

## God Nodes (most connected - your core abstractions)
1. `t()` - 13 edges
2. `Product` - 12 edges
3. `announce()` - 10 edges
4. `runVerify()` - 10 edges
5. `DESIGN_NOTES — BDRIS citizen portal (a2i UI Design Challenge)` - 10 edges
6. `BDRIS — জন্ম ও মৃত্যু নিবন্ধন তথ্য ব্যবস্থা` - 10 edges
7. `applyLang()` - 9 edges
8. `syncDynamic()` - 7 edges
9. `runStatus()` - 7 edges
10. `runLookup()` - 7 edges

## Surprising Connections (you probably didn't know these)
- `resetSettings()` --calls--> `t()`  [EXTRACTED]
  js/app.js → js/app.js  _Bridges community 3 → community 0_
- `resultBlock()` --calls--> `t()`  [EXTRACTED]
  js/app.js → js/app.js  _Bridges community 3 → community 5_
- `runLookup()` --calls--> `openLayerEl()`  [EXTRACTED]
  js/app.js → js/app.js  _Bridges community 0 → community 5_

## Import Cycles
- None detected.

## Communities (7 total, 1 thin omitted)

### Community 0 - "app.js"
Cohesion: 0.24
Nodes (14): applySetting(), boot(), closeLayer(), closeMenu(), focusables(), load(), loadSettings(), onLayerKey() (+6 more)

### Community 1 - "Product"
Cohesion: 0.15
Nodes (12): Accessibility & Inclusion, Brand Commitments, Capabilities and Constraints, Evidence on Hand, Operating Context, Platform, Positioning, Product (+4 more)

### Community 2 - "DESIGN_NOTES — BDRIS citizen portal (a2i UI Design Challenge)"
Cohesion: 0.18
Nodes (10): Color tokens (css/tokens.css → Figma Variables), Components (css/components.css), Copy rules, DESIGN_NOTES — BDRIS citizen portal (a2i UI Design Challenge), Interaction inventory (light by design), Mode and stance, Motif set and usage rules, Pages (+2 more)

### Community 3 - "t"
Cohesion: 0.35
Nodes (11): announce(), applyLang(), applyText(), attachedCount(), goToStep(), setKey(), setLang(), submitApplication() (+3 more)

### Community 4 - "BDRIS — জন্ম ও মৃত্যু নিবন্ধন তথ্য ব্যবস্থা"
Cohesion: 0.18
Nodes (10): BDRIS — জন্ম ও মৃত্যু নিবন্ধন তথ্য ব্যবস্থা, Figma-য় আমদানি · Figma import, PDF রপ্তানি · PDF export, অ্যাক্সেসিবিলিটি · Accessibility, ইন্টার‍্যাকশন · What works, চালানো · Run, ডকুমেন্ট · Docs, ধারণা ও সীমাবদ্ধতা · Assumptions & known gaps (+2 more)

### Community 5 - "runVerify"
Cohesion: 0.39
Nodes (9): clearFieldError(), esc(), fieldError(), resultBlock(), runLookup(), runStatus(), runVerify(), toBnDigits() (+1 more)

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Not enough signal to generate questions. This usually means the corpus has no AMBIGUOUS edges, no bridge nodes, no INFERRED relationships, and all communities are tightly cohesive. Add more files or run with --mode deep to extract richer edges._