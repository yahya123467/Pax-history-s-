/**
 * Floating heads-up display over the full-screen map, after Pax Historia / Open Historia:
 * nation chip + menu top-left, date pill with « log / » jump top-right.
 */
import { useState } from 'react';
import { JUMP_OPTIONS, type GameDTO } from '../../../shared/types';
import { formatDate } from '../lib/format';

export function NationChip({ game, onSave, onMenu, onStats }: {
  game: GameDTO;
  onSave: (name: string) => Promise<void>;
  onMenu: () => void;
  onStats: () => void;
}) {
  const s = game.state;
  const me = s.nations[s.playerNation];
  const provinces = Object.values(s.provinces).filter((p) => p.owner === me.id).length;
  const [open, setOpen] = useState(false);
  const [naming, setNaming] = useState(false);
  const [name, setName] = useState('');

  return (
    <div className="hud hud-tl">
      <button className="icon-btn" aria-label="Game menu" onClick={() => setOpen((o) => !o)}>⋮</button>
      <button className="nation-chip" onClick={onStats} title="Your nation">
        <i className="flag big" style={{ background: me.color }} />
        <span className="chip-text">
          <strong>{me.name}</strong>
          <span className="chip-stats">
            <span title="Stability">⚖ {me.stability}</span>
            <span title="Economy">⚙ {me.economy}</span>
            <span title="Provinces">▦ {provinces}</span>
          </span>
        </span>
      </button>
      {game.aiMode === 'mock' && <span className="tag warn" title="No OPENROUTER_API_KEY set on the server">Offline AI</span>}

      {open && (
        <div className="popover menu-popover">
          {naming ? (
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                await onSave(name);
                setNaming(false);
                setOpen(false);
                setName('');
              }}
            >
              <input autoFocus value={name} maxLength={80} placeholder={`${me.name}, ${formatDate(s.date)}`} onChange={(e) => setName(e.target.value)} />
              <div className="row">
                <button type="button" className="btn" onClick={() => setNaming(false)}>Cancel</button>
                <button className="btn primary">Save</button>
              </div>
            </form>
          ) : (
            <>
              <button className="menu-item" onClick={() => setNaming(true)}>💾 Save game</button>
              <button className="menu-item" onClick={onMenu}>☰ Main menu</button>
            </>
          )}
        </div>
      )}
    </div>
  );
}

export function DatePill({ game, busy, orderCount, logOpen, onToggleLog, onJump, onUndo, onShowReport }: {
  game: GameDTO;
  busy: boolean;
  orderCount: number;
  logOpen: boolean;
  onToggleLog: () => void;
  onJump: (months: number) => void;
  onUndo: () => void;
  onShowReport: () => void;
}) {
  const s = game.state;
  const [open, setOpen] = useState(false);
  const [months, setMonths] = useState<number>(1);

  return (
    <div className="hud hud-tr">
      <div className="date-pill">
        <button className={`pill-btn ${logOpen ? 'active' : ''}`} onClick={onToggleLog} title="Event history" aria-label="Event history">«</button>
        <div className="pill-date">
          <strong>{formatDate(s.date)}</strong>
          <span>Turn {s.turn}</span>
        </div>
        <button className={`pill-btn jump ${open ? 'active' : ''}`} disabled={busy} onClick={() => setOpen((o) => !o)} title="Jump forward in time" aria-label="Jump forward">
          {busy ? <span className="spinner" /> : '»'}
        </button>
      </div>

      {open && !busy && (
        <div className="popover jump-popover">
          <div className="eyebrow">Jump forward</div>
          <div className="seg">
            {JUMP_OPTIONS.map((m) => (
              <button key={m} className={m === months ? 'active' : ''} onClick={() => setMonths(m)}>
                {m === 12 ? '1 year' : `${m} mo`}
              </button>
            ))}
          </div>
          <p className="small muted">
            {orderCount ? `${orderCount} order${orderCount === 1 ? '' : 's'} queued.` : 'No orders queued — your government will govern quietly.'} Open talks are concluded automatically.
          </p>
          <button
            className="btn primary block"
            onClick={() => {
              setOpen(false);
              onJump(months);
            }}
          >
            Jump {months === 12 ? '1 year' : `${months} month${months === 1 ? '' : 's'}`} ▸
          </button>
          <div className="row">
            <button className="btn small-btn" disabled={!s.lastReport} onClick={() => { setOpen(false); onShowReport(); }}>📰 Last report</button>
            <button
              className="btn small-btn"
              disabled={!game.canUndo}
              title="Restore the world to before the last jump"
              onClick={() => {
                if (confirm('Undo the last turn? The world returns to how it was before your last jump; chats since then are lost.')) {
                  setOpen(false);
                  onUndo();
                }
              }}
            >
              ↶ Undo turn
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export type DockTab = 'orders' | 'brainstorm' | 'diplomacy' | 'advisor' | 'stats';

export function Dock({ active, orderCount, pendingTalks, onSelect }: {
  active: DockTab | null;
  orderCount: number;
  pendingTalks: number;
  onSelect: (tab: DockTab) => void;
}) {
  const items: { id: DockTab; icon: string; label: string; badge?: number }[] = [
    { id: 'orders', icon: '⚡', label: 'Orders', badge: orderCount },
    { id: 'brainstorm', icon: '💡', label: 'Brainstorm' },
    { id: 'diplomacy', icon: '💬', label: 'Diplomacy', badge: pendingTalks },
    { id: 'advisor', icon: '🧭', label: 'Advisor' },
    { id: 'stats', icon: '📊', label: 'Nation' },
  ];
  return (
    <nav className="hud dock" aria-label="Panels">
      {items.map((it) => (
        <button key={it.id} className={`dock-btn ${active === it.id ? 'active' : ''}`} onClick={() => onSelect(it.id)}>
          <span className="dock-icon">{it.icon}</span>
          <span className="dock-label">{it.label}</span>
          {!!it.badge && <span className="badge">{it.badge}</span>}
        </button>
      ))}
    </nav>
  );
}
