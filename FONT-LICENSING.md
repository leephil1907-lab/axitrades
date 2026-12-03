# Font — Plus Jakarta Sans (free, Google Fonts)

## Current state
The project uses **Plus Jakarta Sans** (weights 300–800) loaded from Google Fonts as the primary sans-serif font.
This replaces the earlier proprietary "Axi Saans" trial font (Displaay), which was personal-use only.

## Why the change
Axi Saans (Displaay) is a paid typeface. To avoid licensing restrictions and allow free commercial use, the font was swapped for Plus Jakarta Sans, a free geometric sans-serif available on Google Fonts that is visually close to Axi Saans.

## Where it's wired
- `index.html`: Google Fonts `<link>` for Plus Jakarta Sans + JetBrains Mono.
- `src/index.css`: `--font-sans` CSS variable.
- `tailwind.config.js`: `fontFamily.sans`.

## Reverting / upgrading later
If a licensed Axi Saans build is obtained later, follow the previous steps in git history (FONT-LICENSING.md prior version) to swap back. The `scripts/convert-font.py` helper remains available for WOFF2 conversion.
" instructions">
Updated to reflect Plus Jakarta Sans swap