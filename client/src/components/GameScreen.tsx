/**
 * Game screen. Layout follows Pax Historia / Open Historia: the map fills the screen and
 * everything else floats over it —
 *   top-left: menu + nation chip      top-right: date pill (« history · » jump)
 *   left drawer: event history        right drawer: Orders / Brainstorm / Diplomacy / Advisor / Nation
 *   bottom-centre: dock               bottom-right: map modes + zoom
 * Below 1200px wide (iPads, phones) only one drawer is open at a time.
 */
import { useEffect, useState } from 'react';
import type { BrainstormFocus, BrainstormIdea, GameDTO } from '../../../shared/types';
import { api } from '../lib/api';
import { storage } from '../lib/format';
import { AdvisorPanel, type AdvisorSection } from './AdvisorPanel';
import { BrainstormPanel } from './BrainstormPanel';
import { DiplomacyPanel } from './DiplomacyPanel';
import { EventLog } from './EventLog';
import { DatePill, Dock, NationChip, type DockTab } from './Hud';
import { MapView, type MapMode } from './MapView';
import { OrdersPanel } from './OrdersPanel';
import { ProvincePanel } from './ProvincePanel';
import { StatsPanel } from './StatsPanel';
import { TurnReport } from './TurnReport';

type Busy = 'turn' | 'chat' | 'conclude' | 'save' | 'advisor' | 'briefing' | 'brainstorm' | 'undo' | null;

const TAB_TITLES: Record<DockTab, string> = { orders: 'Orders', brainstorm: 'Brainstorm', diplomacy: 'Diplomacy', advisor: 'Advisor', stats: 'Your nation' };
const STAGES = ['Delivering your orders…', 'Foreign ministries deliberate…', 'The world responds…', 'Redrawing the map…', 'Printing the newspapers…'];
// Tablets and phones: only one drawer at a time so the map stays usable.
const narrow = () => typeof window !== 'undefined' && window.innerWidth < 1200;

