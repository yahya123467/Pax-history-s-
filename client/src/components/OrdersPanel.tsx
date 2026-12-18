/**
 * Orders: a queue of free-text orders for the next jump. Orders stay editable until
 * you jump (as in Pax Historia). Last turn's verdicts are shown under the composer.
 */
import { useState } from 'react';
import type { WorldState } from '../../../shared/types';

const EXAMPLES = [
  'Remilitarise the Rhineland and call it a defensive measure.',
  'Propose an anti-communist pact with Japan.',
  'Launch a four-year plan to boost heavy industry.',
  'Send a trade delegation to Sweden to secure iron ore.',
];

interface Props {
  state: WorldState;
  orders: string[];
  busy: boolean;
  onChange: (orders: string[]) => void;
  onJump: () => void;
  onShowReport: () => void;
}

export function OrdersPanel({ state, orders, busy, onChange, onJump, onShowReport }: Props) {
  const [draft, setDraft] = useState('');
  const [editing, setEditing] = useState<number | null>(null);
  const report = state.lastReport;

  function add() {
    const t = draft.trim();
    if (!t) return;
    onChange([...orders, t]);
    setDraft('');
  }

  return (
    <div className="panel-body">
      <p className="small muted">
        Write what {state.nations[state.playerNation].name} does. Queue as many orders as you like, then jump forward with <b>»</b>.
      </p>
      <div className="composer">
        <textarea
          rows={3}
          value={draft}
          disabled={busy}
          maxLength={800}
          placeholder={`e.g. "${EXAMPLES[state.turn % EXAMPLES.length]}"`}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              add();
            }
          }}
        />
        <button className="btn primary" disabled={busy || !draft.trim()} onClick={add}>Add order</button>
      </div>

      {orders.length > 0 && (
        <ol className="order-list">
          {orders.map((o, i) => (
            <li key={i}>
              {editing === i ? (
                <textarea
                  autoFocus
                  rows={2}
                  defaultValue={o}
                  onBlur={(e) => {
                    const v = e.target.value.trim();
                    onChange(v ? orders.map((x, j) => (j === i ? v : x)) : orders.filter((_, j) => j !== i));
                    setEditing(null);
                  }}
                />
              ) : (
                <span className="order-text" onClick={() => !busy && setEditing(i)} title="Tap to edit">{o}</span>
              )}
              <button className="icon-btn small" aria-label="Remove order" disabled={busy} onClick={() => onChange(orders.filter((_, j) => j !== i))}>×</button>
            </li>
          ))}
        </ol>
      )}

      <button className="btn primary block" disabled={busy} onClick={onJump}>
        {busy ? <><span className="spinner" /> Resolving…</> : `Jump 1 month ▸${orders.length ? ` (${orders.length} order${orders.length === 1 ? "" : "s"})` : ""}`}
      </button>

      {report && (
        <div className="last-verdicts">
          <div className="row">
            <span className="eyebrow">Last turn · {report.applied.length} applied{report.rejected.length ? ` · ${report.rejected.length} rejected` : ''}</span>
            <button className="link small" onClick={onShowReport}>Open report</button>
          </div>
          {report.playerAction && <p className="small quote">“{report.playerAction.slice(0, 220)}{report.playerAction.length > 220 ? '…' : ''}”</p>}
          <div className="chips">
            {report.applied.slice(0, 6).map((a, i) => <span key={`a${i}`} className="chip ok">{a}</span>)}
            {report.rejected.map((a, i) => <span key={`r${i}`} className="chip bad" title={a}>✕ {a}</span>)}
          </div>
        </div>
      )}
    </div>
  );
}
