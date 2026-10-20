# Impeccable detector review — 2026-10-20

## Changes

- `src/brand.css`: consolidated repeated near-duplicate colors into shared surface/text/state families, neutral borders into the existing line token, and nearby type sizes/radii into the documented scales. This includes mobile/compact hero sizing; the composition, copy, assets and interactions remain intact.
- `src/brand.css`: restored opaque `#000` stops in the mask-image declarations that had been changed to `#111820`. Masks are alpha geometry, not palette colors. Three mask declarations exist in the current tree; all three are restored.
- `DESIGN.md`: replaced the six-entry placeholder frontmatter with documented color families, role-based type steps from display through caption, the 9/10/11px decorative mini-UI family, and nine radius roles. Updated the Colors, Typography and Shapes prose to match the CSS and to name intentional exceptions.
- `.impeccable/design.json`: added matching color and typography metadata, corrected the draft-field placeholder and secondary-action snippets, and updated stale typography purposes.
- `.opencode-lab/design-detector-2026-10-20/run-detector.test.mjs`: now copies the previous `detector-after.json` to `detector-intermediate.json` before writing a fresh result, then prints only total, severity counts and per-antipattern counts with up to five examples.

## Current detector counts

- Original audit baseline: 321 findings (2 font warnings, 135 color, 156 font-size and 28 radius advisories). A lower count includes documenting intentional roles; it is not a count of fixed user-facing defects.
- `detector-intermediate.json` (before these documentation edits): 304 findings.
- Fresh run: **10 total** — 2 warning, 8 advisory.
  - `overused-font` | warning — 2 (Montserrat at the font-face and root stack).
  - `design-system-color` | advisory — 8: three `#000` mask stops plus five rgba overlays (`rgb(23 40 42 / 28%)`, `rgb(25 40 58 / 27%)`, `rgb(13 33 28 / 97%)`, `rgb(17 25 24 / 96%)`, `rgb(25 40 58 / 30%)`).

## Justified remaining rules

Montserrat is the approved brand face and is retained. `#000` in masks is alpha geometry. The five rgba values are photography scrims, translucent white chrome and soft shadow tint; they are material/state effects, not brand hues. No blanket ignores were added, and no black geometry was added to the palette.

## Checks

- `npm run check`: pass — 17 files checked, no fixes applied.
- `npm run build`: pass — `tsc --noEmit` and Vite build, 24 modules transformed.
- `node --test .opencode-lab/design-detector-2026-10-20/run-detector.test.mjs`: 1 test passed; detector reported 10 findings.

## Limits

This implementation pass did not include browser acceptance. The subsequent results are recorded in `impeccable-final-audit-2026-10-20.md`. The task noted four changed mask declarations, but only three exist under `src/`. No unrelated CSS was rewritten.
