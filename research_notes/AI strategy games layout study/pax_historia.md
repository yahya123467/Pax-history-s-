# Pax Historia: UI Layout, Gameplay Loop, Features, Business Model and Reception

Research method note (Dec 18, 2026): In this session, direct fetching was blocked for paxhistoria.co, wiki.paxhistoria.co, namu.wiki, vgtimes.com, startuphub.ai and arcanumrpgs.com (network allowlist). Findings from those domains come from search-engine summaries of the pages, not full-page reads. Treat them as "verified via search snippet." The only full page I read was the unofficial GitHub research doc (Pax-Automata), which is a third-party reverse-engineering note. No YouTube transcripts, Reddit threads or Discord posts were retrievable.

## 1. What it is, who makes it, launch, platforms, URL

### Takeaway
Pax Historia is a browser-based, LLM-driven alternate-history grand strategy sandbox at paxhistoria.co. It is made by a San Francisco startup founded by Eli Bullock-Papa (CEO) and Ryan Zhang (CTO), is backed by YC W26, and launched in alpha around Aug 18, 2025. It is web-only. A mobile app was reported as "in development," and I found no confirmed store release.

### Cited Findings
- YC profile: "The first AI-powered worldbuilding and gameplay platform", a "map-based gaming platform which combines the creative freedom of sandbox games with the depth of grand strategy"; founded 2025; Bullock-Papa is CEO and Zhang is CTO — [YC company page](https://www.ycombinator.com/companies/pax-historia), [YC founder Eli](https://www.ycombinator.com/founders/eli-bullock-papa), [YC founder Ryan](https://www.ycombinator.com/founders/ryan-zhang)
- Founders are Virginia Tech CS graduates based in SF, and the company is in YC's Winter 2026 batch — [StartupHub review](https://www.startuphub.ai/ai-news/reviews/2026/pax-historia-review-ai-grand-strategy-game) (snippet)
- Alpha launch date given as 2025-08-18 — [NamuWiki](https://en.namu.wiki/w/Pax%20Historia) (snippet)
- Founding-year conflict: YC says 2025, Tracxn says 2024 and StartupHub says 2022 — [Tracxn](https://tracxn.com/d/companies/paxhistoria/__qJKGdQU5MY_bkb_omoM6xRZL9PmJNtyGGBzFlEeLJWU); YC is the most credible.
- It runs in a browser at paxhistoria.co with no install. A mobile app is "in development but not yet released," and the game is described as "early alpha" — [StartupHub](https://www.startuphub.ai/news/pax-historia-review-ai-grand-strategy-game) (snippet)
- Scale claims: a YC job post says "over 92 million rounds played" and a "10M+ seed round in March," and also "25k+ user published presets." Another YC post and StartupHub say ~20M rounds and 4,000+ presets, which are probably earlier figures — [YC jobs](https://www.ycombinator.com/companies/pax-historia/jobs), [Founding Engineer posting](https://www.ycombinator.com/companies/pax-historia/jobs/j2J4ZOt-founding-engineer-llm-infra-platform)
- Backers named include YC, Pace Capital and Z Fellows — [YC jobs](https://www.ycombinator.com/companies/pax-historia/jobs) (snippet)
- A ~35,000 alpha players / DAU figure is cited by StartupHub, with no corroboration — [StartupHub](https://www.startuphub.ai/ai-news/reviews/2026/pax-historia-review-ai-grand-strategy-game)
- There is an official wiki at wiki.paxhistoria.co (pages include Getting Started, Basic Gameplay, Jumping Forward, Actions, Presets, Creating a Game, Live Engine, Editing Maps, AI Models, Pax Patron, Editing Prompts) — [Wiki Main Page](https://wiki.paxhistoria.co/wiki/Main_Page)

### Inferences
- The mobile experience is most likely the responsive web site (pinch-zoom is documented for the map, see section 3), not a native app.
- The large jump from ~20M to 92M rounds suggests strong growth through 2026. A March seed round implies March 2026, but this is not dated in the snippet.

### Gaps
- I could not confirm a native iOS/Android app or a Steam page; searches returned none.
- I found no official Discord URL or announcement text.

## 2. Screen-by-screen layout (menu, preset selection, nation selection, main game screen)

### Takeaway
Pax Historia uses a full-screen interactive world map with corner-anchored icon buttons that open panels. There is a ⋮ menu in the top-left (settings, events, cheats, prompts), a date with a triple-arrow ">>>" time-jump control in the top-right that opens a Timeline tab, and a ⚡ Actions panel and 💬 Chats (diplomacy) panel in the bottom corners, plus an Advisor chat. Outside the game, the site has a Presets browser (Most Played, playlists), a Community area (leaderboards, Pax Arena, preset creation), and a Map Editor tool.

### Cited Findings
**Out-of-game screens**
- Starting a game: "select a preset from the menu, choose a mode (singleplayer or multiplayer), pick a polity, and set your difficulty and AI tier based on token costs." On the Beta site, choose "default" for classic singleplayer or "Live" for multiplayer — [Wiki: Creating a Game](https://wiki.paxhistoria.co/wiki/Creating_a_Game) (snippet)
- Presets page (/presets) has a "Most Played" section (e.g., "World War II", "Victorian Era: 1836", and "2026 but you're a Citizen" at 1.7M rounds / 146K games). Each card shows round and game counts — [paxhistoria.co/presets](https://www.paxhistoria.co/presets) (snippet)
- Playlists are curated collections of presets (/playlists/<uuid>), including an official one ("presets created by the official Pax Historia account") and user ones (e.g., "Live Another Life - RPG Series") — [example playlist](https://www.paxhistoria.co/playlists/e154ac7e-6c3a-402d-ada7-4d510df04ea3) (snippet)
- The Community area holds official socials, "Pax Arena," preset creation and leaderboards (e.g., Most Rounds Played). It is at /community with tabs such as ?tab=authored. The top leaderboard entry showed 12,287,945 rounds — [Wiki: Getting Started](https://wiki.paxhistoria.co/wiki/Getting_Started), [paxhistoria.co/community](https://www.paxhistoria.co/community?tab=authored) (snippets)
- A standalone map editor is at /tools/map-editor — [paxhistoria.co/tools/map-editor](https://www.paxhistoria.co/tools/map-editor)
- Players can also play as a custom polity — [Wiki: Live Engine](https://wiki.paxhistoria.co/wiki/Live_Engine) (snippet)

**Main game screen (HUD)**
- Top-right: triple right-pointing arrows open the "timeline tab," which lists dates you can jump to. The arrow next to the current date is an alternative entry point, and ">>>" redirects to the Jump Forward section when you are in the latest round — [Wiki: Jumping Forward](https://wiki.paxhistoria.co/wiki/Jumping_Forward) (snippet)
- The ⋮ top-level menu contains Events, Cheats, Prompts and Bug reporting. 💬 opens Chats and ⚡ opens Actions — [Wiki: Basic Gameplay](https://wiki.paxhistoria.co/wiki/Basic_Gameplay) (snippet)
- "To open the actions menu, click on the ⚡ icon in the bottom-left" — [Wiki: Actions](https://wiki.paxhistoria.co/wiki/Actions) (snippet)
- The unofficial reverse-engineering table places elements as follows. Actions box is at the bottom-right (lightning bolt), with free text, "Brainstorm" and "Enhance" (costs tokens), and actions stay editable after submission. Advisor chat is at the bottom-right (person/flag icon), with formatted replies and suggested prompts. Diplomacy chat is at the bottom-left (speech bubble), with 1-on-1 and group chats and three entry points. Timeline is at the top-right (triple arrows). Settings/cheats are at the top-left (three dots), covering AI model, difficulty, cheats, events (Ctrl+E) and the prompt editor — [Pax-Automata research doc (GitHub)](https://github.com/phillipyan300/Pax-Automata/blob/feature/project-init/docs/pax-historia-research.md)
- **Conflict:** the official wiki says Actions ⚡ is bottom-left, and the Pax-Automata doc says bottom-right (with Chats bottom-left). The positions may have changed between versions.
- Events manager opens with Ctrl+E, where you can delete a round's events and redo it — [Wiki: Ark's Writing Guide and Tips](https://wiki.paxhistoria.co/wiki/Ark's_Writing_Guide_and_Tips) (snippet)

### Inferences
- The layout pattern is: map fills the viewport; small floating icon buttons sit in the four corners; each opens a slide-in panel or drawer (Actions, Chats, Advisor, Timeline) over the map rather than in permanent sidebars. The wiki describes "tabs" (the timeline tab), which suggests a tabbed side panel. This is inferred from icon-button descriptions; I saw no screenshots.
- Developer-facing controls (prompt editor, cheats, model picker) are hidden behind the ⋮ menu, which keeps the default HUD minimal.

### Gaps
- I found no screenshots or descriptions of the landing page, the nation-selection UI (e.g., click on map versus list), the panel visual style (colors, dark/light), or panel sizing.
- Desktop versus mobile differences are not documented beyond pinch-zoom support.

## 3. Map

### Takeaway
The map is an interactive world map made of regions (province-like polygons) owned by polities, with markers for cities, capitals and battalions. It supports drag-to-pan, wheel/pinch zoom and click-to-inspect. Maps are user-editable through a Map Editor that supports multi-map "dimensions" and portals.

### Cited Findings
- Drag to move, and zoom with the scroll wheel or by pinching. Each polity is shown through the regions it owns — [Wiki: Basic Gameplay / Getting Started](https://wiki.paxhistoria.co/wiki/Basic_Gameplay) (snippet)
- Region types are Land, Coastal, Ocean and Strait. Markers include battalions (military units), cities (squares) and capitals (stars). Clicking a region shows country info and a diplomacy option — [Pax-Automata research doc](https://github.com/phillipyan300/Pax-Automata/blob/feature/project-init/docs/pax-historia-research.md)
- The Map Editor creates and modifies regions, places map features, and includes "Portal" (a feature that serves as a portal between dimensions of a preset) and "Dimension" (a new map within a preset) — [Wiki: Editing Maps](https://wiki.paxhistoria.co/wiki/Editing_Maps) (snippet)
- A third-party blog says the new map editor reached the main site on 26 Aug 2026. This is unverified — [arcanumrpgs blog](https://arcanumrpgs.com/blog/pax-historia/) (snippet)
- A comparison article calls Pax Historia "the closest AI-native alternative with a visible map" — [Jenova guide](https://www.jenova.ai/en/resources/ai-civilization-guide) (snippet)
- After jumps, the AI's events change territory and borders. The prompt category "Description to Action" converts narrative into mechanical effects (e.g., region ownership) — [Pax-Automata research doc](https://github.com/phillipyan300/Pax-Automata/blob/feature/project-init/docs/pax-historia-research.md)

### Inferences
- Border changes are probably applied as region-ownership reassignments produced by a structured LLM pass ("Description to Action") after narrative events are generated. Recolouring is per region in the owner's colour.

### Gaps
- The rendering technology (SVG/Canvas/WebGL/Mapbox), label style and colour scheme are unknown.

## 4. Turn loop and time advancement

### Takeaway
Time is paused while the player writes actions, chats and consults the advisor. The player then "Jumps Forward" (a week up to a year, a custom date, or "next major event"). The LLM simulates and streams news-style events, which the player can halt with a red "Intervene" button. Tokens are charged on jumps, not on writing actions.

### Cited Findings
- The loop is: read events, consult the advisor, submit actions, conduct diplomacy, jump forward. Time freezes while the player acts — [Pax-Automata research doc](https://github.com/phillipyan300/Pax-Automata/blob/feature/project-init/docs/pax-historia-research.md)
- Jump options are "next major event" or a set amount from a week up to a year, plus a custom amount — [Wiki: Jumping Forward](https://wiki.paxhistoria.co/wiki/Jumping_Forward) (snippet)
- During a jump there is an option to Intervene (a red button) and a settings button for how events are displayed. Events are "consequences of the world at large, and generally formatted in news-like descriptions" — [Wiki: Basic Gameplay](https://wiki.paxhistoria.co/wiki/Basic_Gameplay) (snippet)
- Actions example: "We start building military bases in Scotland." Actions are free-text, can be AI-"Brainstormed" or "Enhanced" (token cost), and are editable after submission — [Wiki: Actions](https://wiki.paxhistoria.co/wiki/Actions) (snippet); [Pax-Automata](https://github.com/phillipyan300/Pax-Automata/blob/feature/project-init/docs/pax-historia-research.md)
- The Advisor explains context, suggests actions and interprets outcomes, and can burn more tokens than a whole round of diplomacy — [VGTimes first impressions](https://vgtimes.com/articles/149089-pax-historia-first-impressions.-an-ai-powered-grand-strategy-where-victory-depends-on-your-prompting-skills.html) (snippet)
- There are five difficulty levels (default Normal), rewind to earlier states, and "Event Consolidation" that summarises earlier rounds from round 15 onward in 5-round chunks — [Pax-Automata](https://github.com/phillipyan300/Pax-Automata/blob/feature/project-init/docs/pax-historia-research.md); rewind is also mentioned by [NamuWiki](https://en.namu.wiki/w/Pax%20Historia) (snippet)
- There are eight editable prompt categories (Settings → Prompts, Default/Local): Chat with User, Chat with Advisor, Jump Forward, Auto Jump Forward, Actions, Next Speaker, Description to Action and Event Consolidator. They use template variables like `${ALL_EVENTS_WITH_CONSOLIDATION}` — [Pax-Automata](https://github.com/phillipyan300/Pax-Automata/blob/feature/project-init/docs/pax-historia-research.md); [Wiki: Editing Prompts](https://wiki.paxhistoria.co/wiki/Editing_Prompts_(Advanced))
- The advisor request is a POST to /api/simple-chat that contains the whole world state (map text, battalions, events) — [Pax-Automata](https://github.com/phillipyan300/Pax-Automata/blob/feature/project-init/docs/pax-historia-research.md)

### Inferences
- Events appear to stream one by one during a jump, since you can "intervene" at a specific event, and they are rendered as news-headline items in an events list.

### Gaps
- I found no description of whether events show as popups or as a feed panel, or of any images or flags attached to them.

## 5. Diplomacy

### Takeaway
Diplomacy is free-form chat with AI-controlled nations, both 1-on-1 and in group chats. An LLM "Next Speaker" prompt decides turn order among AI nations, and chat content feeds into the next jump's simulation.

### Cited Findings
- 💬 opens Chats. "Everything you say is taken seriously by the AI, as chat messages are directly tied to in-game actions and outcomes" — [Wiki: Basic Gameplay](https://wiki.paxhistoria.co/wiki/Basic_Gameplay) (snippet)
- Private and group chats have three entry points, one of which is clicking a region and choosing a diplomacy option. In group chats nations take turns based on conversation direction — [Pax-Automata](https://github.com/phillipyan300/Pax-Automata/blob/feature/project-init/docs/pax-historia-research.md)
- Politeness and reasoned argument build relations, while empty threats turn neighbours hostile — [VGTimes](https://vgtimes.com/articles/149089-pax-historia-first-impressions.-an-ai-powered-grand-strategy-where-victory-depends-on-your-prompting-skills.html) (snippet)

### Gaps
- The visual chat design is not documented.

## 6. Presets, multiplayer, moderation

### Takeaway
User-made "presets" (scenarios with maps, rules and events) are the core content, with copy/remix, playlists and creator rewards. Multiplayer ("Live Engine") has Realtime, Flex and Async modes, and players join through a shared link.

### Cited Findings
- Presets can be created from scratch, from a base map, or by "Copy"-ing an existing preset. Sim rules cover minigames, scripted events, objectives, economics, and new polities and regions — [Wiki: Presets](https://wiki.paxhistoria.co/wiki/Presets), [Wiki: Beginner's Guide](https://wiki.paxhistoria.co/wiki/Beginner%E2%80%99s_Guide) (snippets)
- Multiplayer modes are Realtime, Flex and Async. Each mode sets the turn-submission time limit and how long a queued event waits before auto-advancing if not all players click Next. Joining is only via a shared game link. The host sets turn length in the game options. Mode choice was available only on the Beta site — [Wiki: Live Engine](https://wiki.paxhistoria.co/wiki/Live_Engine) (snippet)
- Multiplayer token costs are split among active players. Guests cannot buy tokens, sync saves, upload presets or appear on leaderboards — [arcanumrpgs](https://arcanumrpgs.com/blog/pax-historia/) (snippet, third-party)
- Creators earn 10% of tokens spent on their preset once it reaches 150+ rounds — [Pax-Automata](https://github.com/phillipyan300/Pax-Automata/blob/feature/project-init/docs/pax-historia-research.md)

### Gaps
- I found nothing on moderation policy for presets or chats.

## 7. Monetization and LLMs

### Takeaway
The game is free-to-play with a daily free token allowance. Tokens are sold at about $1 each, and a "Pax Patron" subscription (best-supported price $12/month) is available. Players choose an AI tier (Light/Pro/Max, Gemini-based), and many experimental models are offered.

### Cited Findings
- One free token per day (~15–20 min of play), with extra tokens at $1 each or Pax Patron — [StartupHub](https://www.startuphub.ai/news/pax-historia-review-ai-grand-strategy-game) (snippet). The unofficial doc says 1 token on signup plus a 0.20 daily bonus that resets every 20 hours — [Pax-Automata](https://github.com/phillipyan300/Pax-Automata/blob/feature/project-init/docs/pax-historia-research.md). **Conflict / likely changed over time.**
- Patron costs $12/month after a free first month, according to the wiki via a blog. Other sources give ~$6–$56 tiers. Patron includes 5 Creator Reward Tokens per cycle to donate to presets — [Wiki: Pax Patron](https://wiki.paxhistoria.co/wiki/Pax_Patron), [arcanumrpgs](https://arcanumrpgs.com/blog/pax-historia/) (snippets)
- Tiers are Light = Gemini 2.0 Flash, Pro (default) = Gemini 3.0 Flash, and Max = Gemini 2.5 Pro. There are 26 experimental models (DeepSeek, Grok Fast, Qwen3, GPT-5.1, Gemini 3 Pro and others). Patrons can bring their own OpenRouter key. The gateway moved to "Infron AI" after Q4 2025. Cost grows with game length (at 250+ rounds: ~0.52 / 5.2 / 32 tokens per unit for Light/Pro/Max) — [Pax-Automata](https://github.com/phillipyan300/Pax-Automata/blob/feature/project-init/docs/pax-historia-research.md); [Wiki: AI Models](https://wiki.paxhistoria.co/wiki/AI_Models)
- Tokens are charged at the time-jump calculation, not per action — [vgtimes/aggregated snippet](https://vgtimes.com/articles/149089-pax-historia-first-impressions.-an-ai-powered-grand-strategy-where-victory-depends-on-your-prompting-skills.html)
- Third-party grey-market resellers sell tokens and Patron — [ggsel](https://ggsel.net/en/catalog/pax-historia-tokens)

### Gaps
- I could not view the current official pricing page directly.

## 8. Reception

### Takeaway
Praise centres on input freedom, emergent narrative and community presets. Complaints centre on hallucination and memory loss in long games, passive third-party nations, the lack of quantified economic metrics, and token cost. A big streamer (DougDoug) playing the game in July 2026 boosted visibility.

### Cited Findings
- Criticisms: weak autonomy of third-party nations, and the LLM forgetting treaties and events over long sessions — [VGTimes](https://vgtimes.com/articles/149089-pax-historia-first-impressions.-an-ai-powered-grand-strategy-where-victory-depends-on-your-prompting-skills.html), [NamuWiki](https://en.namu.wiki/w/Pax%20Historia) (snippets)
- "Expensive tokens, lack of meaningful metrics, and AI hallucinations make it a niche experience." Trade deals are narrated, not quantified — [StartupHub review](https://www.startuphub.ai/ai-news/reviews/2026/pax-historia-review-ai-grand-strategy-game) (snippet)
- Praise: "genre experiment that looks genuinely promising," well suited to history fans and writers who value emergent narrative — [StartupHub](https://www.startuphub.ai/ai-news/reviews/2026/pax-historia-review-ai-grand-strategy-game)
- DougDoug streamed Pax Historia on Jul 3 and Jul 6, 2026 (~6K average viewers), and there is a DougDoug fandom wiki page for it — [StreamsCharts](https://streamscharts.com/channels/dougdoug/streams), [DougDoug fandom](https://dougdoug.fandom.com/wiki/Pax_Historia)
- The game has spawned open-source clones: Open-Historia/open-historia (forked as BillyOutlast/pax-historia), Local-Pax-Historia (LM Studio) and Pax-Automata — [BillyOutlast/pax-historia](https://github.com/BillyOutlast/pax-historia), [Local-Pax-Historia](https://github.com/francescodemunari/Local-Pax-Historia/blob/master/README.md)

### Gaps
- I could not retrieve any Reddit or Discord user complaints specifically about the UI/UX.
