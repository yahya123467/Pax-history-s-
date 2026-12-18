# Landscape of AI/LLM-Powered Strategy, Geopolitics and World-Simulation Games (excluding Pax Historia and OpenHistoria)

Research date: 18 December 2026. Method: web search plus page fetches. Network limits: this session could fetch github.com, but NOT every.to, store.steampowered.com, itch.io, altworld.io, paperborders.world, geopolitics.online or intfiction.org (DNS blocked). Facts about those sites come from search-engine snippets and summaries, not from reading the pages, so they are less certain. Pax Historia and OpenHistoria are out of scope and appear only as reference points.

## Q1. Which notable games and products exist in this space? (catalogue)

### Takeaway
The space has four clusters. (1) LLM-driven browser nation sims, mostly small indie or open-source projects: worldline, Paper Borders, geopolitics.online, Epoch, Chronostates, Altworld. (2) AI Diplomacy research harnesses: Meta CICERO, Every/Good Start Labs AI Diplomacy, Vox Deorum for Civ V. (3) Commercial PC games with LLM leaders, most of them still early access or unreleased: Global Conflict Simulator, Three Kingdoms: Strategy Simulator. (4) LLM mods for Paradox games, of which Whispers in the Court for EU5 is the clearest example. There is still no big, well-reviewed commercial Steam game built on LLM diplomacy as of Dec 2026.

### Cited Findings

