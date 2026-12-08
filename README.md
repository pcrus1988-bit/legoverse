# MARK CENTER BRICKVERSE V5.0.1 — development checkpoint

Ένα τουβλάκι. Άπειροι κόσμοι.

This is a local executable 24-route development build, **not an approved production release**. See `docs/PROGRESS.md`, `docs/TEST_RESULTS.md`, and the world matrix before making changes.

## Windows preview
Extract the entire ZIP. Install Python 3 (with PATH enabled). Double-click `START_PREVIEW.bat`, or open a terminal in the project folder and run:

```powershell
python -m http.server 8765 --bind 127.0.0.1 --directory dist
```

Open http://127.0.0.1:8765/ in Chrome/Edge. The built `dist/` folder needs no npm download or paid API. All routes have independent HTML and real anchor links. `dist/city/`, `dist/technic/`, etc. are local routes. WebGL2 is necessary for live rendering, with CPU-generated static posters and catalogue links as fallbacks. Use the controls to rotate the camera, start, pause, replay or seek the sequence, and switch to static/quick shopping.

## Development
Python 3 and Node.js 22 (or a recent compatible Node version): `python tools/build.py`, `node tests/worlds.mjs`. Optional poster generation: install Pillow and NumPy, then `python tools/posters.py` and rebuild. Browser test: Python Playwright, Chromium; adjust browser executable path for your machine in `tests/browser.py`; run `python tests/browser.py`. The test environment blocked localhost in Chromium. Do not equate unit results with browser results.

## Project safety
All artwork is procedural and original, not official LEGO sets or licensed brand artwork. Public product/category data and destination mappings are not verified; collection search URLs are marked fallback. No live site changes. Read `integration/cs-cart/INSTALL.md` before attempting staging integration; deployment is not approved.

## Fresh GitHub clone
The repository stores editable source, not generated WebP posters or dist. After cloning, install Python dependencies `python -m pip install Pillow numpy`, then run `python tools/posters.py`, `python tools/build.py`, and `node tests/worlds.mjs`. The ZIP distribution includes generated assets already.
