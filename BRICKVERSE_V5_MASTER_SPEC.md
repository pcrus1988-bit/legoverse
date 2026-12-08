# MARK CENTER BRICKVERSE V5.0 — THE LIVING BRICK UNIVERSE

## Codex master development brief · authoritative project specification

**Mission:** Design, implement, test and package a complete, production-capable, interconnected real-time 3D brick-themed commerce universe for MARK CENTER. Do not deliver a concept, a single landing page, a carousel of dioramas, a camera-zoom demonstration or a mockup. Deliver the actual multi-page experience, its reusable engine and all 23 individually authored worlds.

**Creative line:** Ένα τουβλάκι. Άπειροι κόσμοι.

**Scope precedence:** This V5 brief supersedes V4, especially V4's restriction to six main environments and 23 entry points. Six regions are now organizational layers; the 23 collections are complete destination worlds. No previous prototype or lost Codex conversation is required. If existing code or assets are found, inventory and assess them before reuse; otherwise build from scratch. Do not claim to have inspected files that are not present.

## 1. Operating mandate

Act as one coordinated multidisciplinary development team: creative and art direction, game/environment design, procedural geometry, animation and simulation, Three.js/WebGL engineering, motion design, e-commerce UX, CS-Cart integration, accessibility, SEO, performance, security and QA.

Work autonomously within the local repository and preview environment. Make concrete implementation decisions, write code, run it, inspect rendered screens, test user journeys, fix defects, and package the output. Do not finish after creating a specification or scaffolding. When a capability is unavailable, choose a documented practical alternative; do not fabricate results. Never perform unauthorized production writes, deployments, catalogue mutations, credential access or destructive operations.

Before coding, establish persistent project documentation and a task matrix as described in section 15. Use checkpoints and reproducible commands so a completely new Codex session can continue from disk. If multiple agents are available, allocate independent work packages with a single integration owner; otherwise execute the same work sequentially. Do not claim agents or background work are running when they are not.

## 2. Retailer, brand and catalogue context