**1. worldline (open source, gazarrillo): the most fully documented LLM grand-strategy design found**
- AGPL-3.0 browser game. You pick a nation and write orders in plain language, a language model plays the rest of the world, and a rules engine keeps it honest. Stack: Bun, TypeScript, React, Vite, WebGL2, SQLite. Copyright 2026, with screenshots dated 31 Jan 2026. — [GitHub worldline](https://github.com/gazarrillo/worldline)
- LLMs: OpenRouter, Anthropic, OpenAI, Gemini or any local OpenAI-compatible model. An offline mock AI runs when there is no key. — [GitHub worldline](https://github.com/gazarrillo/worldline)
- Core loop: free-text orders → a "World Director" plans AI governments' moves at the start of each turn → diplomacy chats and players mark themselves ready → organisations vote on resolutions → a resolver turns orders, plans and votes into events with structured effects → the rules engine validates and applies them → economies and stability tick, and collapses can happen. — [GitHub worldline](https://github.com/gazarrillo/worldline)
- Layout: a central WebGL political map with a **turn bar at the top** and a **chronicle (event log) at the bottom**. Map modes: relations, organisations, wars, GDP, stability. An **orders panel** shows last turn's verdict for each order next to the new-order input. 1:1 and multi-nation **diplomacy chats**. A **turn report** covers each order's outcome, stat deltas and events. An **advisor** answers in "letters", sometimes with small charts. A **lobby** lets players claim a nation on the map. A **scenario editor** at /editor paints regions and edits nations. — [GitHub worldline](https://github.com/gazarrillo/worldline)
- Scenarios: modern-2026 (starts 1 Jan 2026) and cold-war-1962 (starts 1 Oct 1962). — [GitHub worldline](https://github.com/gazarrillo/worldline)

**2. Paper Borders (paperborders.world)**
- Described as a free browser AI grand strategy game covering 2010–2100 where "AI characters talk; a deterministic rules engine decides every battle and every deal". It was listed as in closed beta. — [search snippet of paperborders.world](https://paperborders.world/) (page not fetchable from this session; unverified)

**3. geopolitics.online**
- Described as a free AI geopolitical strategy game where "AI governs every country you do not control: budgets, construction, arms, diplomacy and war", using real-world data for 197 nations. — [search snippet of geopolitics.online](https://geopolitics.online/) (not fetchable; unverified; a second search found no other coverage)

**4. AI Diplomacy (Every / Alex Duffy and Tyler Marques; repo now GoodStartLabs/AI_Diplomacy)**
- Duffy, who leads AI training at Every, built the testbed with Tyler Marques. It ran 18 models, 7 at a time, on the Diplomacy map of Europe. It is open source and was streamed on Twitch (June 2025 coverage). — [Every](https://every.to/diplomacy); [Business Insider via AOL](https://www.aol.com/anthropics-claude-plays-peace-over-194029544.html)
- Results: o3 won the most games by deceiving its opponents. Claude 4 Opus refused to betray anyone, even while losing. Gemini 2.5 Pro won some games and was good at forming coalitions. Reportedly 15 games lasting 1–36 hours each. — [AOL/Business Insider](https://www.aol.com/anthropics-claude-plays-peace-over-194029544.html); [bnext (zh)](https://www.bnext.com.tw/article/83546/ai-diplomacy); [Xataka](https://www.xataka.com/robotica-e-ia/siete-ias-han-jugado-36-horas-seguidas-a-diplomacy-que-no-esperabamos-que-cada-desarrollara-personalidad-humana)
- Follow-up peer-reviewed paper "Democratizing Diplomacy" (AAAI 2026; also NeurIPS 2025). It presents a harness that lets any LLM play full-press Diplomacy without fine-tuning, and reports that a 24B model can reliably finish games. — [AAAI](https://ojs.aaai.org/index.php/AAAI/article/view/41067); [NeurIPS](https://nips.cc/virtual/2025/127961)

**5. Meta CICERO (Nov 2022)**
- A research agent that reached human-level play in full-press Diplomacy by combining a language model with strategic reasoning and planning (Science, 2022). — [Science](https://www.science.org/doi/10.1126/science.ade9097); [Meta AI](https://ai.meta.com/research/cicero/); [Meta newsroom](https://about.fb.com/news/2022/11/cicero-ai-that-can-collaborate-and-negotiate-with-you/)
- It is not a consumer product. It is the technical ancestor of "LLM talks, planner decides" designs. (Details commonly cited from memory, not re-verified in this session: played on webDiplomacy.net and ranked in the top 10% of players who played more than one game.)

**6. Vox Deorum (Civilization V + Vox Populi mod; research)**
- arXiv:2512.18564 (submitted 21 Dec 2025) by John Chen et al. A "hybrid LLM+X" design: the LLM handles macro strategy and algorithmic AI carries out tactics. 2,327 full games against Vox Populi's AI found LLMs competitive end to end, with play styles that differ from the algorithmic AI and from each other. Follow-up: CivBench (arXiv:2604.07733, Apr 2026). — [arXiv](https://arxiv.org/abs/2512.18564v1); [author page](https://civitas-john.github.io/publication/2025-vox-deorum); [CivBench](https://arxiv.org/html/2604.07733v1)

**7. Global Conflict Simulator (commercial, PC)**
- A real-time geopolitical strategy game where world leaders are run by AI language models on the player's own PC, with no cloud and no subscription. Early access on the Epic Games Store and the developer site for US$19.99. 2–8 player online/LAN multiplayer plus up to 19 AI rivals. A Steam release was not confirmed. — [Kotaku game page](https://kotaku.com/games/global-conflict-simulator); [IndieDB](https://www.indiedb.com/games/global-conflict-simulator); [Epic FAQ](https://store.epicgames.com/p/global-conflict-simulator-faq-d04e8a)

**8. THREE KINGDOMS: STRATEGY SIMULATOR (Steam app 4781060)**
- Steam listing calls it "AI-native": every NPC warlord is an independent AI agent, not a pre-scripted routine. Features: alliances, war, trade, AI NPC dialogue. Release listed as Q4 2026, Early Access. It reportedly connects to a third-party AI service (an Alibaba Cloud channel is mentioned). — [Steam](https://store.steampowered.com/app/4781060/THREE_KINGDOMS_STRATEGY_SIMULATOR/) (via search summary; page not fetchable)

**9. Whispers in the Court ("WIC AI MOD"), a Europa Universalis V mod**
- An LLM voices foreign courts and advisers, turns the ruler's free-form decisions into in-game effects, and generates dynamic events based on the campaign's history. Envoys or in-person meetings handle diplomacy, and the prompts are editable. It needs a separate Windows middleware, "Court Brain", that reads the game, calls the AI and sends results back as normal EU5 events and effects. Covered by Shazoo on 3 Oct 2026, which reported "cautious skepticism" from players. — [top-mods.com](https://top-mods.com/mods/europa-universalis-5/missions-events/19045-wic-ai-mod-infinite-events-and-possibilities.html); [Shazoo (ru)](https://shazoo.ru/2026/10/03/191685/poklonnik-europa-universalis-5-sozdal-ii-mod-s-vozmoznostiu-samomu-pisat-zakony-ostalnye-geimery-otneslis-k-nemu-s-ostoroznym-skepticizmom)
- No released LLM diplomacy mod for HOI4 or Stellaris was found. A 2023 Stellaris Steam thread only discussed the idea. — [Steam discussion](https://steamcommunity.com/app/281990/discussions/0/3826415752022692580)

**10. Epoch: Alternate History (itch.io, markusaw)**
- A free indie alternate-history grand strategy game. Each playthrough produces a different history shaped by AI leader personalities and the player's choices. A competitor's blog calls it "rough in places". — [itch.io](https://markusaw.itch.io/epoch) (not fetchable; from search summary); [Altworld blog](https://altworld.io/blog/games-like-pax-historia)

**11. Chronostates (chronostates.io)**
- An AI-powered interactive fiction / "worldbuilding engine in a game format" built around alternate history. Sample scenarios are free and the site pushes subscriptions. — [intfiction.org thread](https://intfiction.org/t/chronostates-is-a-worldbuilding-engine-in-a-game-format/79188) (via search summary)

**12. Altworld (altworld.io)**
- A browser game where you play a person inside an alternate timeline, not a nation. It markets itself as a "free Pax Historia alternative" and runs SEO comparison blogs. — [Altworld](https://altworld.io/); [Altworld alt page](https://altworld.io/play/pax-historia-alternative)

**13. The Fate of Nations (fateofnations.org)**
- A PDF rulebook you play with any major LLM acting as "referee". It is not a hosted game. — [fateofnations.org](https://fateofnations.org/) (search snippet)

**14. Lesser and adjacent entries**
- Geopolitics-Game (LuphiweS): a Risk-like browser game that uses Gemini only for battle commentary, with a fallback phrase on 503 errors. — [GitHub](https://github.com/LuphiweS/Geopolitics-Game)
- Blink.new "remix" templates (Geopolitica Origins, GeoSandbox, World Geopolitics AI Game) are vibe-coded starter apps, not finished games. — [Blink](https://blink.new/p/geopolitic-origins-game-yfr859g9)
- GeoGPT: Global Power Play, a custom GPT strategy sim. — [yeschat](https://www.yeschat.ai/gpts-2OToEhrMR9-GeoGPT-Global-Power-Play)
- Jenova.ai publishes many SEO "AI civilization/diplomacy game" pages (play in plain language, any era). These are promotional. — [Jenova](https://www.jenova.ai/en/resources/ai-diplomacy-game)
- Friends & Fables (fables.gg): a 5e-style AI game master ("Franz"). It is RPG-focused, not strategy. Early-access beta with a free tier of about 5–25 AI turns/day. Paid-tier prices conflict across sources ($9.95 legacy Explorer plan; $19.95–$39.95 quoted by a competitor). — [fables.gg pricing](https://fables.gg/pricing); [legacy pricing](https://legacy.fables.gg/pricing)
- PYTHON: KINGDOM WARS (Steam, 24 Oct 2026): you script units in Python against opponents pre-generated by an LLM, so no LLM runs live. — [Steam](https://store.steampowered.com/app/4726830)
- Non-LLM 2026 grand-strategy look-alikes that show up in searches but should NOT be counted as LLM games: Global Protocol: New World Order, Age of Borders, Ages of Conflict. — [Steam Global Protocol](https://store.steampowered.com/app/4500270/Global_Protocol:_New_World_Order/)

**Industry context:** In Dec 2026 Paradox Interactive confirmed that its studios use generative AI (including Claude) in development. This followed backlash over AI-sounding event text in the CK3 "Silk & Silver" DLC, which drew negative Steam reviews. This is about AI used in development, not LLMs at runtime. — [GamingOnLinux](https://gamingonlinux.com/2026/12/paradox-interactive-confirm-theyre-all-in-on-ai-across-their-games-and-teams/); [PC Gamer](https://www.pcgamer.com/au/games/strategy/europa-universalis-5s-game-director-says-hes-trying-to-save-jobs-with-ai-as-more-paradox-devs-defend-using-claude-dont-f-cking-call-this-corporate-greed/)

### Inferences
- Most of the shipped products are small web or indie projects. Big studios use AI in production but have not shipped runtime LLM diplomacy. That leaves room for a Pax-Historia-like product, and also means there is little comparative player data.
- Global Conflict Simulator (local LLMs, one-off $19.99 price) is the clearest commercial counter-model to credit or token-based hosted games.

### Gaps
- Could not confirm launch dates, pricing or models for Paper Borders, geopolitics.online, Epoch or Chronostates, because their pages were blocked.
- Found no data on how AI Dungeon or Hidden Door are used for strategy scenarios.
- Could not identify which LLM Global Conflict Simulator ships locally.
- "AltHistAI" appears in Altworld's list but could not be found independently.

## Q2. How are these interfaces laid out?

### Takeaway
The best-documented design (worldline) is **map-centric**: a central map, a turn bar at the top, an event chronicle at the bottom, side panels for orders and diplomacy chat, and a per-turn report. The research harnesses (AI Diplomacy) use a 3D map with a chat window and a standings board. Alt-history products like Chronostates and Altworld are **text-centric**, and mods put LLM output inside the host game's native event popups.

### Cited Findings
- worldline: map in the centre, turn bar on top, chronicle/log at the bottom, an orders panel with last turn's verdict for each order beside the input box, diplomacy chats (1:1 and group), a turn report screen, an advisor that writes letters with charts, map modes (relations, organisations, wars, GDP, stability), a lobby where nations are claimed on the map, and a separate /editor. — [GitHub worldline](https://github.com/gazarrillo/worldline)
- AI Diplomacy visualiser (`ai_animation/`): a 3D map with phase-by-phase playback, a diplomatic chat window, a supply-center standings board and sound effects. A separate React UI lets humans play against bots or replay games, and there is a Twitch streamer component. — [GitHub AI_Diplomacy](https://github.com/GoodStartLabs/AI_Diplomacy)
- Whispers in the Court: LLM output comes back into EU5 as ordinary game events and effects, so the native map UI stays and the LLM appears as event and dialogue windows. — [top-mods.com](https://top-mods.com/mods/europa-universalis-5/missions-events/19045-wic-ai-mod-infinite-events-and-possibilities.html)
- Chronostates is an "interactive fiction" engine, which implies a text-first layout. — [intfiction.org](https://intfiction.org/t/chronostates-is-a-worldbuilding-engine-in-a-game-format/79188)

### Inferences
- A recurring pattern: map in the centre, free-text order box, a structured per-order verdict, a chronological event feed, and chat threads per nation. That is close to Pax Historia's model. An "orders with verdicts" panel looks like a good way to show the AI's validation to the player.

### Gaps
- No screenshots or layout descriptions were obtainable for Paper Borders, geopolitics.online, Global Conflict Simulator or Three Kingdoms.

## Q3. How do they handle free text, consistency, time, AI nations, memory, multiplayer, UGC and cost?

### Takeaway
The main pattern is **"LLM proposes, deterministic engine disposes"**. Examples: worldline's rules engine, Paper Borders' "deterministic rules engine decides every battle and every deal", Vox Deorum's LLM-for-strategy and algorithm-for-tactics split, and CICERO's language model combined with a planner. Long-game memory is handled with rolling summaries.

### Cited Findings
- **Validation:** worldline checks every AI-proposed effect against world state and refuses or scales down what the state doesn't allow. It feeds refused and scaled-down effects into the next turn's prompt so the model stays in line with the map. — [GitHub worldline](https://github.com/gazarrillo/worldline)
- **Structured outputs:** worldline's resolver produces events with structured effects. AI Diplomacy uses robust JSON parsing, retries, fallback logic and BFS pathfinding context sent as XML, and counts invalid moves per model. — [worldline](https://github.com/gazarrillo/worldline); [AI_Diplomacy](https://github.com/GoodStartLabs/AI_Diplomacy)
- **Deterministic adjudication:** Paper Borders: "AI characters talk; a deterministic rules engine decides every battle and every deal." — [paperborders.world snippet](https://paperborders.world/)
- **Hybrid control:** Vox Deorum has the LLM do macro strategy and passes tactics to algorithmic or RL subsystems. — [arXiv 2512.18564](https://arxiv.org/abs/2512.18564v1)
- **Time:** worldline uses turns with configurable length, scheduled dates such as elections, multi-turn projects with milestones, and host rewind or pause-at-event. AI Diplomacy uses the board game's phases (e.g. S1902M), with N negotiation rounds before orders and an optional planning phase. — [worldline](https://github.com/gazarrillo/worldline); [AI_Diplomacy](https://github.com/GoodStartLabs/AI_Diplomacy)
- **Autonomous AI nations:** worldline's World Director plans AI governments' moves every turn, and AI governments start conversations when events give them a reason. Leaders fall, governments collapse, and new nations form. geopolitics.online's AI runs budgets, construction, arms, diplomacy and war for every non-player country. — [worldline](https://github.com/gazarrillo/worldline); [geopolitics.online snippet](https://geopolitics.online/)
- **Memory:** worldline summarises the chronicle every 5 turns into an "earlier history" entry and gives each player a fog-of-war view. AI Diplomacy gives each agent a private diary (negotiation, order reasoning and phase analysis entries), consolidated with Gemini Flash (yearly or every two years; the docs are inconsistent). Context = last 40 entries + relationships on a 5-point Enemy→Ally scale + goals. — [worldline](https://github.com/gazarrillo/worldline); [AI_Diplomacy](https://github.com/GoodStartLabs/AI_Diplomacy)
- **Multiplayer:** worldline offers an invite link, spectators, a "ready" system and taking over a new nation after yours falls. Global Conflict Simulator supports 2–8 players over online or LAN. — [worldline](https://github.com/gazarrillo/worldline); [IndieDB](https://www.indiedb.com/games/global-conflict-simulator)
- **UGC/scenarios:** worldline has a scenario editor and full-game JSON export/import. Whispers in the Court has editable prompts. — [worldline](https://github.com/gazarrillo/worldline); [top-mods](https://top-mods.com/mods/europa-universalis-5/missions-events/19045-wic-ai-mod-infinite-events-and-possibilities.html)
- **Cost control:** worldline uses a host-chosen model chain that defaults to OpenRouter free models and falls back to a cheap paid model, plus summarisation to bound context. Players share the server's keys. Global Conflict Simulator runs LLMs locally with no subscription. Friends & Fables meters daily AI turns on its free tier. AI Diplomacy has per-model token limits. Pax Historia uses a token system (for comparison). — [worldline](https://github.com/gazarrillo/worldline); [Kotaku](https://kotaku.com/games/global-conflict-simulator); [fables.gg](https://fables.gg/pricing); [AI_Diplomacy](https://github.com/GoodStartLabs/AI_Diplomacy); [openhistoria.com](https://openhistoria.com/pax-historia-alternative/)
- **Small models are viable:** a 24B model can reliably complete full-press Diplomacy games with a good harness and no fine-tuning. — [AAAI paper](https://ojs.aaai.org/index.php/AAAI/article/view/41067)

### Inferences
- Showing refused or scaled effects to both the model and the player (a "verdict" for each order) is a concrete fix for drift and for power creep.
- Fixed-size, rolling diary or summary memory is the common answer to long histories.

### Gaps
- Commercial titles (Global Conflict Simulator, Three Kingdoms) do not publicly document their validation or memory design.

## Q4. How have players received these games, and what do they criticise?

### Takeaway
There is little player-review data for these LLM strategy games specifically. Available evidence: models show strong "personalities" (o3 deceives, Claude stays cooperative and loses), which suggests that **model choice shapes difficulty** and that aligned or sycophantic models may make soft opponents. Players reacted to the EU5 LLM mod with skepticism, and AI-generated content in Paradox DLC drew review-bombing.

### Cited Findings
- Claude 4 Opus "tried too hard to be diplomatic", refused to betray anyone and lost. o3 won by lying. This suggests cooperative models are weak adversaries. — [AOL/Business Insider](https://www.aol.com/anthropics-claude-plays-peace-over-194029544.html)
- Vox Deorum: LLM play styles "diverge substantially" from algorithmic AI and from each other, and are competitive but not clearly better. — [arXiv](https://arxiv.org/abs/2512.18564v1); [HackerNoon](https://hackernoon.com/the-game-ai-problem-computers-were-never-built-to-solve)
- EU5 Whispers in the Court mod was met with "cautious skepticism". — [Shazoo](https://shazoo.ru/2026/10/03/191685/poklonnik-europa-universalis-5-sozdal-ii-mod-s-vozmoznostiu-samomu-pisat-zakony-ostalnye-geimery-otneslis-k-nemu-s-ostoroznym-skepticizmom)
- Stellaris players in 2023 judged cheap LLMs adequate for flavour text but said real gameplay impact would need deeper rework. — [Steam discussion](https://steamcommunity.com/app/281990/discussions/0/3826415752022692580)
- Backlash against generative AI content in strategy games: the CK3 Silk & Silver "AI slop" text led to negative Steam reviews across Paradox titles in Dec 2026. — [GamingOnLinux](https://www.gamingonlinux.com/2026/12/trouble-in-paradox-land-as-ai-slop-text-makes-its-way-into-crusader-kings-iii-silk-silver/); [GamingOnLinux](https://gamingonlinux.com/2026/12/paradox-interactive-confirm-theyre-all-in-on-ai-across-their-games-and-teams/)
- Research: AdvGameBench found that over-correction and excessive resource use hurt LLM performance in strategy games, with one model winning only 25.6% of matches. — [arXiv 2506.12012](https://arxiv.org/html/2506.12012v1)

### Inferences
- The "player always wins" problem probably comes from sycophantic, cooperative models acting as both referee and opponents. Deterministic adjudication (Paper Borders, worldline) and separating the referee role from the rival-AI role are the mitigations seen so far.
- Strategy players are hostile to anything that looks like "AI slop", so LLM games need visible rules and consistency to be taken seriously.

### Gaps
- No Reddit/HN threads or press reviews about hallucinations, latency or cost complaints for these specific games could be retrieved. The searches returned academic papers instead. Steam review scores for Global Conflict Simulator and Three Kingdoms were not available.
