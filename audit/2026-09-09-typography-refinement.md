# Homepage Typography Refinement

## Scope
- Preserve all headline/subtitle wording and the existing rotating Earth video.
- Use the OFL-licensed Smiley Sans 2.0.1 glyphs for a narrow, angular display system.
- Rename the subset to AFEE Display Subset; retain original attribution and license under public/fonts.
- Bundle the 7,464-byte WOFF2 through Vite, with a fingerprinted preload and a local fallback.
- Unify the hero, proof, leadership, PROJECT, and CONTACT heading hierarchy. Keep body text in the existing reading typeface.
- Remove section-wide opacity reveals from home projects/contact because they left readable content translucent at the anchor landing position.
- Balance subtitle wrapping; preserve transparent text backgrounds and reduced-motion behavior.

## Verification
- Browser viewport checks: 1440x900, 370x761, 320x740, 481x820.
- Hero text is complete and centered; no horizontal document overflow at these widths.
- Earth video has readyState 4 and is playing while the hero is visible.
- Core-case link, Contact navigation, QR dialog open/close, and return-to-home tested.
- Home image elements reported no failed loads; browser error log was empty.
- TypeScript/build, lint, git diff whitespace check, and performance budgets pass.
- Font fallback is implemented; physical iPhone/WeChat and blocked-font network conditions were not device-tested in this pass.

## Font Source
https://github.com/atelier-anchor/smiley-sans/releases/tag/v2.0.1

Rebuild with fonttools[woff] and scripts/subset-display-font.py using the official TTF. No runtime font library, GSAP, WebGL, or new scroll listener was added.