MARK CENTER (https://www.markcenter.gr/) is a Greek multibrand retailer with a physical store in Sparta, Greece, serving families, children, students, professionals, gift shoppers, collectors and adult builders. Its catalogue includes toys, books, school and office supplies, stationery, bags, educational and creative goods, gifts and technology. The e-commerce platform is CS-Cart with AB UniTheme2 and a customized MARK CENTER theme. The retailer identity includes orange #F28021, dark orange #D5670D, charcoal #231F20, white/light neutrals and Open Sans/Arial.

BRICKVERSE is an original MARK CENTER retail experience, not a LEGO-operated store, not an official game, and not a claim of partnership or endorsement. Use retailer-approved logos and imagery only for accurate collection identification. Do not recreate proprietary game maps, film characters, distinctive protected models, or official set geometry without permission; generic original interlocking-brick constructions can express each theme. Maintain a source/license manifest and mark unknown rights for review. Do not scrape or redistribute proprietary 3D assets or textures. No unauthorized music or sound effects.

The V4 reference named `MARK_CENTER_LEGO_LANDING_V3_NEW_STRUCTURE(1).html`. It may no longer be present. If present, read it fully, extract all assets and actual links, and preserve its functional series directory, interest filters, accent-insensitive search, shopping guide, existing imagery and fallback destinations. If absent, reconstruct from the 23-series registry below and mark any unknown paths/mappings unverified. Do not block development on the missing file.

## 3. Universe architecture and route contract

Create a connected hierarchy:

- **Universe hub:** `brands/lego` (illustrative path; resolve actual canonical URL). A continuously living brick universe, with a central transport/construction hub and six discoverable regions.
- **Six regions:** Creative, City, Engineering, Adventure, Magic, Gaming. Region selection, map exploration, themed transitions and cross-world discovery are useful navigation layers, not a replacement for individual worlds. Region views may be in-page states or additional pages where appropriate; do not invent public routes.
- **23 individual destination worlds:** e.g. `brands/lego/city`, `brands/lego/technic`, `brands/lego/minecraft`. These are examples of the intended site structure, not verified live endpoints. Each series has a complete independent experience, route identity, content and shopping actions. Direct loads, deep links, reloads and browser back/forward must work.
- **Commerce layer:** actual CS-Cart brand and category catalogue, native products, filters, stock, price, sorting, pagination, cart and checkout. Integrate the world into the relevant category page rather than replacing commerce with a game. On listing pages where theme integration is feasible, continue visual storytelling through the catalogue sections; retain native grid and controls. Product detail and checkout remain native unless separately authorized. No custom transaction pipeline.

Build one shared runtime and collection registry with lazy-loaded, individually authored world modules. Do not build 23 copies of the renderer or 23 different frameworks. A world is not a recolor of a common scene. Each has a distinct spatial layout, geometry, interactions, process simulation and narrative flow. Use common low-level primitives, material libraries, input systems, state management, transition choreography and commerce components. Make the 24th and later collections easy to add via modules and configuration.

Routing approach: support a standalone local multi-route preview plus production page-scoped mounting on verified CS-Cart URLs. Real anchor links are canonical and always functional. Where compatible with CS-Cart, optional enhanced navigation can prefetch the next scene and animate a portal or departure; do not intercept checkout, native filters, or other site navigation. Full page navigation is acceptable when necessary: preserve a small non-sensitive world/transition state in sessionStorage, animate a departure only within a bounded time and arrive with a matching scene; never fake a persistent canvas across documents. Restore history, focus, scroll and selection accurately. Do not create SEO duplicate pages or invent a production route simply to support SPA transitions. Keep direct access and skip links immediate.

## 4. Creative direction: a genuinely three-dimensional living universe

Develop and compare at least three creative approaches internally (e.g. macro tabletop universe, miniature transit-connected world, cinematic interactive construction atlas). Choose one coherent visual direction and document why. The preferred outcome combines the appeal of premium game environments, physical brick dioramas, cinematic scrollytelling and an accessible retail website. References for research, if available: LEGO.com, LEGO House, Into the Legoverse by KeySpecs, original real-time interactive websites and miniature dioramas. Study interaction techniques, not proprietary code or assets.

Use real WebGL geometry with perspective, correct occlusion, camera movement, plastic-like materials, bevels, studs, edge highlights, controlled reflections, convincing contact shadows and ambient lighting. A background video, parallax photograph, CSS cubes or static images alone cannot count as 3D. A polished static alternative is mandatory but does not replace the real-time experience on capable devices.

The hub should open with a brief, interruptible sequence: scattered bricks assemble into the central hub, structures unfold, transport and environmental activity starts, and the camera reveals six connected regions. User input and visible catalogue links must be available before it finishes. Provide a map/minimap, landmark labels, world list and search. Let users orbit or explore within designed safe camera bounds, follow a route, enter a portal or select a direct destination. World-to-world transitions should express travel, assembly, material changes and continuity, not only camera scaling. A transition should be interruptible and never delay commerce.

### 4.1 3D throughout the page

Each route should provide a cohesive journey: arrival → orientation and exploration → interactive themed processes → catalogue discovery → cross-world departure. Use one persistent scene/canvas while navigating sections of a given document, with a responsive camera director, spatial anchors and different camera shots. Implement scroll-linked scene progression where useful, with free exploration and skip controls; do not hijack native scrolling. Use DOM overlays anchored to world landmarks, meaningful transitions between sections, and themed 3D elements alongside product and editorial sections. The product grid, filters and controls stay usable and legible, with no forced camera travel to shop. Avoid competing canvases and excessive effects. On long listings or offscreen periods, switch to low-frequency or static rendering as needed. On unsupported devices, use equally coherent themed HTML and approved imagery/posters.

Every world must have meaningful foreground, middle ground and distant context; recognizable landmarks; original 3D scene composition; ambient activity that conveys life; an authored interactive process; understandable hotspots connected to catalogue discovery; distinct arrival and departure; responsive touch controls; an accessible fallback and per-world performance settings. Moving elements must do something meaningful: vehicles follow routes, machines assemble objects, gates open, mechanisms transmit motion, constructions change state. Arbitrary rotation, drifting particles and idle zoom are insufficient.

### 4.2 Process engine (mandatory)

Implement a reusable deterministic process runner, e.g. finite-state machines or declarative timelines with `idle`, `running`, `paused`, `complete`, `reset` and cancellation. Each sequence defines physical stages, object/actor transforms, dependencies, state changes, camera cues, relevant HTML labels and optional catalogue actions. Use time-step-aware movement, interpolation, easing, path/spline following, instancing and lightweight kinematic constraints where appropriate. Avoid heavy physics unless a clear visual/interaction benefit justifies it. Never claim scientific/engineering accuracy for stylized simulations.

Every one of 23 worlds must implement at least one multi-stage user-triggerable process with a visible cause/effect chain, minimum three distinct observable stages (not three camera angles of the same event). In addition, provide at least two meaningful ambient motion behaviors and at least three accessible catalogue/discovery hotspots per world. These are minimum quality gates, not the limit. Hotspots can link to verified category/feature filters, to actual collection listing, or to clearly labeled local discovery content; do not create fake catalogue filters. The process must be replayable or resettable, pauseable, skippable, and keyboard/touch accessible; expose a textual step summary. Build on a shared animation system, but author unique state sequences for each world. No required gameplay, achievements, points, timers, login or purchase friction. Optional sound muted by default with a persistent accessible mute control.

## 5. All 23 worlds — individual creative and functional briefs

The following inventory comes from the original V4 brief. Presence in the inventory does not imply current stock. Use original generic themed structures plus approved collection imagery/branding; all set-specific content, prices, ages and availability must come from verified data. Each process below is a mandatory creative direction; equivalent richer implementations may be chosen if documented and tested. Themes are not restrictions on who can enjoy a collection.

| # / Series (suggested local slug) | Individual environment and art direction | Signature interactive process (at least 3 stages) | Living motion and discovery anchors |
|---|---|---|---|
| 01 DUPLO (`duplo`) | Oversized, rounded colorful bricks; bright preschool play park; warm soft light; giant tactile shapes | Select colors → move big bricks into matching sockets → assemble a playful structure → reveal it in use | Toy train circuit, rolling shapes; large-brick play, first builds, age guidance |
| 02 Creator 3-in-1 (`creator-3-in-1`) | Inventor's transformation workshop with rotating bays and parts trays | Inspect a generic model → disassemble into organized pieces → choose a second or third configuration → reconstruct | Moving lift, parts conveyors; alternative builds, creative challenges, construction themes |
| 03 Classic (`classic`) | Open studio with rainbow sorting walls, construction tables and modular landscapes | Pick a palette → sort and snap bricks on a grid → build an original sculpture → display or reset it | Sorting chute, slowly growing communal builds; colors, free building, creative inspiration |
| 04 Botanicals (`botanicals`) | Sophisticated conservatory; dark botanical greens, delicate blooms, gallery lighting | Select a generic plant → assemble stems and leaves → open brick petals → arrange a bouquet or pot | Ventilation fans or gently shifting light, animated foliage; flowers, decor, gifts |
| 05 City (`city`) | Fully functioning miniature city: roads, rail, construction site, station, park, services | Dispatch a generic service vehicle → signals open its route → vehicle reaches destination → service action completes and returns | Train with stations, traffic with signals, crane cycles; transport, buildings, emergency/service themes |
| 06 Friends (`friends`) | Pastel neighborhood with gardens, cafe, community venues, cozy architecture | Select a community event → deliver supplies → unfold stalls and decorate the square → illuminate completed event | Local transport, fountains or shop shutters; everyday stories, animals, community interests |
| 07 Speed Champions (`speed-champions`) | Premium racing circuit, paddock, pit lane, night-race lighting option | Choose generic car livery → assemble/setup car in garage → pit service → timed-looking but untimed-for-user lap and finish | Pace cars, pit crew mechanisms and gantry lights; race cars, motorsport, vehicle builds |
| 08 Technic (`technic`) | Precision engineering factory with transparent cutaway workshop and crane yard | Assemble generic shaft/gears → engage transmission → drive linked pistons/axles → operate a crane or lift, with exploded view | Conveyor, independently visible gear chains; machinery, mechanisms, engineering challenge |
| 09 NINJAGO (`ninjago`) | Mountain training realm with mist, temple-like original architecture, bridges | Assemble stepping platforms → activate moving training obstacles → complete a choreographed path → open a gate | Waterwheel, lanterns and rotating platforms; adventure, dragons where verified, action builds |
| 10 Marvel (`marvel`) | Original comic-inspired futuristic metropolis, rooftop labs, dramatic lighting | Detect a generic energy outage → deploy repair module → reconnect power nodes → restore skyline lights | Skyline traffic, lab machines; hero collections, vehicles, buildings where verified |
| 11 Hidden Side (`hidden-side`) | Twilight town and mysterious workshop, warm/cool reveal lighting | Investigate clues at safe hotspots → activate generic detector → reveal hidden brick mechanisms → restore normal scene | Moving shutters, flickering lamps with no strobe; mystery, locations, archival collection status |
| 12 DC (`dc`) | Original nocturnal city with art-deco silhouettes, rooftop spotlights and garage | Activate city signal → assemble generic vehicle → travel through route → secure a gate and return | Moving monorail, searchlights; hero-themed builds, vehicles, city locations |
| 13 Jurassic World (`jurassic-world`) | Prehistoric expedition landscape with jungle canopy, research base and fossils | Prepare field station → send rover → uncover stylized fossil pieces → assemble a generic fossil display | Generic dinosaur silhouettes if original/licensed, moving rover and gates; dinosaurs, exploration, research |
| 14 Star Wars (`star-wars`) | Original spaceport on a desert/moon-like planet, starfield, hangar | Assemble generic spacecraft modules → refuel/check systems → hangar opens → launch and dock at orbital station | Cargo carts, orbiting generic craft; spacecraft, space locations, display builds |
| 15 Super Heroes (`super-heroes`) | Original heroic headquarters and modular rescue mission district, bold color accents | Select generic mission tool → assemble a rescue apparatus → deploy to clear an obstacle → restore access | Elevator platforms, moving skybridge; verified heroes, teams and action sets; distinguish from Marvel/DC via catalogue mapping |
| 16 One Piece (`one-piece`) | Original brick-built archipelago, ocean, pirate harbor and islands | Assemble generic sailing vessel → load cargo → navigate a route through islands → dock and reveal a discovery | Sailing ships, waves and harbor cranes; ships, adventure, verified characters |
| 17 Disney (`disney`) | Storybook gardens, fantasy architecture, scenic stages and pastel/gold accents | Select a story setting → assemble scenery → stage unfolds → lantern-lit finale | Carriages or moving decorative mechanisms, flowing water; stories, castles, verified characters |
| 18 Harry Potter (`harry-potter`) | Original enchanted academy-inspired landscape, towers, courtyard, library | Select generic ingredients → operate a magical mixing mechanism → activate hidden brick patterns → reveal a chamber/bridge | Moving staircases and lanterns; magic, school settings, verified characters |
| 19 Bluey (`bluey`) | Warm family neighborhood and play garden, simple playful proportions | Choose imaginative play → assemble backyard props → arrange a playful scenario → transform back into everyday garden | Swing, toy vehicle; family play, everyday settings, age guidance |
| 20 Gabby's Dollhouse (`gabbys-dollhouse`) | Oversized open-front multi-room playhouse, colorful themed rooms | Choose room → select decor pieces → furniture snaps into place → room activates and lights up | Elevator between rooms, moving toys; rooms, creative play, verified characters |
| 21 Minecraft (`minecraft`) | Original voxel-like brick terrain; biome-inspired zones, mines and building platforms, no copied maps or textures | Gather generic blocks → combine into a construction component → place blocks → reveal a functional structure | Day/night movement, mine carts; building, exploration, creatures where verified |
| 22 Fortnite (`fortnite`) | Original stylized adventure island with modular ramps and elevated platforms | Collect generic construction parts → assemble ramp/bridge → traverse route → expand lookout platform | Moving transport, platform lifts; construction, adventure, verified collections; no weapon combat simulation required |
| 23 Sonic the Hedgehog (`sonic-the-hedgehog`) | Original kinetic landscape with ramps, loops, bright vegetation and speed trails | Assemble track segments → activate spring or launch platform → generic runner/vehicle follows track → arrive at finish | Moving platforms, rotating mechanical obstacles; speed, gaming and verified characters |

### Six-region identity

Creative: expressive colors, tactile construction and playful exploration; City: warm everyday stories and functional traffic; Engineering: industrial precision and dynamic mechanics; Adventure: cinematic multi-climate settings and expeditions; Magic: fantasy, stories and atmosphere; Gaming: kinetic block landscapes and spatial challenges. A region can be visited as an overview but does not reduce its series to small cards. Explicitly separate Marvel/DC/Super Heroes where actual catalogue semantics overlap; do not duplicate or falsely assign products. Hidden Side and any archived/discontinued themes remain represented only with honest availability treatment, e.g. browse archive or unavailable state where verified. Do not introduce additional collections as currently available without evidence.

## 6. Shopping journeys and world-aware interfaces

Design the full user journey for parents, young visitors with guardians, collectors, gift shoppers, returning shoppers, and visitors who arrive directly on a series category. Prioritize intent: quick-shop path is always one action away, and the native search/cart remain accessible. Greek is the primary language; all UI labels and editorial copy must be natural Greek, not machine-translated filler. Include English collection names and configurable localization.

### Hub and all world pages

Provide a world selector with searchable directory, six region filters, 23 real anchor links, overview map, current location, back-to-universe and related-world links. A visitor can enter a world from an animated map, search, a normal URL, related world or catalogue breadcrumb. Make switching routes feel connected without a forced loading movie. Preserve search and discovery selection where appropriate. Show both 3D exploration and quick shopping mode; switching modes must preserve relevant context. Respect reduced motion and provide a permanent pause/skip/quality control.

Use the native catalogue with a themed semantic header, collection identity, 3D contextual scenes, product listings and filters. Contextual hotspots can reveal genuine catalogue links, optional real previews or editorial explanation. No essential information exclusively in a canvas; every hotspot has a real HTML button/link, visible focus, accessible name and keyboard equivalent. Show product facts only from verified data; if no secure data source, use generic editorial text and collection links. Do not render misleading placeholder product cards as live products. Preserve cart behavior and customer expectations. No mandatory game, scoring, gated catalogue, login, audio, or forced scene.

### Discovery assistant

Implement a local deterministic rules-driven assistant: «Βρες το LEGO που σου ταιριάζει». Ask optional age, interests, experience, challenge level, recipient, decorative/collectible versus creative, vehicles, favorite themes, and budget only if trustworthy price/filter data exists. Provide explanation and direct verified links. Verified per-product age takes precedence over collection recommendations; otherwise label collection-level guidance. Avoid gender restrictions, invented ages, prices, stock or recommendations. No paid AI service required. Offer quick results, edit answers, reset, and accessible interaction. Integrate assistant from every world with relevant preselection.

### Premium adult discovery

Use cinematic sophisticated treatment of verified adult-suitable products, Botanicals, Technic and other verified collections. Do not imply that all products in a collection are adult-only. Greek copy: «Η δημιουργικότητα δεν έχει ηλικία.» Link real catalogue filters when verified. Build contextual editorial panels and world views, not a fake separate category.

### Search and filters

Normalize Greek accents, case, punctuation, and configurable Greeklish synonyms (Τεχνικ/Technic, Νιντζαγκο/NINJAGO, αυτοκίνητα/vehicles, λουλούδια/Botanicals, δεινόσαυροι/Jurassic World). Use the registry and local discovery index; do not replace the site's full product search. Preserve actual price, category, stock, pagination, sorting and filter URL semantics. Distinguish collection discovery search from native catalogue search. Build keyboard-accessible empty states and useful no-match alternatives.

## 7. Data, routes and CS-Cart integration

The original verified-in-brief brand destination is `https://www.markcenter.gr/lego-el/`. Its current live status must still be checked in the implementation environment. V4 used search fallbacks such as `/index.php?dispatch=products.search&search_performed=Y&q=LEGO+Technic`. Feature 1391 was reserved for potential series variant mapping; the old categoryIds map was empty. Treat all identifiers and exact production routes as unverified until resolved from actual supplied exports, read-only API data or public links. Never invent IDs, variant IDs, stock, canonical paths or product data.

Create a single typed/versioned registry with unique stable ID, series name, Greek copy, region, local preview slug, aliases, visibility and archive status, logo/image assets, world module, process definitions, hotspot definitions, quality tiers, canonical URL, verified category ID, verified feature/variant IDs, source/evidence timestamp, fallback search link, mapping status and catalogue capabilities. Optional actual product adapter supports verified fields only. Build schema validation, route uniqueness, mapping verification and report of missing data. Fallback order: verified canonical category/collection URL → verified feature-filter destination → verified existing search link or clearly marked generated search fallback (test when possible). If the exact canonical route is unknown, the local preview still works; production link resolution must not present placeholder routes as live. Never assume `brands/lego/city` is literal until verified. Preserve the existing brand and product canonicals.

Integration strategy:

1. Inspect available CS-Cart version, theme/layout structure and category routing, any provided templates and assets. Use read-only access where explicitly supplied. Do not require credentials to develop a working standalone demo.
2. Provide isolated HTML content fragments/page-level mount instructions plus locally bundled CSS/JS and assets. Prefer a scoped page layout/block or dedicated controller only where necessary and justified. Do not inject a global index hook, replace core files, change global theme components or mutate product/category data. No production writes or direct deployment. Provide route-specific mapping and safe feature flags: master off, per-world off, static mode, quality limit.
3. Preserve Smarty syntax safely; use external JS/CSS rather than inline templates with complex braces. If an add-on is genuinely needed, make it opt-in, version-compatible, scoped and independently disableable, with minimal permissions and no install-time destructive SQL. Provide dry-run install validation and rollback. Do not ship an unnecessary risky global hook. Previous Smarty/template failures caused sitewide outages, so failure containment is mandatory.
4. Test native header, mega navigation, product search, filters, pagination, price, cart, mobile category drawer and accessibility in the available staging environment. If staging/CS-Cart access is absent, mark integration unverified, use a clearly labeled local test harness, and provide exact manual staging tests. Do not claim production-ready deployment verification without evidence.
5. Never expose API secrets in browser bundles, logs or repositories. No privileged browser API requests. Use native rendered product information or read-only approved server-side adapter for optional previews, with validation and sane timeouts. Escape data and use textContent/safe DOM APIs. Review dependency supply chain and license files. No third-party trackers or remote runtime dependencies by default.

## 8. Architecture and implementation quality

Prefer TypeScript, modular JS, locally bundled Three.js and a lightweight local build tool such as Vite. Verify compatible versions from available package manifests/docs and lock dependencies. Use WebGL2 on capable devices with a robust HTML/static fallback; optional additional rendering backends only if they improve a measured problem. No unnecessary heavy framework. No production Node process required. Use one app namespace/root (e.g. `#mc-brickverse`) and scope CSS, events and lifecycle. Support multiple initializations/teardown without duplicate renderers/listeners. No global resets, global keyboard hijacks or interference with theme.

Suggested repository structure (adapt after inspection, document changes):

```text
AGENTS.md
BRICKVERSE_V5_MASTER_SPEC.md
docs/{architecture,decisions,progress,world-matrix,route-map,testing,installation,rollback,assets}.md
src/engine/{renderer,scene-manager,camera-director,input,quality,clock,process-runner,resources,hotspots,navigation}/
src/geometry/{brick-kit,buildings,vehicles,terrain,mechanisms}/
src/worlds/hub/
src/worlds/<23 independently authored modules>/
src/catalog/{registry,aliases,route-resolver,adapter,validation}/
src/ui/{map,world-selector,assistant,commerce,settings,accessibility}/
src/styles/
public/assets/{shared,worlds,posters,approved-brand}/
preview/
integration/cs-cart/
tests/{unit,integration,e2e,visual,performance}/
reports/
dist/
```

World module contract should expose scene construction, assets/dependencies, initial and entry/exit camera shots, spatial anchors, process descriptors, ambient update, interaction handlers, fallback content, quality adjustments and cleanup. Shared renderer owns scheduling, resize, quality adaptation, visibility, context handling and teardown. Resource manager owns ref counts, cache limits, prefetch cancellation and disposal of geometries, materials, textures, render targets, controls and listeners. Scene manager owns transition tokens to prevent stale asynchronous results or double mounts. Use no GPU readbacks or per-frame allocations without justification. Lazy imports per world; load current world, shared assets and only necessary likely next assets. Do not load all 23 scenes on startup or keep all 23 resident. Use deterministic seeded generation for testable geometry and screenshots. Implement collision/placement checks for brick assembly; use grid snapping and clear object grouping. Ensure relative base paths work on CS-Cart subdirectories and previews.

### Visual asset policy

Original reference assets may include `/images/companies/1/markcenter/brands/lego/` (logo.png, hero-family.png, city.png, friends.png, creator.png, technic.png, classic.png), and series logo folders `/images/companies/1/markcenter/brands/lego_playmobil_worlds/01_official_candidates/LEGO/` and `/images/companies/1/markcenter/brands/lego_playmobil_worlds/02_archival_candidates/LEGO/`. Verify before use; 'candidates' does not mean licensed. Prefer original procedural geometry, instanced studs/bricks, shared texture atlases, GLB/glTF with justified compression, LODs, baked lighting where useful and original static posters derived from actual scenes. No runtime dependence on unverified remote images. Record every new and reused asset with source, local and server path, bytes, dimensions/geometry metrics, author/license, rights status, placement and optimization. Unknown rights require retailer review before public deployment. Provide asset manifest in JSON/CSV and Excel where feasible.

### Art direction acceptance

No generic Bootstrap layouts, endless identical cards, excessive rounding, gradients/glassmorphism without purpose, emoji decor, or cheap CSS-only pseudo-3D. Premium composition, depth, typography and visual hierarchy. Make each world recognizable without its logo or palette alone. Render beautiful still frames as well as motion. Use camera depth and environmental storytelling with restrained UI chrome. Retain MARK CENTER identity and legibility. Iterate on actual browser screenshots, not only source code. Capture and compare all worlds at consistent quality; fix visually weak worlds rather than reskinning them.

## 9. Responsive experience and accessibility

Design desktop, tablet and mobile separately. Mobile starts with semantic content and a lightweight scene; provide touch-friendly 3D hotspots, optional orbit gestures in explicitly interactive regions, no scroll trapping, pinch/browser zoom compatibility, orientation recovery, comfortable tap targets, safe-area spacing and immediate quick-shop access. Do not cover the CS-Cart mobile header, category drawer, search, cart or consent UI. Show readable information outside the canvas, avoid fixed overlays that block products, and preserve native vertical scrolling. On mobile, use lower LODs, reduced visible distance, lower shadow resolution and a deliberate camera path; it must still be a meaningful 3D world where supported, not just a desktop scene scaled down.

Target WCAG 2.2 AA and verify with automated and manual checks. Essential content, collection navigation and commerce controls must be semantic HTML even if JS/WebGL is disabled. Provide proper heading hierarchy, breadcrumb, focus management on route/state changes, skip links, labels, accessible names, screen-reader status updates, non-color-only cues, contrast, keyboard navigation and a textual process description. Every interaction has equivalent keyboard/touch controls and no time-limited success requirement. Respect prefers-reduced-motion initially and on change; reduced mode uses stable views, short fades or instant navigation, no camera swoops or continuous background animation. Pause all decorative motion at user request. Avoid flashes/strobe, disorienting movement, autoplay sound, heavy parallax and focus traps. Do not claim WCAG conformance solely from an automated score.

SEO: meaningful Greek titles, descriptions, headings and server-visible collection links on each verified canonical route. Preserve CS-Cart canonical tags, breadcrumbs, existing structured data and indexing settings. Any new structured data must be valid and backed by real catalogue information; avoid duplicate product schema. No separate indexable demo routes, fake products or new indexed filter URLs by default. Local preview can use its own route paths but clearly separate them from live URLs. Verify crawler-friendly HTML and no-JS navigation.

## 10. Performance budgets and resource limits

The experience must scale from one world to 23 without loading them all. Prefer immediate HTML/CSS and first-screen poster with a lightweight boot loader; defer 3D until after first paint/visibility or visitor opt-in when constrained. Cache shared assets with versioned filenames and explicit invalidation. Support adaptive quality (low/medium/high/auto plus static), device pixel ratio caps, instanced and merged geometry, texture atlas reuse, frustum culling, LODs, shadow limits, simplified ambient animation, render-on-demand for inactive scenes, fixed/delta-capped time steps, page-visibility pause and offscreen suspension. Do not perform continuous rendering of an offscreen canvas or load unrelated worlds. Context-loss should recover cleanly where possible, otherwise expose fallback and optional manual retry; handle fetch and asset errors with fallback. Cancel obsolete transitions and asset requests; maintain bounded cache and dispose resources on unmount. If WebGL fails, all commercial functionality still works.

Initial targets (engineering goals, not promised metrics):

| Metric | Target / measurement |
|---|---|
| LCP | <2.5 s under documented representative conditions; measure native commerce baseline and enhanced page where staging is available |
| INP | <200 ms field target; report actual field data only if available, otherwise clearly label lab interaction/long-task proxies |
| CLS | <0.1; reserve scene and image dimensions |
| Frame rate | ~60 FPS desktop and at least 30 FPS on supported representative mobile hardware; measure frame time distribution and dropped frames, note hardware/emulation limits |
| Initial incremental transfer | Aim <=800 KB compressed before optional 3D assets, including boot code and first poster; explicitly itemize what is counted |
| First active world | Establish measured per-tier asset budgets during prototype; starting targets <=2 MB compressed mobile / <=4 MB desktop additional world payload, with justified exceptions |
| GPU scene | Starting target <=120 draw calls mobile / <=250 desktop at typical camera positions, refine after profiling; monitor geometry, textures and render targets |
| Switching | Visible feedback immediately; no blocked commerce, stale scene or unbounded load; report measured cold/warm times |
| Stability | Repeat 20 cross-world navigations, check renderer count, listener count and resource trends; no growing leak or unhandled errors |

Measure in browser; record hardware, browser, viewport, network/CPU throttling, cold/warm cache, quality tier, scene, repetitions and actual numbers. Compare normal mode and static fallback. Prioritize smoothness and maintainability over ornamental complexity. If limits are missed, optimize, retest and document tradeoffs, not fabricated green status. Do not claim real-device or field metrics from an emulator or synthetic test. Core commerce must never be blocked by slow 3D or unavailable remote assets.

## 11. Testing and verification

Use actual browser automation (Playwright or available equivalent), unit tests, integration tests and screenshot review. Run builds and tests locally; use a reproducible HTTP preview rather than relying on file:// module loading. Fix observed defects and retain evidence. Never mark a test PASS merely because code exists. Separate implemented, tested, passed, blocked, unverified and failed statuses.

### Required test matrix

For the hub AND all 23 worlds: direct route load/reload, DOM content, scene renders with actual geometry, initial camera, free exploration, at least one multi-stage process (trigger, each stage observable, pause/resume, reset, skip, repeat), at least two ambient behaviors, minimum three discovery hotspots and their keyboard/touch equivalents, catalogue destination resolution, cross-world navigation, browser history, mobile layout, static/no-WebGL fallback, reduced-motion state, missing asset recovery and no uncaught console errors. Verify unique geometry/layout and process behavior per world; a generic implementation with new labels fails. Capture actual desktop/mobile screenshots for every destination (at minimum 48 screenshots across 24 routes), plus key stages of each process, hub map and quick-shopping/assistant views; capture short recordings where available to demonstrate movement. Review contact sheets for visual consistency and uniqueness. Save structured results with route IDs, environment, commands, actual result and evidence paths. Test viewport sizes including 360px, 390px, tablet and desktop; Chromium/Edge, Firefox and WebKit/Safari where actually available. Clearly label untested browsers/hardware.

Cross-cutting: Greek/English/Greeklish search, assistant rule correctness, genuine fallback links, registry completeness and duplicate route detection; invalid/archived mappings; no JS; no WebGL; context loss; slow network; visibility pause; rapid route switching; back/forward; concurrent asset requests; orientation and resize; keyboard-only and screen reader checks where available; contrast; pause/reduced motion; no audio without consent; accessibility scans; dependency audit; injection-safe data handling; asset licenses; bundle size; GPU/resource trends; repeated mount/unmount. Test native CS-Cart header, cart, listings, filters, sorting, pagination, product links and mobile controls on staging if available. If absent, local simulation is NOT a production compatibility test. Live site checks must be read-only and modest in rate; no mass requests or unauthorized authentication. Distinguish broken/unverified URLs from verified canonical destinations.

## 12. Delivery and installation

Deliver a single versioned ZIP `MARK_CENTER_BRICKVERSE_V5_<version>.zip` with full source and optimized build. Include:

- A working local multi-page preview of hub + all 23 worlds with route list, functional animated processes, quick shopping and fallback views; one-command setup/build/test and Windows-friendly launcher (e.g. `.bat` or PowerShell with a documented alternative), with clear prerequisites and port. No dependency on a paid API or production credentials.
- Production static bundles and all distributable assets/dependency licenses, CS-Cart page-specific HTML fragments/mount adapter, root and per-world installation mapping. Prefer a simple common runtime rather than 24 independently bundled renderers. No production Node process required. Include a safe optional add-on only if needed and verified; no global Smarty hooks.
- Editable source modules, configs, registry, route map including verification status/evidence, per-world descriptions, process definitions, Greek copy, test code, package lock, build scripts and architecture/extension guide.
- Asset inventory (JSON/CSV and Excel when supported) with names, purpose, source, source URL where applicable, local and server path, file size, dimensions/mesh details, license and approval status. Never include third-party assets without redistribution permission. Include original generated geometry and posters.
- Desktop/mobile and process screenshots, recordings when supported, visual review summary, route/hotspot/interaction coverage matrix, accessibility, performance, security and compatibility report, actual errors and known limitations.
- Step-by-step staging installation, dependencies, exact files/paths and backups, feature flag instructions, smoke test checklist, integration verification, and rollback (remove/disable page-specific mount, restore previous HTML/layout, clear cache only as authorized/required, verify normal pages). Rollback must not depend on working 3D. Do not supply fake install IDs or require unsafe broad permission changes.
- `README.md`, `AGENTS.md`, `docs/PROGRESS.md`, decision log and next actions, ensuring another developer/Codex conversation can resume from source. Include a release manifest with build version, date, git revision if available, checksums and test results. Never package API keys, `.env` secrets, private logs, node_modules unless an explicitly justified offline bundle is requested, or unrelated files.

Distinguish local-complete, staging-verified and release-approved. Missing actual site templates, route exports, approved art, or staging credentials may block production verification, but do not prevent implementing and testing all 24 local experiences. The final handoff must state exact blockers, what works locally, and what must be verified before public deployment.

## 13. Implementation plan — execute, do not merely describe

Work in vertical slices with quality gates, keeping the entire scope tracked. Do not allow the first polished world to become the final deliverable. At each gate, update disk records and test before proceeding. Use parallel agents only if available and safe; assign separate world modules/branches to avoid conflicts; shared architecture changes owned by integrator.

1. **Foundation and discovery:** inventory repository and assets, inspect any source HTML, resolve what is verifiable, establish registry with all 23 entries, route manifest and acceptance matrix, creative concept choice, risk register, preview architecture and build commands. Establish durable checkpoints immediately.
2. **Engine vertical slice:** implement hub and two or three deliberately different worlds (e.g. City traffic, Technic mechanism, Botanicals growth/assembly), with real WebGL, route transitions, process engine, catalogue links, HTML fallback, keyboard/touch support and measured budgets. Iterate on actual rendered visuals. Validate shared primitives/engine before authoring remaining worlds. A slice is a checkpoint, not completion.
3. **Full world production:** complete all six regions and all 23 modules with authored geometry, lighting, meaningful ambient actions, interactive multi-stage processes, hotspots, routes, copy and static alternative. Integrate themed in-page journey and repeatable world-specific tests. Review each world independently. Keep per-world acceptance matrix; prioritize missing worlds, not endless embellishment of the hub.
4. **Commerce and continuity:** implement world-aware directory, assistant, quick shopping, related-world navigation, route handling, verified integration adapters, native commerce continuity and adult discovery. Verify exact category/feature links where data is available. Preserve retailer trust and SEO.
5. **Art/UX quality pass:** review screenshot grids and recordings, improve geometry silhouette, materials, lighting, animations, camera language, typography, mobile usability, transitions and per-world distinction. Test process comprehension. Compare each page against the creative brief; remove generic UI patterns. Optimize memory and performance.
6. **Hardening and integration:** run full test matrix, address defects, check security and licensing, document missing external inputs, validate on staging if authorized. Repeat benchmarks and no-WebGL tests. Ensure safe, isolated mounting and rollback.
7. **Packaging and handoff:** create release ZIP, evidence, manifests, docs and truthful final summary. Include actual paths to working files and reproducible commands. Do not declare complete if acceptance gates are missed. If execution limits interrupt a session, persist exact progress and next executable step rather than inventing completion or abandoning the remaining worlds.

## 14. Definition of done — release gates

These gates are mandatory; document PASS/FAIL/BLOCKED with evidence rather than adjectives.

- **Coverage:** exactly 23 initial configured series plus hub are implemented; each direct route loads locally and independently; six regions group the series accurately; all 23 have genuinely distinct scene topology and art direction, not reskins.
- **Depth:** each world has real 3D foreground/midground/background, spatial navigation, at least one distinct interactive multi-stage process (>=3 observable stages), >=2 ambient motion behaviors, >=3 accessible hotspots, meaningful arrival/departure and themed commerce journey beyond hero. Hub has a living interconnected map and assembly intro. No world is only a logo, static image, zoom or empty scaffold. Across 23 worlds, minimum 23 signature processes, 46 ambient behaviors and 69 hotspots are accounted for in tests; counts alone are insufficient without visual quality.
- **Journey:** explore hub → choose a region → enter a world → operate its process → browse actual or verified catalogue destinations → move to another world, all with real anchors and accessible quick-shop escape. Direct entry into City, Technic and all remaining categories works without visiting hub. History/reload preserves correct route. Native commerce is not broken or replaced.
- **Graceful failure:** no JS/no WebGL, missing assets, low quality, context loss and reduced motion remain useful. Focus, touch and keyboard work; no forced gameplay, scroll trap or intro.
- **Engineering:** shared modular runtime, lazy world loading, resource cleanup, deterministic process state, validated registry, no secret exposure, no sitewide integration risks, no false catalogue claims. Performance results recorded and optimized. Actual staging compatibility is a separate release requirement, not assumed from local tests.
- **Visual quality:** all worlds individually reviewed on desktop/mobile and improved; process animations are clear and purposeful; premium retail aesthetic with recognizable MARK CENTER identity. Evidence exists in screenshots and tests.
- **Delivery:** full source, optimized build, working local preview, manifests, real test results, integration instructions, rollback and resumable documentation; versioned ZIP exists. Unverified routes, asset licenses and staging blockers are clearly flagged. No public deployment until retailer approval.

## 15. Persistent project state and recovery (non-negotiable)

The previous Codex conversation and implementation were lost. Design the workflow so chat history is never the source of truth. At repository start create (or carefully merge with existing repository conventions):

- `AGENTS.md`: scope, commands, safety invariants, completion criteria, instruction precedence and recovery procedure.
- `docs/PROGRESS.md`: current release version, actual phase, completed work with evidence, in-progress work, blockers, known bugs, exact next task, commands and output paths, last successful build/test, current git revision if available.
- `docs/WORLD_MATRIX.csv` or `.md`: 24 rows including hub, columns for scene, process stages, ambient motion, hotspots, desktop, mobile, fallback, navigation, catalogue mapping, screenshots, test result, performance and unresolved defects. Start all statuses as NOT_STARTED/UNVERIFIED; update only with evidence.
- `docs/DECISIONS.md`: decision date, context, selected option, alternatives, constraints and rationale; record route/integration/architecture decisions and scope changes.
- `docs/ROUTE_MAP.md` or machine-readable manifest: preview slug, actual production destination (if verified), evidence, status, fallback, approval.
- `docs/TEST_RESULTS.md`, reports and screenshots: actual commands/results and dates, environment, test evidence, untested areas.

Persist these after every completed work package and before ending a session, including failures and work-in-progress state. Keep source under version control if the local repository allows it; make small recoverable commits only when authorized by the environment, never overwrite unrelated user changes or push without instruction. Never rely on ephemeral chat state. No secrets in docs or git. Do not create fake commits or claim backups that were not made. If a conversation disappears, the next Codex session must read AGENTS.md, this master spec, PROGRESS, WORLD_MATRIX, DECISIONS and git status/diff, run the documented health checks, and continue the first incomplete executable task without redesigning from scratch.

## Final directive

Build the world engine and the full universe, not a landing page with an animated map. Make every destination feel alive, make every animation serve a physical or narrative purpose, and keep genuine shopping one action away. Do not stop at a prototype, three exemplary worlds, a collection selector, a rendered image, or a planning report. Develop and validate the actual 23-world system. Keep working artifacts and evidence on disk as you go, and clearly distinguish implementation from staging verification and public release approval.
