/** Event history drawer: filter tabs, events grouped by turn, "history so far" on top. */
import { useEffect, useMemo, useRef, useState } from 'react';
import type { EventKind, GameEvent, WorldState } from '../../../shared/types';
import { formatDate } from '../lib/format';

const FILTERS: { id: 'all' | EventKind; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'world', label: 'World' },
  { id: 'diplomacy', label: 'Diplomacy' },
  { id: 'player', label: 'Yours' },
];

export function EventLog({ state }: { state: WorldState }) {
  const end = useRef<HTMLDivElement>(null);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [filter, setFilter] = useState<'all' | EventKind>('all');
  useEffect(() => { end.current?.scrollIntoView({ block: 'end' }); }, [state.events.length, filter]);

  const groups = useMemo(() => {
    const out: { key: string; date: string; events: GameEvent[] }[] = [];
    for (const e of state.events) {
      if (e.kind === 'system' && e.text.startsWith('—')) continue; // month dividers: replaced by group headers
      if (filter !== 'all' && e.kind !== filter) continue;
      const key = `${e.turn}`;
      const last = out[out.length - 1];
      if (last?.key === key) last.events.push(e);
      else out.push({ key, date: e.date, events: [e] });
    }
    return out;
  }, [state.events, filter]);

  return (
    <div className="panel-body log-body">
      <div className="seg small-seg">
        {FILTERS.map((f) => (
          <button key={f.id} className={filter === f.id ? 'active' : ''} onClick={() => setFilter(f.id)}>{f.label}</button>
        ))}
      </div>
      <div className="scroll log-scroll">
        {state.historySummary && (
          <div className="history">
            <button className="link" onClick={() => setHistoryOpen((o) => !o)}>
              {historyOpen ? '▾' : '▸'} History so far <span className="muted">({state.archivedEventCount} earlier events)</span>
            </button>
            {historyOpen && <p>{state.historySummary}</p>}
          </div>
        )}
        {groups.map((g) => (
          <section key={g.key} className="turn-group">
            <div className="month-divider">Turn {g.key} · {formatDate(g.date)}</div>
            {g.events.map((e) => (
              <div key={e.id} className={`event ${e.kind}`}>
                <span className="kind">{e.kind === 'player' ? 'your orders' : e.kind}</span>
                {e.text}
              </div>
            ))}
          </section>
        ))}
        {!groups.length && <p className="muted small center pad">Nothing here yet.</p>}
        <div ref={end} />
      </div>
    </div>
  );
}
