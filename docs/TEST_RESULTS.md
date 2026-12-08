# Test results — 2026-12-08

## PASS (local code/structure only)
- `python tools/build.py`: generated 24 distinct HTML pages.
- `node tests/worlds.mjs`: all 24 registered scenes construct geometry, at least 2 ambient callbacks and at least 3 discovery hotspot definitions, finite transforms at sampled sequence states, deterministic reset, unique local slugs, 6 regions, process-runner pause/resume/reset/skip, and corresponding built HTML files.
- `python tools/posters.py`: 24 CPU-rendered static WebP posters from actual procedural geometry. Contact sheet manually inspected; initial sparse compositions improved with scene-specific detail. Not GPU/browser screenshots.

## BLOCKED / UNVERIFIED
- `python tests/browser.py`: Chromium 24/24 attempted routes returned `net::ERR_BLOCKED_BY_ADMINISTRATOR` on localhost; no browser rendering or screenshots claimed. `reports/browser-results.json` contains actual errors. Headless software graphics was intended but no page load was permitted.
- Direct route navigation in browser, actual animated visual process quality, pause/resume UI, pointer/touch, context loss recovery, browser history, no-JS rendering, accessibility and performance remain unverified. No measured FPS, LCP, INP, CLS or draw-call timings.
- All native CS-Cart interactions and staging compatibility unverified; no live writes performed.
- Visual gate not met: CPU views still resemble compact miniature environments rather than fully immersive large worlds; camera choreography, spatially anchored hotspots, process semantics, physically meaningful stages and product integration need substantial further work. Multiple samples can show changing transforms without proving the intended cause/effect chain.

Evidence: `reports/world-unit-results.json`, `reports/browser-results.json`, `reports/CPU-poster-contact-sheet.jpg`.
