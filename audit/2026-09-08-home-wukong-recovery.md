# Homepage and Wukong Recovery

Date: 2026-09-08

## Root Cause

- The interrupted change imported `home-refinement.css` and `wukong-vision.css` before either file existed. Vite could not resolve the imports.
- The new inspection prototype referenced a removed `BoxSymbol` component, which would fail on the Wukong route.
- Both issues are repaired. The build now runs `tsc --noEmit` before Vite so undefined components fail before deployment.

## Completed Scope

- Completed responsive, live-text home typography. Text has no rectangular image background or cropping frame.
- Kept the existing Earth video source and visual treatment. A subsequent performance sweep added offscreen/background pause and visible-page resume to its playback component.
- Completed Wukong problem analysis, interaction flow, design-system rules, five interactive screens and validation plan.
- Preserved the original AR images in an expandable archive. Vision Pro work is explicitly a concept extension with illustrative data, not a shipped or user-validated product.
- Corrected light-theme metadata contrast and 320 px navigation overlap.
- Corrected tracking recovery to retain the current step and hide untrusted spatial annotations.

## Verification

- `npm run lint`: passed.
- `npx tsc --noEmit`: passed.
- `npm run perf:check`: passed, including production build.
- `git diff --check`: passed.
- Local preview at port 4173 returned HTTP 200.
- Browser screenshots reviewed at 1440 x 900, 768 x 1024 and 370 x 761. Additional 320 x 740 title and navigation geometry checked.
- Desktop and mobile-emulated Earth video reported readyState 4 and paused false. This is not a physical iPhone or WeChat test.
- Home/project/case/resume navigation and contact modal tested.
- Prototype tested through task, device confirmation, required reading confirmation, annotation and report review.
- Tested offline draft, recognition failure/manual selection and spatial tracking recovery.
- No visible broken images in inspected home, Wukong and resume pages. No browser error logs in the inspected session.
- Entry JS gzip about 122 KB; lazy case JS about 8 KB; combined CSS about 39 KB. No new GSAP, WebGL or scroll listeners. Existing large case-archive media remains lazy-loaded; the requested Earth video remains the existing remote asset.

## Design and Asset Sources

- Apple spatial-input guidance: https://developer.apple.com/videos/play/wwdc2023/10073/
- Apple hover and target-space guidance: https://developer.apple.com/videos/play/wwdc2025/303/
- Apple Vision Pro product imagery: https://www.apple.com/apple-vision-pro/
- Typography and grid research: https://www.behance.net/gallery/250700599/PIXELVEGA-Design-Brand-System
- Hardware asset: `src/assets/optimized/vision-pro-hardware.jpg`, approximately 30 KB.
- Generated workshop: `src/assets/optimized/wukong-vision-workshop.jpg`, approximately 397 KB, lazy-loaded with the case.
- Generation brief: photorealistic neutral industrial CNC workshop at standing eye level, clear aisle at left, white and graphite machine at right, realistic ambient lighting, no people, logos, baked text or HUD. The separate HTML interface is rendered over this scene.
- Original generated image: `/Users/Zhuanz/.codex/generated_images/019f31a4-2fdb-7c62-9565-387afcc538fa/exec-5383f325-2204-4271-b5f5-54083ebbc842.png`.

## Boundaries

The Vision Pro interface is a browser prototype. No real eye tracking, device data, remote expert service or work-order submission is connected. Hardware suitability, API permissions and controlled-site use need separate validation before implementation.

## Continued Debugging

- Verified enterprise component iframe and its standalone asset library, including icon search, theme switching and illustration section navigation.
- Verified digital-twin core images and standalone prototype, Xiaomi scene switching, ADesign chapter routing and state changes, and the icon-library case image.
- Inspected browser error logs remained empty. No failed images were found in the inspected routes.
- Added native lazy loading and asynchronous decoding to all 152 asset-library images; files and visual contents are unchanged.
- Added an IntersectionObserver and visibility-change cleanup to the Earth video, with no new scroll listener. In an active browser document (`hidden: false`), the hero video was playing on screen, paused with its bottom at -1456 px after navigating to Projects, and resumed on return to the top.
- Re-ran lint, TypeScript, production build and performance budgets after these changes. Entry JS gzip: 121.8 KB; lazy JS gzip: 8.1 KB; CSS gzip: 39.0 KB.
