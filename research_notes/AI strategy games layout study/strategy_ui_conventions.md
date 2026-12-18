# UI/UX Layout Conventions of Map-Centric Grand Strategy Games, Applied to LLM-Driven Strategy Games

Research date: 2026-12-18. Method: web search only. The fetch tool could not reach forum.paradoxplaza.com, paradoxinteractive.com or cloudscape.design from this session: those hosts are outside the session's allowed network domains. So Paradox dev-diary content below comes from search-result summaries of those pages, not full-text reads. Treat exact wording as approximate.

Labels used below:
- "Cited Findings" have a source URL.
- "Inferences" are my synthesis or opinion.
- Statements marked "(unverified, general knowledge)" are widely known conventions that I did not confirm with a source in this session.

---

## 1. Common screen anatomy: where elements sit and why

### Takeaway
Paradox titles share one anatomy. A dense **top bar** carries date, speed and resources. The **outliner** is a pinnable list on the right edge. **Alerts and notifications** sit near the top. **Context panels** (nation, province, character) open over the map, usually from the left. The map stays the persistent backdrop. Paradox's stated UX principles are "the right information at the right time", "clear feedback about cause and effect", and "clearly separate actions from information".

### Cited Findings
- **Victoria 3 UX pillars.** Dev Diary #29 (UX designers Henrik and Aron) sets out three pillars: "The right information at the right time", "Clear feedback about cause and effect", and "Clearly separate Actions from Information". The stated aim is to make the game easier to access so that its systems can be deeper. — [Vic3 Dev Diary #29](https://admin-forum.paradoxplaza.com/forum/developer-diary/victoria-3-dev-diary-29-user-experience.1506484)
- **Nested tooltips.** The same diary calls nested tooltips the "one piece of technology we can not see this game without". It credits Crusader Kings III with popularizing them. They are used for game concepts and for breakdowns of numbers. Tooltip locking is configurable: "Mouse Tendency, Timer Lock, or Action Lock". — [Vic3 Dev Diary #29](https://forum.paradoxplaza.com/forum/developer-diary/victoria-3-dev-diary-29-user-experience.1506484/page-5)
- **Feedback tools.** Vic3 also uses real-time predictions, such as the weekly balance shown when you change a production method, and line graphs of values over time. — [Vic3 Dev Diary #29](https://admin-forum.paradoxplaza.com/forum/developer-diary/victoria-3-dev-diary-29-user-experience.1506484)
- **History of the outliner.** Paradox says "the outliner made its first appearance in EU3, and has been an invaluable tool for our games since then." — [Paradox dev diary (2009)](https://forum.paradoxplaza.com/forum/threads/development-diary-29-20th-of-may-2009.405217/)
- **Vic3 outliner rework (Dev Diary #104, patch 1.6):**
  - Added tabs: Pinned, Economy, Politics, Diplomacy, Military and All, plus a user-defined Custom tab.
  - Added a Countries entry showing rank, attitude toward you, and relations.
  - Items such as Political Movements and Diplomatic Plays can now be unpinned.
  - Notifications can be moved to the left side of the outliner.
  - Players asked for outliner settings to persist across new games.
  - Source: [Vic3 Dev Diary #104](https://forum.paradoxplaza.com/forum/developer-diary/victoria-3-dev-diary-104-quality-of-life-improvements-in-1-6.1622790/)
- **Vic3 Dev Diary #74 (patch 1.2):** added pinnable Goods and non-military Characters. Interest Groups show an Approval value. Tooltips were repositioned so players can move into a nested tooltip without accidentally opening another one. — [Vic3 Dev Diary #74](https://www.paradoxinteractive.com/games/victoria-3/news/dev-diary-74-ux-improvements)
- **Vic3 Dev Diary #117.** Common actions such as Go-to country, Pin country to Outliner and Zoom-to country moved into panel headers as icon buttons. — [Vic3 Dev Diary #117](https://admin-forum.paradoxplaza.com/forum/developer-diary/victoria-3-dev-diary-117-the-ux-of-sphere-of-influence.1677959/post-29630047)
- **EU5 top bar.** Forum players described the EU5 top bar as "information-dense" and presenting "all the info I need at a glance". Some felt the UI resembled Vic3/CK3 more than EU4. (Player opinion.) — [Paradox forum thread](https://admin-forum.paradoxplaza.com/forum/threads/3d-map-and-ui-reveals.1742852)
- **EU5 alerts.** A recurring launch complaint was the sheer number of alerts across the top of the screen early in a game. Update 1.1 (Rossbach) addressed this with hidden alerts. — [GameWatcher](https://www.gamewatcher.com/news/europa-universalis-5-rossbach-update-1-1-hidden-alerts-army-navy-templates-quality-of-life-changes)
- **HOI4 top panel.** It shows the current date and a five-step speed scale. — [GamePressure HOI4 interface guide](https://www.gamepressure.com/heartsofiron4/interface/z78eb8)
- **Civilization VII cautionary tale:**
  - At launch the UI was widely criticized. Steam early reviews were about 44% positive, and the UI was a major complaint. — [GamesRadar](https://gamesradar.com/games/strategy/civilization-7-devs-looking-into-feedback-as-hardcore-4x-fans-blast-the-game-on-steam-with-44-percent-positive-early-reviews-ripping-into-bad-ui)
  - Firaxis called the UI "our top priority". — [PC Gamer](https://www.pcgamer.com/games/strategy/as-civilization-7-languishes-with-a-mixed-rating-on-steam-developers-say-theyre-looking-into-feedback-about-its-wildly-unpopular-ui)
  - Update 1.1.0 refined tooltips and notifications. — [CGMagazine](https://www.cgmagonline.com/news/civilization-vii-quality-of-life-updates)
  - Aftermath warned that "bad UI" became a catch-all for deeper design problems. — [Aftermath review](https://aftermath.site/civilization-vii-review/)

### Typical placements (unverified, general knowledge; consistent with the sources above)

| Element | Typical position | Why |
|---|---|---|
| Top bar | Top edge | Always visible. Shows nation flag/name, resources, date and speed. |
| Speed and pause controls | Top right in Paradox titles | — |
| End Turn button | Bottom right in Civilization | — |
| Outliner | Right edge, collapsible list | Pinned armies, provinces, characters and ongoing plays. |
| Alerts | Row of icons under or inside the top bar | Click to act, right-click to dismiss. |
| Event popups | Modal or semi-modal windows, center or near center | Flavor text, an illustration, and 1–3 option buttons with effect tooltips. |
| Nation, province and character panels | Slide in from the left | Leave the map centre visible. |
| Ledger and macro-builder | Full-screen or large overlay | Tables and statistics. |
| Minimap and map-mode buttons | Bottom right | — |

### Inferences
- The recurring principle is: map in the centre and always visible; persistent status at the top; persistent "things I am tracking" on one side; transient detail panels on the other side; modals only for decisions.
- Vic3's outliner arc shows that players want tabs, custom pinning and persistence. That is directly applicable to an "event log" panel: let it be filtered and pinned, not only scrolled.
- EU5 and Civ VII show that alert volume and notification clarity are top complaint areas. Notification triage (dismiss, hide category, priority) should be designed early.

### Gaps
- I could not read the full Vic3 Dev Diary #30 (UI overview) or EU5 Tinto Talks UI diaries, because the hosts were blocked. Exact element positions with screenshots are not verified. [gameuidatabase.com](https://www.gameuidatabase.com) would be the best source for screenshots but was not retrieved.
- No sourced detail was found on ledger designs or on Stellaris or Total War campaign-map layouts.

---

## 2. Map presentation: map modes, borders, labels, selection, zoom

### Takeaway
Paradox maps change information density with zoom:
- CK3 goes from terrain detail, to a political "Realms" layer, to a stylized "paper map" when zoomed far out.
- Many map modes (dozens in EU5) are switched with buttons or F-keys.

### Cited Findings
- **CK3 zoom levels.** CK3 shows the map at three zoom levels. "When zoomed far out, the map will turn into an actual paper map." — [CK3 Dev Diary #2](https://admin-forum.paradoxplaza.com/forum/developer-diary/ck3-dev-diary-2-the-medieval-map.1274052/post-25989678)
- **CK3 labels by zoom.** Zoomed in, the realm colors are stripped and county names plus terrain are shown. Zooming out moves to the Realms (political) layer, then to the paper map. The paper map shows only independent realms, with no vassal breakdown. — [CK3 Dev Diary #25: Map features and map modes](https://forum.paradoxplaza.com/forum/threads/ckiii-dev-diary-25-map-features-and-map-modes.1388210/)
- **Player pushback.** Some players disliked zoom-locked modes and asked for terrain, political and paper views as separate buttons. — [CK3 Dev Diary #2 thread](https://admin-forum.paradoxplaza.com/forum/developer-diary/ck3-dev-diary-2-the-medieval-map.1274052/page-4)
- **Zoom and detail.** CK3 changes the amount of information shown depending on zoom. — [Paradox CK3 console dev diary #3](https://www.paradoxinteractive.com/games/crusader-kings-iii/news/ck3-console-dev-diary-3-uiux-and-controls)
- **EU5 map modes.** EU5 has "dozens of map modes". — [PC Gamer EU5 review](https://www.pcgamer.com/games/strategy/europa-universalis-5-review)
  - Update 1.1 added Economical Base, Potential Tax Base, Market Food Balance, Threat, Coalition and Rivers modes. — [GameWatcher](https://www.gamewatcher.com/news/europa-universalis-5-rossbach-update-1-1-hidden-alerts-army-navy-templates-quality-of-life-changes)
  - A fan wiki lists hotkeys F1 political, F2 terrain, F3 trade, F4 control and F5 development. This is unofficial. — [EU5 fan wiki](https://europa-universalis-v-wiki.pages.dev/reference/map-modes-ui-guide)
- **Vic3 "zoom-to" action.** Vic3 added "Zoom-to country" as a header action, linking panels back to the map. — [Vic3 Dev Diary #117](https://admin-forum.paradoxplaza.com/forum/developer-diary/victoria-3-dev-diary-117-the-ux-of-sphere-of-influence.1677959/post-29630047)

### Inferences
- **Map modes for a browser LLM game:**
  - Minimum set: Political (default), Diplomatic (colored by the selected nation's relations/attitude toward others), Terrain, and possibly an "AI changes this turn" highlight mode. That last one is the novel mode for LLM games.
  - Switch with a compact button strip plus number-key hotkeys.
- **Labels and zoom.** Nation names should be curved, large labels at low zoom. Province names should appear only at higher zoom. Borders should be thicker for nations than for provinces.
- **Selection feedback** (unverified, general knowledge):
  - Selection: highlight outline plus a slight fill brighten.
  - Hover: a lighter outline.
  - Hover tooltip with owner, name and key stats. Click opens the side panel.
- Avoid locking map modes to zoom alone. The CK3 feedback suggests players want an explicit choice.

### Gaps
- No sourced specifics were found on border-rendering techniques (e.g., distance-field borders), label-placement algorithms, or Stellaris or Total War map views.

---

## 3. Time and turn controls; how results are surfaced

### Takeaway
- Real-time-with-pause games (Paradox) put date plus pause and speed controls in the top bar. Event popups and alerts interrupt or flag events.
- Turn-based games use an End Turn button and per-turn notifications.
- Browser persistent-world games (Supremacy 1914) use a newspaper-style digest of what happened "in your absence". This is a close analogue for an LLM game's turn summary.

### Cited Findings
- **HOI4.** The top panel offers date display and five speed steps. Hotkeys include an active-pause key. — [GamePressure interface](https://www.gamepressure.com/heartsofiron4/interface/z78eb8); [GamePressure controls](https://www.gamepressure.com/heartsofiron4/controls/z88eb9)
- **Supremacy 1914's "Daily European" newspaper:**
  - It is the game's main information hub for "what is happening in your absence".
  - It auto-reports building completions, war casualties, damaged buildings, captured capitals, revolts, trades and diplomatic-status changes.
  - It also carries player-written articles (public "official government communication") and rankings.
  - Sources: [Yekbot S1914 diplomacy guide](https://www.yekbot.com/supremacy-1914-diplomacy-guide/); [Supremacy 1914 wiki mirror](https://ipfs.aleph.im/ipfs/QmXoypizjW3WknFiJnKLwHCnL72vedxjQkDDP1mXWo6uco/wiki/Supremacy_1914.html)
- **Diplomacy (Backstabbr).** Orders are submitted, then "processes all the orders at the same time". Illegal orders are accepted and simply fail at adjudication. — [Backstabbr How To Play](https://www.backstabbr.com/how-to-play)
- **Civ VII notification failures.** Players reported notifications that are "annoying to click through" yet "disappear without any reason". Unit damage taken outside your turn went unreported. Warnings fired for non-issues while real attacks went unflagged. — [Steam discussion](https://steamcommunity.com/app/1295660/discussions/2/570371162116298772); [ComicBook](https://comicbook.com/gaming/news/civilization-7-build-notifications-ui-issues)

### Inferences
- An LLM game that resolves free-text actions per turn is structurally closest to **simultaneous-order adjudication** (Diplomacy) plus a **newspaper digest** (Supremacy). Recommended pattern:
  1. Planning phase: draft actions plus diplomacy chat.
  2. "End Turn / Submit" button, prominent and bottom-right of the action panel.
  3. Resolution state with progress (see §6).
  4. A **turn report**: a headline digest such as "The Daily Chronicle — 1 March 1914". It is grouped into Your actions (accepted / modified / rejected), World events, and Diplomacy. Each item links to the map location.
  5. Results persist in the left event log so nothing "disappears without reason", unlike the Civ VII failure.
- If there is a time-based mode, use Paradox-style pause plus 3–5 speeds in the top bar. Turn-based is simpler for LLM latency.

### Gaps
- No primary source was found on Total War's end-turn summary or Civ VI turn-blocking notifications. Call of War's newspaper was not confirmed (it is assumed similar to Supremacy's, since both come from the same publisher, Bytro).

---

## 4. Diplomacy UI patterns

### Takeaway
Diplomacy UIs are typically:
- relation/attitude indicators on nation panels and lists, as in Vic3's outliner entry showing rank, attitude and relations;
- structured proposal screens for deals;
- in web Diplomacy clients, free-form "press" chat beside the map.

### Cited Findings
- **Vic3.** The outliner Countries entry shows rank, attitude toward you, and relations. — [Vic3 Dev Diary #104](https://forum.paradoxplaza.com/forum/developer-diary/victoria-3-dev-diary-104-quality-of-life-improvements-in-1-6.1622790/)
- **Backstabbr:**
  - During the order phase, players "communicate with the other players via press" and issue commands to units by clicking units on the map. S and C hotkeys are used for support and convoy. — [Backstabbr How To Play](https://www.backstabbr.com/how-to-play)
  - Backstabbr launched in 2011 and has a Sandbox mode. — [Internet Diplomacy (wiki mirror)](https://www.chise.org/ipfs/QmXoypizjW3WknFiJnKLwHCnL72vedxjQkDDP1mXWo6uco/wiki/Internet_Diplomacy.html)
- **webDiplomacy** has a chat box, with text-based orders behind an icon. — [Internet Diplomacy (wiki mirror)](https://ipfs.aleph.im/ipfs/QmXoypizjW3WknFiJnKLwHCnL72vedxjQkDDP1mXWo6uco/wiki/Internet_Diplomacy.html)
- **Supremacy 1914** has per-nation diplomatic status. Public newspaper articles act as official communications. — [Bytro help: diplomacy](https://bytro.helpshift.com/hc/en/3-supremacy-1914/faq/7-what-is-diplomacy-and-how-does-it-work); [Yekbot guide](https://www.yekbot.com/supremacy-1914-diplomacy-guide/)

### Inferences
- For an LLM game, diplomacy chat with AI-controlled nations fits the **Diplomacy press model**: one chat thread per nation (or per group), plus a public "world press" channel (as in the Supremacy newspaper).
  - Show an attitude badge (e.g., Friendly / Neutral / Hostile, with a numeric score in a tooltip) in each thread header.
- Structured agreements (treaties, alliances) should be confirmable artifacts. When the LLM proposes or accepts a deal in chat, render it as a card with "Accept / Reject / Counter". Do not leave it only in prose. This follows Vic3's "separate actions from information" pillar.

### Gaps
- No sourced details were found on Backstabbr's press-panel layout (side vs. tabbed), EU/HOI diplomacy-screen anatomy, or CK3's scheme/relation icons.

---

## 5. Mobile and tablet adaptation

### Takeaway
- Successful strategy ports keep the map full-screen and turn side panels into toggleable sheets or menus.
- Apple requires touch targets of at least 44×44 points, and recommends split views/sidebars in regular width with layouts that adapt to narrower widths.
- Menu-heavy strategy UI ports to touch well. Fine map manipulation (unit moves) and small-screen detail are the pain points.

### Cited Findings
- **Apple touch targets.** Apple HIG says to "maintain a minimum tappable area of 44x44 points for all controls" on touch screens. — [Apple HIG Layout](https://developer-rno.apple.com/design/human-interface-guidelines/foundations/layout); [Apple design tips](https://developer.apple.com/design/tips)
- **Apple split views:**
  - Split views commonly show a sidebar for navigation.
  - "Since iPad windows are fluidly resizable", design split views at multiple widths.
  - Keep pane sizes such that the divider stays visible.
  - Source: [Apple HIG Split views](https://developer.apple.com/design/human-interface-guidelines/split-views.md)
- **WCAG target size.** WCAG 2.5.5 is the web analogue for target size (44×44 CSS px at level AAA). — [W3C Understanding Target Size](https://www.w3.org/WAI/WCAG21/Understanding/target-size.html)
- **Civ VI on iPad:**
  - Touch controls "pretty much directly translate the point-and-click interface". — [TouchArcade 2017](https://toucharcade.com/2017/12/21/sid-meiers-civilization-vi-for-ipad-review/)
  - The menu-laden interface suits touch "possibly even more so than a mouse". Choosing production/research is easiest; moving units is less so. — [AppleInsider](https://appleinsider.com/articles/18/08/22/hands-on-there-need-to-be-more-games-like-civilization-vi-on-ipad)
  - On iPhone, a con was "hard to see detail on smaller screens". — [Macworld](https://www.macworld.com/article/3310235/gaming/civilization-vi-iphone-review.html)
- **Supremacy 1914 Unity "Definitive Edition" (2025):**
  - It was "rebuilt from the ground up" with a remastered UI. — [App Store](https://apps.apple.com/app/id1450824654)
  - A side-menu redesign aimed to be more readable "while using less screen space". — [Unity Check-In](https://www.playsupremacy.com/en/news/1914/unity-check-in)
  - Some players criticized the new colors and small icons versus the legacy high-contrast UI. — [Supremacy forums](https://www.playsupremacy.com/en/forums/1914/1914-news-updates/supremacy-1914-live-release-and-beyond-e0ca929d)
- **CK3 console.** CK3 console (Lab42) found "no set standard for UI and controls for Grand Strategy Games on console".
  - It used a control hierarchy: shoulder buttons for the top-level Command Bar and bumpers for sub-menu tabs.
  - It dropped a virtual mouse.
  - Nested tooltips sit behind a dedicated tooltip mode.
  - Sources: [CK3 Console Dev Diary #3](https://www.paradoxinteractive.com/games/crusader-kings-iii/news/ck3-console-dev-diary-3-uiux-and-controls); [TheSixthAxis review](https://thesixthaxis.com/2022/03/29/crusader-kings-3-console-review)

### Inferences
Collapse rules for a three-column (log | map | actions/chat) layout:
- **≥1280px:** all three columns, side columns resizable or collapsible.
- **~768–1279px (tablet):** the map plus one docked side panel. The other panel becomes an overlay drawer, toggled from the top bar.
- **<768px (phone):**
  - Full-screen map with a bottom tab bar: Map / Log / Actions / Chat.
  - Panels appear as bottom sheets at half or full height, with the map still peeking above.
  - The action composer pins above the keyboard.
- Replace hover tooltips with tap-to-select plus an info sheet. Long-press can open the "nested" detail (the console tooltip-mode analogue).
- Keep high contrast and large icons. The Supremacy feedback shows that small icons and low contrast are criticized.

### Gaps
- Polytopia and Civilization VII mobile/Switch layout specifics were not researched due to the tool-call budget. No sourced data was found on Paradox titles on tablets beyond console.

---

## 6. LLM-specific UX

### Takeaway
The settled patterns are:
- Stream text so reading starts early.
- Pair loading indicators with stage text.
- Offer cancel for anything over ~10 s.
- Provide Regenerate/Retry (ideally a browsable "retry stack"), Undo/Redo, and diff-style "what changed" views.
- Count regenerations transparently against any usage budget.

AI Dungeon is the closest game precedent: Continue / Retry / Undo / Erase-to-Here, a Retry Stack, a Redo control, and a removal history.

### Cited Findings
- **Response-time thresholds.** The classic Nielsen limits are ~0.1 s for "instant", ~1 s to keep flow, and ~10 s before attention drifts. Chat-style AI often falls in the seconds to tens-of-seconds band. — [arXiv 2604.06183](https://arxiv.org/html/2604.06183); [uxdesign.cc "The waiting problem in AI products"](https://uxdesign.cc/the-waiting-problem-in-ai-products-e7c11fd5a825)
- **Streaming:**
  - Streaming lets users begin reading before the full response arrives, reducing perceived loading time. It applies to text, not images or charts. — [SAP Fiori AI busy state](https://www.sap.com/design-system/btp/patterns/generative-ai/ai-busy-state/usage)
  - Elastic concluded streaming is "essential for acceptable user experience". — [Elastic Search Labs](https://www.elastic.co/pt/search-labs/blog/genai-elastic-elser-chat-interface)
- **Loading states.** Cloudscape (AWS) says to pair loading indicators with visible loading text. Without streaming, show the loading avatar and text for both "processing" and "generation" stages. — [Cloudscape GenAI loading states](https://cloudscape.design/patterns/genai/genai-loading-states/) (via search summary)
- **Cancel and accessibility.** Operations over ~10 s need a clearly signposted cancel. Streaming text is problematic for screen readers. — [tianpan.co "Agent loading state"](https://tianpan.co/blog/2026-04-16-agent-loading-state-45-second-ux-abyss); [bhaskarjha genai-notes](https://bhaskarjha-com.github.io/genai-notes/applications/ai-ux-patterns.html)
- **Regenerate:**
  - Cloudscape documents response regeneration in chat. — [Cloudscape response regeneration](https://cloudscape.design/gen-ai/patterns/response-regeneration/)
  - SAP says to notify users before overwriting content and to provide easy revert (Undo). — [SAP Fiori Regenerate](https://www.sap.com/design-system/fiori-design-web/v1-154/ui-elements/regenerate/usage)
  - See also [Shape of AI: Regenerate](https://www.shapeof.ai/patterns/regenerate).
- **Diff and undo:**
  - Diff highlighting between regenerated versions; for document-like work, a "side-by-side diff view, not a chat". — [bhaskarjha genai-notes](https://bhaskarjha-com.github.io/genai-notes/applications/ai-ux-patterns.html)
  - Undo/redo over the last ~10 steps, citing Claude's "Undo / Accept All" and VS Code Copilot's Keep/Undo. Granular control beats "try again". — [Telerik blog](https://www.telerik.com/blogs/ai-ux-patterns-user-control)
  - Show the process after a task finishes. — [LogRocket](https://blog.logrocket.com/ux-design/new-design-patterns-products-ai-features)
- **AI Dungeon controls:**
  - **Continue** generates more without the player acting.
  - **Retry** produces another version. Repeated retries form a "Retry Stack" to choose from, and Retry consumes an action credit like Send.
  - **Undo** removes the latest action and is repeatable.
  - **Erase to Here** truncates from a point, and is itself undoable.
  - **Redo** restores what Undo or Retry removed. A history view lets players restore removed entries.
  - Sources: [AI Dungeon help: How to play](https://help.aidungeon.com/faq/how-to-play); [Erase to Here](https://help.aidungeon.com/faq/what-is-erase-to-here); [Product updates](https://help.aidungeon.com/product-updates)
  - The help pages are partly inconsistent: one older page says Retry removes the last action.
- **Cost transparency.** AI Dungeon makes the cost explicit (Retry uses an action credit, same as Send). — [AI Dungeon help](https://help.aidungeon.com/faq/how-to-play)

### Inferences
LLM resolution UX for a strategy game:
1. **Submission.** Once the player submits actions, freeze them as "pending orders" cards in the right panel. Show a staged status, for example: "Interpreting orders…", "Resolving conflicts…", "Writing chronicle…". Use real stages if the backend has them. Include a Cancel button after a few seconds.
2. **Streaming.** Stream the narrative into the turn report (or the left log) while map changes apply in a batch at the end. Partial state changes on the map mid-stream would be confusing. Provide a "skip to result" or "show all" button and a non-streamed accessible version.
3. **Adjudication transparency.** For every player action, show a verdict chip: Accepted / Partially accepted / Rejected. Include a one-line reason (e.g., "Rejected: insufficient naval capacity") and the concrete state deltas (territory, resources, relations). This is the LLM analogue of Vic3's "clear feedback about cause and effect".
4. **Map diff.** Offer a temporary "Changes this turn" map mode with changed provinces outlined or pulsed. Clicking a log entry flies the map to the location (Vic3 "zoom-to").
5. **Regenerate and undo:**
   - Allow "Regenerate turn" (a retry stack showing versions 1/3, 2/3…) before the turn is committed.
   - Allow "Undo turn" to the last checkpoint in single-player.
   - Disable both in multiplayer once others have seen results, and say why.
   - Warn before overwriting (SAP pattern).
6. **Cost.** If there are generation credits or tokens, show the remaining budget in the top bar and label regenerate buttons with their cost ("Regenerate · 1 credit").
7. **Prompt-boundary clarity.** Mark which text is player input vs. AI narrative vs. system/rule outcomes (e.g., italic narrative, monospace or chip deltas). This keeps "information" separate from "actions".

### Gaps
- I found no primary NN/g article specifically on streaming/latency for chat (the search returned only NN/g topic indexes). There is no published research on LLM adjudication UX in strategy games specifically, so those recommendations are inference.

---

## 7. Recommendations: map centre, event log left, actions and chat right

### Takeaway
The proposed layout matches strategy conventions with one swap. Paradox puts the outliner on the right and detail panels on the left. This layout puts the log on the left and interaction on the right. That is defensible and mirrors chat apps, where input sits on the right/bottom. Success depends on three things: a persistent top bar, a filterable log linked to the map, and a strict split between "information" (left) and "actions" (right).

### Cited Findings (supporting principles)
- Separate actions from information; give the right information at the right time; show clear cause and effect. — [Vic3 Dev Diary #29](https://admin-forum.paradoxplaza.com/forum/developer-diary/victoria-3-dev-diary-29-user-experience.1506484)
- Players value outliner tabs, customization and persistence. Notifications can be moved to the side. — [Vic3 Dev Diary #104](https://forum.paradoxplaza.com/forum/developer-diary/victoria-3-dev-diary-104-quality-of-life-improvements-in-1-6.1622790/)
- Alert flooding is a top complaint. Hide/dismiss controls were added post-launch. — [GameWatcher EU5 1.1](https://www.gamewatcher.com/news/europa-universalis-5-rossbach-update-1-1-hidden-alerts-army-navy-templates-quality-of-life-changes)
- Notifications that vanish or go unreported damage trust. — [Steam Civ VII discussion](https://steamcommunity.com/app/1295660/discussions/2/570371162116298772)
- 44×44pt minimum touch targets; split views adapt across widths. — [Apple HIG](https://developer-rno.apple.com/design/human-interface-guidelines/foundations/layout); [Apple Split views](https://developer.apple.com/design/human-interface-guidelines/split-views.md)

### Inferences (actionable spec)

**Top bar** (full width, ~48–56px):
- Left: nation flag, name and rank.
- Centre: 3–6 key resources with tooltip breakdowns.
- Right: date/turn number, End Turn or speed controls, AI-credit budget, menu.
- Alerts appear as an icon row directly below or inside the top bar, with dismiss and "hide this type" controls.

**Left column: event log / chronicle** (~300–360px, collapsible):
- Tabs: All / Mine / World / Diplomacy / War, plus Pinned.
- Each turn is a collapsible group headed with the date, with "Turn report" summary cards on top.
- Entries carry an icon, a one-line headline, an expand toggle for the narrative, and a "locate on map" button.
- Verdict chips appear on the player's own actions.
- Search and filter. The log persists; nothing is auto-deleted.

**Centre: map:**
- Map-mode strip at bottom-left or bottom-centre (Political / Diplomatic / Terrain / Changes-this-turn).
- Zoom controls and minimap at bottom-right.
- Hover tooltip; click to select. The selected nation/province opens as a floating card over the map edge next to the right column, or as a "Selected" tab on the right. It should not push the map.

**Right column: actions and chat** (~360–420px, collapsible). Two tabs or a split:
1. **Orders:**
   - A free-text action composer (multi-line, with example prompts and a character limit) and the queued actions list (edit/delete before submission).
   - A large Submit/End Turn button at the bottom.
   - Optional quick-action chips ("Declare war on…", "Propose alliance…") that prefill text.
2. **Diplomacy chat:**
   - A nation list with attitude badges and unread counts. Selecting one opens a thread.
   - Proposed treaties appear as structured cards with Accept/Reject/Counter.
   - A public "World press" channel.

**Modal events:**
- Use modals only for decisions that block resolution.
- Otherwise use a toast that links to the log entry.

**Resolution state:**
- Dim (do not block) the map.
- The right panel shows staged progress and Cancel.
- Narrative streams into a turn-report sheet over the centre.
- The map then animates the deltas, and "Changes this turn" mode auto-enables for one view.

**Responsive behaviour:**
- Below ~1280px, collapse the left log into a drawer.
- Below ~768px, use a bottom tab bar (Map / Log / Orders / Chat) and bottom sheets.
- Keep all controls ≥44px.
- Keep the composer above the on-screen keyboard.

**Accessibility:**
- Do not rely on color alone for relation states; add icons or labels.
- Provide an accessible non-streamed version of the narrative.
- Provide keyboard shortcuts: map modes 1–4, Enter to submit, Esc to close panels.

### Gaps
- None of the above has been user-tested. The panel widths are estimates from typical desktop layouts, not sourced measurements.