export function GameScreen({ initial, onMenu }: { initial: GameDTO; onMenu: () => void }) {
  const [game, setGame] = useState(initial);
  const [selected, setSelected] = useState<string | null>(null);
  const [chatNation, setChatNation] = useState<string | null>(null);
  const [tab, setTab] = useState<DockTab | null>(narrow() ? null : 'orders');
  const [logOpen, setLogOpen] = useState(!narrow());
  const [mode, setMode] = useState<MapMode>('political');
  const [busy, setBusy] = useState<Busy>(null);
  const [stage, setStage] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [showReport, setShowReport] = useState(false);
  const [advisorSection, setAdvisorSection] = useState<AdvisorSection>('briefing');
  // Brainstorm results live here so they survive switching tabs; they are dropped when the turn changes.
  const [ideas, setIdeas] = useState<{ turn: number; list: BrainstormIdea[] }>({ turn: 0, list: [] });
  const ordersKey = `pax:orders:${initial.id}`;
  const [orders, setOrdersState] = useState<string[]>(() => {
    try { return JSON.parse(storage.get(ordersKey) ?? '[]'); } catch { return []; }
  });
  const setOrders = (o: string[]) => { setOrdersState(o); storage.set(ordersKey, JSON.stringify(o)); };

  // Cycle the loading stages while a turn resolves.
  useEffect(() => {
    if (busy !== 'turn') return;
    setStage(0);
    const t = setInterval(() => setStage((s) => Math.min(s + 1, STAGES.length - 1)), 2600);
    return () => clearInterval(t);
  }, [busy]);

  async function run(kind: Exclude<Busy, null>, fn: () => Promise<GameDTO | void>): Promise<boolean> {
    setBusy(kind);
    setError(null);
    try {
      const g = await fn();
      if (g) setGame(g);
      return true;
    } catch (e) {
      setError((e as Error).message);
      return false;
    } finally {
      setBusy(null);
    }
  }

  function flash(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(null), 2500);
  }

  function openTab(t: DockTab) {
    const next = tab === t ? null : t;
    setTab(next);
    if (next && narrow()) setLogOpen(false);
  }
  function toggleLog() {
    const next = !logOpen;
    setLogOpen(next);
    if (next && narrow()) setTab(null);
  }
  function talkTo(id: string) {
    setChatNation(id);
    setTab('diplomacy');
    setSelected(null);
    if (narrow()) setLogOpen(false);
  }

  function queueOrder(o: string) {
    if (orders.includes(o)) return;
    setOrders([...orders, o]);
    flash('Order queued');
  }

  async function runBrainstorm(focus: BrainstormFocus, goal: string) {
    await run('brainstorm', async () => {
      const r = await api.brainstorm(game.id, { focus, goal, queued: orders });
      setIdeas({ turn: game.state.turn, list: r.ideas });
    });
  }

  async function jump(months: number) {
    const action = orders.map((o, i) => (orders.length > 1 ? `${i + 1}. ${o}` : o)).join('\n');
    const ok = await run('turn', () => api.endTurn(game.id, action, months));
    if (ok) {
      setOrders([]);
      setMode('political');
      setShowReport(true);
    }
  }

  const s = game.state;
  const pendingTalks = Object.values(s.chats).filter((t) => t.messages.length > t.concludedUpTo).length;
  const disabled = busy !== null;

  return (
    <div className={`game ${logOpen ? 'log-open' : ''} ${tab ? 'drawer-open' : ''}`}>
      <MapView state={s} mode={mode} selected={selected} onSelect={setSelected} />

      <NationChip
        game={game}
        onMenu={onMenu}
        onStats={() => openTab('stats')}
        onSave={async (name) => {
          if (await run('save', async () => { await api.save(game.id, name); })) flash('Game saved');
        }}
      />
      <DatePill
        game={game}
        busy={busy === 'turn'}
        orderCount={orders.length}
        logOpen={logOpen}
        onToggleLog={toggleLog}
        onJump={jump}
        onShowReport={() => setShowReport(true)}
        onUndo={async () => {
          if (await run('undo', () => api.undo(game.id))) flash('Last turn undone');
        }}
      />

      <aside className={`drawer left ${logOpen ? 'open' : ''}`} aria-hidden={!logOpen}>
        <header className="drawer-head">
          <h2>Event history</h2>
          <button className="icon-btn" onClick={() => setLogOpen(false)} aria-label="Close">×</button>
        </header>
        <EventLog state={s} />
      </aside>

      <aside className={`drawer right ${tab ? 'open' : ''}`} aria-hidden={!tab}>
        {tab && (
          <>
            <header className="drawer-head">
              <h2>{TAB_TITLES[tab]}</h2>
              <button className="icon-btn" onClick={() => setTab(null)} aria-label="Close">×</button>
            </header>
            {tab === 'orders' && (
              <OrdersPanel state={s} orders={orders} busy={busy === 'turn'} onChange={setOrders} onJump={() => jump(1)} onShowReport={() => setShowReport(true)} />
            )}
            {tab === 'brainstorm' && (
              <BrainstormPanel
                state={s}
                disabled={disabled}
                loading={busy === 'brainstorm'}
                ideas={ideas.turn === s.turn ? ideas.list : []}
                queued={orders}
                onGenerate={runBrainstorm}
                onQueue={queueOrder}
                onDiscuss={(idea) => {
                  setAdvisorSection('ask');
                  setTab('advisor');
                  void run('advisor', () =>
                    api.advisor(game.id, `What do you think of this plan: "${idea.order}"? What could go wrong, and how would you improve it?`),
                  );
                }}
              />
            )}
            {tab === 'diplomacy' && (
              <DiplomacyPanel
                state={s}
                nationId={chatNation}
                onSelectNation={setChatNation}
                busy={busy === 'chat' || busy === 'conclude' ? busy : null}
                disabled={disabled}
                onSend={(n, m) => run('chat', () => api.chat(game.id, n, m))}
                onConclude={(n) => void run('conclude', () => api.conclude(game.id, n))}
              />
            )}
            {tab === 'advisor' && (
              <AdvisorPanel
                state={s}
                section={advisorSection}
                onSection={setAdvisorSection}
                busy={busy === 'advisor' || busy === 'briefing' ? busy : null}
                disabled={disabled}
                queued={orders}
                onAsk={(m) => run('advisor', () => api.advisor(game.id, m))}
                onBriefing={() => void run('briefing', () => api.briefing(game.id))}
                onAddOrder={queueOrder}
                onTalk={talkTo}
              />
            )}
            {tab === 'stats' && <StatsPanel state={s} onTalk={talkTo} />}
          </>
        )}
      </aside>

      {selected && (
        <ProvincePanel state={s} provinceId={selected} onClose={() => setSelected(null)} onNegotiate={talkTo} />
      )}

      <Dock active={tab} orderCount={orders.length} pendingTalks={pendingTalks} onSelect={openTab} />

      <div className="hud map-modes">
        {mode === 'diplomatic' && (
          <div className="legend"><span className="lg hostile" /> Hostile <span className="lg neutral" /> Neutral <span className="lg friendly" /> Friendly <span className="lg you" /> You</div>
        )}
        {mode === 'changes' && <div className="legend"><span className="lg changed" /> Changed hands last turn</div>}
        <div className="seg">
          <button className={mode === 'political' ? 'active' : ''} onClick={() => setMode('political')} title="Political map">🏳 Political</button>
          <button className={mode === 'diplomatic' ? 'active' : ''} onClick={() => setMode('diplomatic')} title="Relations with you">🤝 Relations</button>
          <button className={mode === 'changes' ? 'active' : ''} onClick={() => setMode('changes')} title="Border changes last turn">✦ Changes</button>
        </div>
      </div>

      {busy === 'turn' && (
        <div className="resolving">
          <span className="spinner" />
          <span>{STAGES[stage]}</span>
        </div>
      )}
      {error && (
        <div className="error-banner" onClick={() => setError(null)}>
          {error} <span className="muted">(tap to dismiss)</span>
        </div>
      )}
      {toast && <div className="toast">{toast}</div>}
      {showReport && s.lastReport && (
        <TurnReport
          state={s}
          report={s.lastReport}
          onClose={() => setShowReport(false)}
          onShowChanges={() => { setMode('changes'); setShowReport(false); }}
        />
      )}
    </div>
  );
}
