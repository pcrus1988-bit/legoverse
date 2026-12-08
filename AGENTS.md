# MARK CENTER BRICKVERSE V5 — repository operating instructions

## Mission and source of truth
Read `BRICKVERSE_V5_MASTER_SPEC.md` in full before making changes. It supersedes V4. Build a living real-time 3D hub and 23 independently authored series worlds, organized into six regions, with meaningful interactive processes and safe catalogue integration. Do not reduce the scope to a landing page, six dioramas, zoom-only animations, recolored scenes or a partial prototype. Keep genuine commerce accessible immediately. Follow existing repository-level instructions; if this file conflicts with a pre-existing AGENTS.md, merge deliberately and retain applicable safety rules. Do not silently overwrite existing instructions.

## Resume procedure — mandatory on every new session
1. Inspect repository tree, git status/diff (if available), and existing instructions. Read master spec, `docs/PROGRESS.md`, `docs/WORLD_MATRIX.*`, `docs/DECISIONS.md`, route map and latest test report. If starting from empty repository, create these records before substantive work.
2. Identify what is actually implemented and verified; do not assume completion from prose alone. Run last documented health/build/test commands or establish commands if missing. Preserve unrelated changes. Record blockers.
3. Select the next incomplete work package in the world matrix; implement, run, visually inspect, test, fix and persist. Prioritize full world coverage and the release gates. Do not repeat completed work unnecessarily or redesign the engine without a recorded reason.
4. Use parallel work packages only if agents are truly available. Single integration owner controls shared engine and registry. Record actual completed results, not purported background progress.

## Non-negotiable engineering constraints
- All 23 individual world modules and hub must work locally, with direct routes, scene-specific 3D geometry, accessible navigation, themed commerce, meaningful moving elements and a user-triggerable multi-stage process per series (>=3 observable stages, >=2 ambient behaviors, >=3 accessible hotspots). Static fallback is mandatory. Do not mark generic reskins complete.
- One modular reusable engine, lazy load active world, bounded caches, deterministic processes, reduced motion and keyboard/touch controls. No forced intro, game, sound or scroll trap. Actual CS-Cart links and server-rendered commerce remain accessible.
- No production writes/deployment without explicit approval; no product/category changes; no core modifications or global Smarty hooks; no exposed API secrets, fake stock or invented category/feature IDs. Do not confuse preview slugs with verified production URLs. Preserve current native theme, search, filter, pagination, cart and checkout. Document missing mappings, approved assets and staging access.
- Use original or properly licensed assets; keep an asset manifest. Do not claim official LEGO operation or partnership. No proprietary model/map copying without permission. Do not ship unapproved asset licenses.
- Run and report real tests; never claim an untested result. Test all worlds, not just the hub. Record environments and evidence. A preview is not staging verification. Follow measured performance budgets and optimize failures.

## Commands and build
Establish and document actual install/dev/build/test/preview commands in README and PROGRESS once architecture is chosen. Prefer a reproducible locked Node/Vite toolchain for development and static production output. Provide a Windows-friendly launcher. No production Node requirement. Record actual commands rather than placeholders. Never run destructive cleanup on unrelated files or expose secrets in output.

## Checkpoints and handoff
After every work package and before ending the session, update `docs/PROGRESS.md` with completed tasks, exact paths, commands/results, current task, bugs/blockers, last working build, next executable task and git revision if available. Update `docs/WORLD_MATRIX.*`, decisions, route and asset manifests, and test reports. Keep evidence paths to actual screenshots and test outputs. Use small local commits only if authorized; never push or deploy without explicit instruction. Do not fabricate backups or commits.

World matrix statuses: NOT_STARTED, IN_PROGRESS, IMPLEMENTED, PASS, FAIL, BLOCKED, UNVERIFIED (use per-column statuses). A status PASS requires observed evidence. Start all 24 route rows as NOT_STARTED/UNVERIFIED. Do not mark a world finished until its scene, processes, interactions, mobile, accessibility/fallback, route and actual tests have been checked. Production mapping and staging verification remain separate gates.

## Completion
Follow master spec sections 12–15. Deliver versioned ZIP, full source/build, preview launcher, integration fragments, asset/route manifests, test evidence, screenshots, performance results, safe installation and rollback. Explicitly identify all remaining blockers and untested items. If the session ends early, persist progress rather than calling partial scope complete. The next session must be able to resume without chat history.

## Authorization clarification (2026-12-08)
The project owner explicitly authorizes routine commits and pushes to `pcrus1988-bit/legoverse` without separate prior approval. This does not authorize production website changes, deployment, secret exposure, or destructive/force pushes. The repository is public; do not commit private catalogue exports or sensitive operational details. If direct Git access is blocked, record the exact synchronized checkpoint and deliver a complete local archive.
