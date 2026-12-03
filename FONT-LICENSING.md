# Axi Saans Font — Licensing & Production Build

## Current state
`public/fonts/SaansVF.woff2` is the **Displaay trial** variable font converted to WOFF2 for development/preview only.
It must be replaced with a **properly licensed production build** before any public/commercial deployment.

## Steps to obtain a licensed build

1. **Purchase a license** from Displaay (https://displaay.net/typeface/saans/) for the intended use (web, app, or desktop). Choose the weights/widths you need (Saans, Saans Mono, Saans Semi Mono).
2. **Download** the licensed font files (OTF/TTF/WOFF2) from your Displaay account.
3. **Place** the licensed source files in a working directory (e.g. `fonts-src/`).
4. **Convert to WOFF2** (if not already provided):
   - Install fonttools: `pip install fonttools brotli`
   - Run: `python3 scripts/convert-font.py <input.ttf> public/fonts/SaansVF.woff2`
   - For a variable font, a single WOFF2 is enough (font-weight range 100–900).
5. **Verify** in `src/index.css` that the `@font-face` src points at `/fonts/SaansVF.woff2`.
6. **Remove** the trial files (`SaansVF.ttf`, `SaansVF.woff2` trial) and any trial-only references.
7. **Confirm** licensing terms cover the deployed domains/environments (preview + production).

## Conversion helper
`scripts/convert-font.py` converts any TTF/OTF to WOFF2 using fonttools.

## Notes
- The `@font-face` declaration supports a WOFF2 primary with a TTF fallback. Keep the fallback only during migration; remove it once the licensed WOFF2 ships.
- Do not commit trial fonts to production builds.
