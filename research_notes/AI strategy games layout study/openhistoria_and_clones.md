# OpenHistoria and Open-Source / Indie Clones of Pax Historia-Style LLM Grand Strategy Games

Research date: 2026-12-18. Method: GitHub search API (repo metadata), shallow clones of public repos via git (READMEs, `docs/`, source files read directly), web search. Note: direct `gh api repos/...` calls were blocked in this session, and the hosts `open-historia-landing.pages.dev` and `markusaw.itch.io` could not be resolved from this sandbox, so those pages were seen only through search-result snippets. Facts marked "repo" were read from the cloned source at the commit current on the date above.

## What exactly is OpenHistoria (and are there several projects by that name)?

### Takeaway
There are two GitHub projects named "Open Historia", both AGPL-3.0, both explicitly positioned as open-source alternatives to Pax Historia. The dominant one is **Open-Historia/open-historia** (about 201 stars, very active, version 2.5.5, website openhistoria.com, web + desktop + Android). The other is a smaller Next.js/MapLibre monorepo, **OpenHistoria/OpenHistoria** (about 11 stars, last push June 2026). Several downstream forks and add-ons exist.

### Cited Findings
- GitHub search for "pax historia" lists `Open-Historia/open-historia`, 201 stars, last push 2026-12-15, description "An open source alternative to Pax Historia". — [GitHub repo](https://github.com/Open-Historia/open-historia)
- README: "An open-source, better alternative to Pax Historia". It is "an independent, open-source project and is not affiliated with, endorsed, sponsored, approved, or authorized by Pax Historia." — [README](https://github.com/Open-Historia/open-historia)
- License: AGPL-3.0-or-later, "Copyright (C) 2026 Open Historia". Contributions go through a CLA that assigns copyright to the "Open Historia Organisation". Scenarios that are posted or shared are released under CC BY 4.0. — [README](https://github.com/Open-Historia/open-historia)
- Owner/maintainer: the code-signing section names [Arkniem](https://github.com/Arkniem) as owner, committer and approver. A README comment credits portions (install, Android app, hub and preset docs) to Nicholas Krol. — [README](https://github.com/Open-Historia/open-historia)
- Status badge says "early development". `package.json` version is 2.5.5. Since 2.5.0 the stable channel has shipped as numbered releases (2.5.0–2.5.3 on 2026-11-05/06). — repo `package.json`, `docs/delivery-and-deploy.md` ([repo](https://github.com/Open-Historia/open-historia))
- Community: Discord, plus subreddit r/OpenHistoria. — [README](https://github.com/Open-Historia/open-historia)
- Distribution:
  - Browser at openhistoria.com ("nothing to install"; saves live in the browser; bring your own AI key)
  - Desktop installers for Windows, macOS and Linux (Electron; Windows builds are signed through SignPath)
  - Android APK (Capacitor)
  - Self-hosted Node server
  - Source: [README](https://github.com/Open-Historia/open-historia)
- Second project: `OpenHistoria/OpenHistoria`, 11 stars, AGPL-3.0, last push 2026-06-28. Description: "A grand strategy sandbox game. Open source alternative to Pax Historia." — [GitHub](https://github.com/OpenHistoria/OpenHistoria)
- That repo's HUD component comment says it was "ported from the archived Open Historia". The monorepo also contains unrelated sibling engines: `seduction-engine`, `adventure-engine`, `detective-engine`, plus routes `/charm`, `/odyssey` and `/casefile`. It also has a GitHub Action that posts to X. — repo files `apps/web/components/hud/hud-shell.tsx`, `packages/*`, `.github/workflows/post-to-x.yml` ([GitHub](https://github.com/OpenHistoria/OpenHistoria))
- Downstream projects:
  - `fourtexec/FREEHISTORIA` (AGPL-3.0, pushed 2026-12-17): "free alternative of PaxHistoria based on OpenHistoria". It is a Russian-language game that reuses Open Historia's calendar and territorial-event handling and adds Cliopatria and Historical Basemaps borders for any start year. — [GitHub](https://github.com/fourtexec/FREEHISTORIA)
  - `YFmika-dot/oh-*` add-ons (Nov 2026, AGPL): living-world simulation, divine powers, map detail, life clock and avatar interaction "for OpenHistoria". — [GitHub search](https://github.com/YFmika-dot/oh-living-core)
  - `Peace-History/OpenHistoria-Presets`. — [GitHub](https://github.com/Peace-History/OpenHistoria-Presets)
- Third-party listings describe Open Historia as "free · open source · bring your own AI key or use the free tier", with 20+ presets and a "rewind to any turn and branch off" feature. — [open-historia-landing.pages.dev (search snippet)](https://open-historia-landing.pages.dev/), [AI Tools Explorer](https://aitoolsexplorer.com/ai-tools/open-historia-ai-game/)
- The listings disagree on license: AlternativeTo lists MIT, while the repo LICENSE and README say AGPL-3.0. — [AlternativeTo](https://alternativeto.net/software/open-historia/); contradicted by [README](https://github.com/Open-Historia/open-historia)

### Inferences
- "OpenHistoria" in casual use almost certainly means Open-Historia/open-historia (openhistoria.com), given its star count, website, subreddit and app builds.
- The landing page `open-historia-landing.pages.dev` is probably a promotional page for one of the two projects. Which one is unconfirmed because the page could not be fetched.
- The "archived Open Historia" comment suggests OpenHistoria/OpenHistoria is a rewrite or offshoot by someone who worked on an earlier version. The exact lineage is unverified.
- The README's "20+ presets" claim conflicts with its own list: Modern Day is built in and six official presets are on the Hub. "20+" may count community scenarios.

### Gaps
- Exact first-release or launch date: the shallow clone hid early history, and the GitHub API was blocked. The copyright line says 2026.
- The r/OpenHistoria launch post was not found by search.
- The "free tier" mentioned on the landing page snippet could not be verified against the repo.

## Open Historia (Open-Historia/open-historia): UI layout

### Takeaway
The layout is a full-screen MapLibre map with floating, viewport-anchored React widgets. There is no sidebar grid.
- **Top-right:** date/country pill with « (events) and » (time skip).
- **Bottom-left:** dock with Chat (diplomacy), Actions (with a Projects tab) and Rostra (in-game social network).
- **Right:** resizable advisor drawer holding Advisor chat and Stats tabs.
- **Corner:** ☰ game menu.
- **Main menu:** a full-page overlay with a left rail (Games / Scenarios / Community / Settings).

The repo documents this in unusual detail in `docs/game-ui.md`.

### Cited Findings
- "The in-game UI is a flat set of `position: fixed` React components layered over a full-screen MapLibre canvas — there is no single container div, each widget positions itself against the viewport edges and competes for the stacking order through an explicit z-index ladder." The shell is `src/Game/GameUI/main.jsx`. — repo `docs/game-ui.md` ([repo](https://github.com/Open-Historia/open-historia/blob/main/docs/game-ui.md))
- Mount order: `LibraryTopBar` (main menu, editors, country picker) → `DateWidget` → `Toolbar` → `Other` (player flag badge, desktop only) → `Search` (place search) → `ForcesPanel` → `AdvisorButton` 🧭 → `AdvisorPanel` → `CheatsPanel` → `SettingsButton` ☰ → `SettingsMenu`. Interactive-event panel, API-setup prompt, loading screen and "vault door" intro sit on top. — `docs/game-ui.md` §1.4
- **DateWidget** is "the top-right pill":
  - Shows player country and date.
  - `«` opens the Events panel; `»` opens the Timeline (time-skip) panel.
  - Both open as slide-up panels.
  - On a phone, country and date become a single button.
  - Source: `docs/game-ui.md` §6
- **Timeline skip panel** controls:
  - Fixed jumps from 6h to 1yr
  - Custom amount and unit
  - **Auto-jump** (the AI picks how far)
  - **Undo last turn** (restore points)
  - Cancel
  - Retry or discard for held turns
  - A caption counting AI requests used today
  - Source: `docs/game-ui.md` §6.2
- **Event history panel**:
  - Reveals the latest turn's events one at a time (**Next event** / **Skip to end**).
  - The camera flies to each event's regions or places.
  - With "live skip" on (the default), events stream into the panel as the model writes them.
  - Source: `docs/game-ui.md` §6.2–6.3
- **Bottom-left Toolbar**:
  - Buttons: 💬 Chat (diplomacy; unread badge, toasts, chime) and ✦ Actions (tabs: Actions queue, Projects & Operations).
  - Rostra, "the social network", appears when the Social media feature is on.
  - Panels slide up from the bottom-left.
  - Source: `docs/game-ui.md` §3, §7
- **Advisor drawer**:
  - Right-docked, full `100vh`, z 10040.
  - Slides in with `translateX`.
  - Resizable by dragging its left edge.
  - Two tabs: Advisor chat and Stats.
  - The Stats/Country drawer has Politics, Diplomacy, National and Ranking views; Chart.js charts and party donuts.
  - The top-right cluster shifts left as the drawer opens.
  - Source: `docs/game-ui.md` §1, §5, flag/stats sections
- **Z-index ladder** (back to front):
  - 9997 in-game cluster
  - 9998 timeline, Actions and Chat panels
  - 9999 HUD buttons
  - 10040 advisor drawer
  - 10046 main menu
  - 10048 editor drawer
  - 10050 map editor
  - 10060 country picker
  - 20000 server-stopped overlay
  - Source: `docs/game-ui.md` §2
- **Main menu**:
  - Full-page overlay.
  - "On a wide screen the pages are a rail down the left (6.9rem wide): logo … Games, Scenarios, Community … and Settings at its foot."
  - "On a phone the pages stay a row of buttons across the top."
  - Content grows to 3000px; phones get horizontally scrollable shelves.
  - Source: `docs/game-ui.md` §4.2
- **Settings**:
  - ☰ quick menu with Game / Tools / Settings / Help tabs.
  - A full-screen `SettingsWorkspace` with General, Map (basemap picker), AI and Advanced sections.
  - Source: `docs/game-ui.md` table §1.4
- **Other panels**:
  - Forces (unit list and deployment; manual troop control is treated as a cheat)
  - Cheats / god-mode
  - Interactive events (a scene played beat by beat)
  - War room
  - Search (world places first, then the Photon geocoder)
  - Source: `docs/game-ui.md` §8–11
- **Map interactions**:
  - "Click any country to talk to it or get an AI intelligence briefing".
  - A region popup with a flag banner.
  - Map editor (draw, split, merge, paint owners, cities), with "Apply & Play".
  - Source: [README](https://github.com/Open-Historia/open-historia)
- **First-run AI setup**: three provider cards (Gemini as "Best free option" with an embedded tutorial video), stacked on phones. — `docs/game-ui.md` §1.4 (`ApiSetupPrompt`)
- A screenshot is published at `public/screenshot.png`. — [README image](https://github.com/Open-Historia/open-historia/blob/main/public/screenshot.png?raw=true)

### Inferences
- The layout is map-first and HUD-over-map, closer to a mobile game or Google Earth than to a Paradox-style fixed sidebar. Drawers dock on the right, and transient panels slide up bottom-left.
- To replicate it: a fixed MapLibre canvas; `position:fixed` widgets with an explicit z-index ladder; a top-right time control; a bottom-left action/chat dock; a resizable right drawer for advisor and stats.

### Gaps
- I did not view the screenshot image itself; the layout above comes from the docs text.
- The exact pixel geometry of the Chat panel is not captured here. `docs/game-ui.md` and `src/Game/GameUI/*.jsx` hold it.

## Open Historia: tech stack, AI/prompt architecture, and how map changes are applied

### Takeaway
- **Front end:** React 19 + Vite 7 SPA; MapLibre GL 6 (project fork) through react-map-gl; PMTiles vector tiles; OpenLayers map editor.
- **Back end:** either an Express 5 server (desktop/self-host) or an in-browser IndexedDB fetch interceptor (web/Android), behind one `/api` contract.
- **AI:** the player's own key calls providers directly from the browser, with an ordered Fallback list.
- **Turns:** each one is a JSON-schema "tool" task. It returns dated events carrying structured `impacts` (regionTransfers, unitOps, polityChanges, and more), which pass two validation layers before being applied to world state.

### Cited Findings
- **Tech stack table:**
  - React 19 (+ React compiler), Vite 7
  - MapLibre GL 6 (own fork Open-Historia/maplibre-gl-js) via `react-map-gl/maplibre`
  - PMTiles 4 (regions, countries and cities archives)
  - OpenLayers 10, lazy-loaded for the editor
  - @turf, d3-geo, polygon-clipping
  - Chart.js 4
  - Express 5
  - Azgaar Fantasy Map Generator (desktop)
  - ESRI basemap raster tiles and terrarium DEM
  - Source: `docs/architecture.md` §1 ([repo](https://github.com/Open-Historia/open-historia/blob/main/docs/architecture.md))
- "The same client bundle runs against two interchangeable `/api` backends selected at compile time — a local Express server … and an in-browser IndexedDB fetch-interceptor (the hosted website, and the Android app…)". — `docs/architecture.md`
- Map binaries (`regions.pmtiles` ~21 MB, countries, cities, stock GADM `regions.geojson`) are not in Git; they ship as a GitHub "map-data" release. — `docs/architecture.md`; [README](https://github.com/Open-Historia/open-historia)
- AI layer: "The player's own API key talks directly to their chosen provider from the browser; there is no Open Historia backend in the loop except an optional same-origin relay." There are two entry points: `callAI` (free-form chat) and `runJsonTask` ("schema-validated structured tasks that mutate world state"). — `docs/ai-overview.md` ([repo](https://github.com/Open-Historia/open-historia/blob/main/docs/ai-overview.md))
- Providers include Gemini, OpenAI and Anthropic natives, OpenAI-compatible and Anthropic-compatible gateways, and local Ollama / LM Studio. A "Fallback list" tries entries in order. The structured-output ladder is `tool → json_schema → json_object → text_json`. Prompt caching uses Anthropic breakpoints. — `docs/ai-overview.md`; [README](https://github.com/Open-Historia/open-historia)
- Time-skip return schema `JUMP_FORWARD_SCHEMA`:
  - Required: `events[]`, `stopDate`, `summary`, `clearActions`.
  - Optional: `diplomaticOutreach` (AI nations open chats; can carry `peaceOffer`), `peaceTreaties`, `socialPosts`, `pollResults`, and ledger updates (`warUpdates`, `relationUpdates`, `agreementUpdates`, `puppetUpdates`).
  - Source: `docs/ai-schemas.md` §4.7 ([repo](https://github.com/Open-Historia/open-historia/blob/main/docs/ai-schemas.md))
- `eventSchema` fields:
  - `id`, `date`*, `title`*, `description`*
  - `importance`, `kind`, `notable`, `playerRelated`
  - `places` (≤4, e.g. `"city: Kharkiv, country: Ukraine"`)
  - `impacts`
  - `digest` (≤140 chars)
  - Source: `docs/ai-schemas.md` §4.7
- `impactsSchema` is "the heart of the map-mutating pipeline". Its fields:
  - `actionIds` (player actions resolved)
  - `createdChats`, `polityChanges`
  - `regionTransfers` ("Map ownership changes … one entry per region")
  - `regionClaims` (disputed/striped without moving the border)
  - `groupOps` (non-state actors)
  - `unitOps`, `markerOps` (structures)
  - `reports` (documents visible to some governments)
  - Source: `docs/ai-schemas.md` §4.1
- Validation:
  - Layer 1: the hand-rolled `validateGameplayPayload` (JSON-schema walker).
  - Layer 2: the world-aware `validateGeneratedWorldChanges` (includes "capture-reluctance guards").
  - `runJsonTask` decides whether to retry with a correction or to salvage the answer.
  - A failed check "holds" the turn (amber notice, nothing written).
  - Source: `docs/ai-schemas.md` §1, §5–8; `docs/game-ui.md` §6.2
- Fog of war for the AI: `audience.js` gives the narrator full visibility, while each viewer polity sees "nothing they could not know". `chatVisibility.js` keeps a leader out of chats it was not in. — `docs/ai-overview.md` module map
- Prompt context: `promptFocus.js` sends "powers in view", neighbours and storyline powers in full, and the rest in a line. It also builds snapshots of "what changed since the last skip". — `docs/ai-overview.md`
- Self-host server: `node server/server.js` on port 3000. Optional LAN sharing (the API has no password). `OH_HOST`, `OH_ALLOW_REMOTE_RELAY` and `OH_RATE_LIMIT` env vars. — [README](https://github.com/Open-Historia/open-historia)
- The repo also contains `server/agentMcp.js`. — repo file listing

### Inferences
- Applying changes is event-scoped: each narrated event carries its own structured diff (`impacts`), so the UI can replay them one by one with camera focus. This is a more replicable pattern than one monolithic "new world state" blob.
- `agentMcp.js` suggests an MCP interface that lets external agents drive the game. This is unverified; I did not read the file.

### Gaps
- The full prompt templates (`docs/ai-prompts.md`, 150 KB) were not summarized line by line.

## Open Historia: gameplay loop (turns, events, diplomacy, scenarios, save/load, multiplayer)

### Takeaway
The loop is the Pax Historia one:
1. Pick a nation in a scenario.
2. Queue free-text orders (Actions) and chat with AI leaders.
3. Press a time skip (6h–1yr, custom, or AI-chosen auto-jump).
4. Watch events stream in and reveal one by one while the map updates.
5. Undo or branch as needed.

Scenarios come from a community Hub. Saves live locally (browser IndexedDB or desktop files). Multiplayer exists only on the beta/alpha channels.

### Cited Findings
- The time-skip and undo controls, the auto-jump, and streamed event reveal are described in the UI section above. — `docs/game-ui.md` §6
- Actions panel: "the player's planned-action queue for the current turn". Orders are executed by the next time skip; for example, an order to deploy a spy is carried out then. — `docs/game-ui.md` §7
- Interactive events: an event the skip offers "played out as a scene beat by beat". Time skips are disabled while a scene is in progress. — `docs/game-ui.md` §6.2, §10-bis
- Group chats with binding votes, and documents/reports delivered to chats. — `docs/game-ui.md` §6.2-bis/ter
- Scenarios:
  - "Modern Day" is the only built-in scenario.
  - Official presets live on the Scenario Hub: WWII 1939, Medieval 1200 AD, Rome 117 AD, Mongol World 1300 AD, New World 1650, Bronze Age 1200 BC.
  - The Hub is reached from the in-game Community tab, where players browse, vote, import and publish.
  - Source: [README](https://github.com/Open-Historia/open-historia)
- Saves: in the browser on the website. On desktop and Android, saves, scenarios and map data are kept across updates. Seed storage files include `actions.json`, `events.json`, `chat.json` and `advisor.json`. — [README](https://github.com/Open-Historia/open-historia); repo `server/seed/default/storage/`
- Multiplayer: "each release is beta merged into main, without multiplayer … Multiplayer (shared games, lobbies, relays) is public on beta and alpha". — `docs/delivery-and-deploy.md` ([repo](https://github.com/Open-Historia/open-historia/blob/main/docs/delivery-and-deploy.md))

### Inferences
- Branching is done through restore points and undo, not an explicit timeline tree UI. This is consistent with the listing's "rewind to any turn and branch off".

### Gaps
- The multiplayer architecture (lobby/relay transport) was not examined.

## OpenHistoria/OpenHistoria (the smaller namesake): layout and stack

### Takeaway
This is a Turborepo/bun monorepo:
- Next.js 16 + React 19 + shadcn-style UI package.
- MapLibre GL 5 + PMTiles (Natural Earth plus locally built GADM regions) over Esri satellite imagery.
- OpenRouter as the LLM gateway, with free-model fallback.
- Optional Supabase (Postgres plus anonymous auth); localStorage by default.
- The HUD is a pointer-events-none overlay with five corner slots.

### Cited Findings
- README:
  - `bun install` / `bun dev`
  - "satellite hybrid built with MapLibre GL and PMTiles"
  - Esri World Imagery
  - `world.pmtiles` from Natural Earth 10m
  - `regions.pmtiles` from GADM 4.1, generated locally because GADM forbids redistribution
  - Games stored in localStorage by default, or in Supabase Postgres with anonymous guest sessions that can be upgraded to email accounts
  - Source: [README](https://github.com/OpenHistoria/OpenHistoria)
- Dependencies: `next` 16.2.6, `react` 19.2.4, `maplibre-gl` ^5.24, `pmtiles` ^4.4.1, `@supabase/supabase-js`. — repo `apps/web/package.json`
- `HudShell` takes `topLeft`, `topRight`, `bottomLeft`, `bottomRight` and `bottomCenter` slots, positioned `absolute` at `top-4/left-4` and so on. The shell "ignores pointer events so the map underneath stays interactive; each occupied slot re-enables them". The `/historia` page renders `<WorldMap/>`, and in the topLeft slot: hub link, "OPEN HISTORIA" title chip, social links and `GameController`. — repo `apps/web/components/hud/hud-shell.tsx`, `apps/web/app/historia/page.tsx`
- Game components:
  - `event-panel`, `event-report`, `event-markers`, `event-artwork`
  - `decision-panel`, `directives-panel`, `briefing-panel`, `advisor-panel`
  - `jump-controls`, `pause-menu`, `speech-button` (text-to-speech through an in-browser ONNX "pocket" TTS)
  - `country-picker`, `model-picker`, `openrouter-dialog`
  - Source: repo `apps/web/components/`
- Engine prompt: the model plays a "words → action → reaction" loop, "Pax-Historia style … Time is frozen between jumps". The system prompt begins "You are the game master of Open Historia, an alternate-history grand strategy game in the spirit of Pax Historia." — repo `packages/engine/src/prompts.ts`
- Turn output is a Zod strict schema `TurnOutputSchema`:
  - `narration`
  - `events[]` (dated to a day, optional `end`, ISO-3166 country tags, lat/lon location, importance 1–5)
  - `scheduledEvents[]` (future developments)
  - `advancedTo` (date, for open-ended "jump to next major development")
  - `decision` (a player fork that pauses the game)
  - Source: repo `packages/engine/src/types.ts`, `prompts.ts`
- OpenRouter client: sends an ordered `models` fallback list "used to keep free games going across free-model" rate limits, and caps completion tokens. — repo `packages/engine/src/openrouter.ts`

### Inferences
- This version does not mutate territory polygons. Events are plotted as markers by lat/lon, which makes it a lighter "event map" design than the main Open Historia's `regionTransfers`. This is based on the schema fields; I did not confirm it in the UI.

### Gaps
- No screenshots or star history were reviewed. Activity appears to have stopped after June 2026.

## Other open-source / indie Pax Historia-style projects

### Takeaway
Beyond the two Open Historias, the notable open-source clones are:
- Local-Pax-Historia (Leaflet, Node, local/cloud LLMs)
- Phos (React + react-simple-maps + FastAPI)
- FREEHISTORIA (a Russian fork built on Open Historia)

Adjacent projects include GTNW (Swift presidential simulator with optional LLMs) and Artifice (an AI-agents-only strategy game over MCP). Most other "pax historia" repos on GitHub are empty, have 0 stars, or are key hooks or mods for the commercial game.

### Cited Findings
- **francescodemunari/Local-Pax-Historia** (9 stars, last push 2026-10-16). "A local war browser game inspired by pax historia, used with local and cloud LLMS."
  - Scenarios: 1910, 1936 (default) and 2010, on province-based maps.
  - Runs with Node 20 at localhost:3000.
  - Providers: LM Studio, Ollama, llama.cpp, vLLM, OpenAI, Gemini, Claude, OpenRouter, Groq, DeepSeek and more.
  - Numerical resources are disabled; capacity is described in text.
  - Source: [README](https://github.com/francescodemunari/Local-Pax-Historia)
- Local-Pax-Historia stack and layout (repo):
  - Front end is vanilla JS + **Leaflet** (`L.map`) with a canvas tile worker.
  - Back end is Node/Express with routes for game, actions, chat, events, advisor, units, nations, map and llm.
  - Services include `turn-validation`, `model-json`, `json-brackets` (JSON repair) and `operation-contract`.
  - UI: a home screen with recent games, scenario library, New/Load game and LLM settings; a top bar with menu, `btn-prev-turn`, `current-date` and `btn-advance-time`; a full map with zoom/reset and a map search box.
  - A `panels-container` holds the Actions panel (order textarea, "Improve" AI rewrite, "Brainstorm"), Diplomacy (chat list plus new chat), Advisor, Events and Timeline panels.
  - Nation and region popups have Chat / Info / Advisor buttons.
  - Source: repo `frontend/index.html`, `frontend/js/`, `backend/` ([GitHub](https://github.com/francescodemunari/Local-Pax-Historia))
- **Ant3iros/Phos** (34 stars, last push 2026-07-05). "OpenSource game inspired by the game Pax Historia."
  - Docker; React + Vite + Tailwind + zustand + **react-simple-maps**; FastAPI back end with the `openai` client.
  - Works with any OpenAI-compatible endpoint (socle.ai default, Ollama, text-generation-webui, DeepSeek).
  - The 2016 scenario has 147 countries; also includes custom Star Wars and Warhammer 40k scenarios.
  - Each turn is 1 month. Diplomacy is streamed. Turn snapshots are saved as `turn_0000N.json`.
  - Source: [README](https://github.com/Ant3iros/Phos); repo `backend/app/data/sessions/`
- Phos layout (repo `frontend/src/pages/Game.tsx`):
  - A classic **three-column** layout.
  - Left column (`w-80 xl:w-96`, border-right) has tabs, including "Government decisions".
  - The centre holds WorldMap and DiplomacyPanel.
  - Right column (`w-80 xl:w-96`, border-left) holds AdvisorPanel, CountryDashboard and EventsFeed tabs.
  - The top bar has Saves (History), Settings and "Next turn →" with a "Simulating…" spinner.
  - Source: [GitHub](https://github.com/Ant3iros/Phos)
- **fourtexec/FREEHISTORIA** (2 stars, AGPL-3.0, pushed 2026-12-17). A Russian-language turn-based strategy game; all actions go through an AI order that the engine validates.
  - Start years range from −999999 to 999999, with borders from Cliopatria or 54 Historical Basemaps snapshots.
  - Five difficulty levels and a campaign workshop.
  - Optional server-side Ollama.
  - Source: [README](https://github.com/fourtexec/FREEHISTORIA)
- **kochj23/GTNW** ("Global Thermal Nuclear War"). A Swift macOS/iOS presidential simulator covering 1789–2025, MIT licensed.
  - Built around a "Situation Room … around a live world map".
  - Any country can be played by a local or frontier model or a live Claude session; AI is optional and it can run fully offline.
  - Source: [README](https://raw.githubusercontent.com/kochj23/GTNW/main/README.md)
- **burakcan/artifice**: "A multiplayer strategy game played entirely by AI agents" through an MCP server.
  - Stack: Cloudflare Workers + Durable Objects, a React/TanStack Start spectator app, and Drizzle/Postgres.
  - 25-turn games.
  - Source: [README](https://github.com/burakcan/artifice)
- Other GitHub hits are minor:
  - `ArMerMergas/PaxHistoriaApikeyHook` (21 stars, a hook for using one's own key in the commercial game)
  - `yvrie/PaxHistoria-AI-Manager`
  - `ryanallen-bot/Pax-Historia` ("remade … powered by gemini", 0 stars)
  - `VladislavEkimtcov/TerminalEarth` ("Pax Historia ripoff")
  - `bgo-rom/PaxModern`
  - many empty 0-star repos
  - Source: [GitHub search "pax historia"](https://github.com/search?q=pax+historia&type=repositories)
- Indie/commercial adjacent titles surfaced by search but not verified: "Epoch" on itch.io (markusaw), "fault lines" on itch.io (anate), and "Rewrite History: War Room" on Product Hunt. — [itch.io Epoch](https://markusaw.itch.io/epoch), [itch.io fault lines](https://anate.itch.io/fault-lines), [Product Hunt](https://www.producthunt.com/products/rewrite-history-war-room/launches)
- Research adjacent: Vox Deorum (LLMs playing Civ V) and "Open-Ended Wargames with LLMs" (open-source political wargame implementation). — [arXiv 2512.18564](https://arxiv.org/abs/2512.18564v1), [arXiv 2404.11446](https://arxiv.org/html/2404.11446v1)

### Inferences
- Open Historia has far more engineering depth than the other clones (hundreds of tests, extensive docs, three build targets). The other clones are prototypes from single developers.
- Open Historia's main menu has a "fault-lines-2014" seed (`server/seed/earlier/fault-lines-2014-v1.geojson`). Whether it relates to the itch.io "fault lines" is unknown.

### Gaps
- The itch.io pages (Epoch, fault lines) could not be fetched from this sandbox (DNS blocked), so their AI usage and layout are unverified.
- I did not reach Reddit r/aigamedev, r/LocalLLaMA or Hacker News threads directly; search results returned only aggregators.

## Common layout conventions across these projects

### Takeaway
Every project puts the world map at the centre or fills the screen with it. All of them have the same panel set: Actions/orders as free text, Diplomacy as per-nation chat, an Advisor chat, an Events feed/log, and a nation/country info dossier, plus a prominent date display with an "advance time" control. There are two layout families: **floating HUD over a full-bleed map** (Open Historia, OpenHistoria/OpenHistoria, Pax Historia-like) and **fixed side columns around the map** (Phos, partly Local-Pax-Historia).

### Cited Findings
- Open Historia: full-screen MapLibre with fixed widgets. Top-right date pill with time skip; bottom-left Chat/Actions dock; right resizable Advisor/Stats drawer. — `docs/game-ui.md` ([repo](https://github.com/Open-Historia/open-historia))
- OpenHistoria/OpenHistoria: `HudShell` with four corner slots plus bottom-centre over a full-viewport map. — repo `hud-shell.tsx` ([GitHub](https://github.com/OpenHistoria/OpenHistoria))
- Phos: left column (decisions) | map | right column (advisor, country, events), with a top bar holding "Next turn". — repo `Game.tsx` ([GitHub](https://github.com/Ant3iros/Phos))
- Local-Pax-Historia: top bar with prev-turn / date / advance-time; map with zoom and search; toggled panels for Actions, Diplomacy, Advisor, Events and Timeline; map popups with Chat/Info/Advisor buttons. — repo `index.html` ([GitHub](https://github.com/francescodemunari/Local-Pax-Historia))
- Shared AI conventions:
  - Bring-your-own-key, with OpenAI-compatible endpoints and local Ollama/LM Studio support in every clone.
  - Strict JSON-schema or Zod turn outputs: Open Historia tools, the OpenHistoria Zod schema, and Local-Pax `turn-validation` / `json-brackets`.
  - Phos warns that "Smaller models may produce invalid JSON".
  - Sources: the READMEs and repos cited above

### Inferences
- The baseline a developer should replicate:
  - a map canvas taking ≥80% of the viewport
  - a date/turn control pinned at the top (usually right)
  - a free-text Actions composer and a Diplomacy chat as slide-up panels or tabs
  - an Advisor and country-stats drawer on the right
  - an Events log that reveals the turn's events in sequence with camera fly-to
  - map click → country popup with "Chat / Info / Advisor" shortcuts
- On mobile, the floating-HUD approach degrades better than fixed side columns. Open Historia collapses the date pill, stacks setup cards, and switches the menu rail to a top row of buttons on phones.

### Gaps
- No direct side-by-side screenshot comparison was done; the layout conclusions come from source code and docs, not rendered images.
