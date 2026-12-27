# Homepage visual and playback verification

Started 2026-09-14; completed 2026-09-16.

## Scope

- Preserve the existing headline, description, career labels and original Earth footage.
- Use the previously approved transparent headline artwork with a semantic heading and live-text failure fallback.
- Establish a two-column desktop composition and independent narrow-screen spacing.
- Replace the external 13,998,026-byte 4K background with local, silent, fast-start H.264 variants.

## Media

| Asset | Bytes | Notes |
| --- | ---: | --- |
| Desktop Earth | 573838 | 1274 x 720, 24 fps, H.264 Main |
| Mobile Earth | 228354 | 800 x 452, 24 fps, H.264 Baseline |
| Earth poster | 40485 | Same footage, remains visible if playback is unavailable |
| Transparent title | 92548 | Existing artwork converted to WebP; letterforms unchanged |

No WebGL, GSAP, new scroll listeners or runtime dependencies were introduced. Playback pauses outside the viewport and while the document is hidden. Explicit user pauses persist across scrolling. Reduced-motion and save-data modes do not request video until the user starts playback.

## Checks

- `npm run lint`
- `npm run perf:check` (includes TypeScript and production build)
- `git diff --check`
- `scripts/verify-home-hero.cjs`: six viewport sizes, five failure/preference scenarios, media byte-range support, manual playback recovery and scroll playback behavior.
- Screenshots reviewed at desktop, tablet and mobile widths; title alpha bounds checked against its viewport.
- Existing in-app preview refreshed and inspected after loading.

Performance budgets passed: entry JavaScript gzip 122.2 KiB; lazy JavaScript 8.1 KiB; CSS 39.9 KiB. Media budgets now guard the four homepage assets.

## Reproduce

Start the local Vite preview on port 4173. Run the verification script with Playwright available to Node, or set `PLAYWRIGHT_MODULE` to the installed Playwright package path. `HERO_TEST_URL` and `CHROME_BIN` may override the URL and Chrome executable.

Results are in `results.json`; screenshots are stored alongside this report. Tests use Chromium mobile emulation and simulated playback failures, not a physical iPhone or WeChat. Actual low-power and embedded-browser autoplay policies still require device verification.
