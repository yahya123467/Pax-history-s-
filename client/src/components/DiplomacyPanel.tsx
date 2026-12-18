import { Fragment, useEffect, useRef, useState } from 'react';
import type { WorldState } from '../../../shared/types';
import { relation, relationColor, relationLabel, signed } from '../lib/format';

interface Props {
  state: WorldState;
  nationId: string | null;
  onSelectNation: (id: string | null) => void;
  busy: 'chat' | 'conclude' | null;
  disabled: boolean;
  onSend: (nationId: string, message: string) => Promise<boolean>;
  onConclude: (nationId: string) => void;
}

export function DiplomacyPanel(props: Props) {
  return props.nationId && props.state.nations[props.nationId] ? <Thread {...props} nationId={props.nationId} /> : <NationList {...props} />;
}

function NationList({ state, onSelectNation }: Props) {
  const [q, setQ] = useState('');
  const [showMinor, setShowMinor] = useState(false);
  const me = state.playerNation;
  const list = Object.values(state.nations)
    .filter((n) => n.alive && n.id !== me && (showMinor || !n.minor))
    .filter((n) => !q || n.name.toLowerCase().includes(q.toLowerCase()) || n.leader.toLowerCase().includes(q.toLowerCase()))
    .sort((a, b) => {
      const pa = pending(state, a.id), pb = pending(state, b.id);
      if (pa !== pb) return pb - pa;
      return a.name.localeCompare(b.name);
    });

  return (
    <div className="panel-body">
      <input className="search" placeholder="Search nations or leaders…" value={q} onChange={(e) => setQ(e.target.value)} />
      <label className="small muted check">
        <input type="checkbox" checked={showMinor} onChange={(e) => setShowMinor(e.target.checked)} /> Show minor nations
      </label>
      <div className="nation-list">
        {list.map((n) => {
          const rel = relation(state, me, n.id);
          const p = pending(state, n.id);
          return (
            <button key={n.id} className="nation-row" onClick={() => onSelectNation(n.id)}>
              <i className="flag big" style={{ background: n.color }} />
              <span className="grow">
                <strong>{n.name}</strong>
                <span className="small muted block">{n.leader}</span>
              </span>
              {p > 0 && <span className="badge inline" title="Talks in progress">{p}</span>}
              <span className="rel-badge" style={{ color: relationColor(rel), borderColor: relationColor(rel) }}>
                {signed(rel)} <span className="rel-word">{relationLabel(rel)}</span>
              </span>
            </button>
          );
        })}
        {!list.length && <p className="muted small center pad">No nations match.</p>}
      </div>
    </div>
  );
}

function pending(state: WorldState, id: string) {
  const t = state.chats[id];
  return t ? t.messages.length - t.concludedUpTo : 0;
}

function Thread({ state, nationId, onSelectNation, busy, disabled, onSend, onConclude }: Props & { nationId: string }) {
  const [text, setText] = useState('');
  const end = useRef<HTMLDivElement>(null);
  const nation = state.nations[nationId];
  const thread = state.chats[nationId];
  const unconcluded = pending(state, nationId);
  const rel = relation(state, state.playerNation, nation.id);

  useEffect(() => { end.current?.scrollIntoView({ block: 'end' }); }, [thread?.messages.length, busy]);

  async function send() {
    if (!text.trim()) return;
    if (await onSend(nationId, text)) setText('');
  }

  return (
    <div className="panel-body chat-layout">
      <div className="thread-head">
        <button className="icon-btn" onClick={() => onSelectNation(null)} aria-label="Back to nations">‹</button>
        <i className="flag big" style={{ background: nation.color }} />
        <div className="grow">
          <strong>{nation.leader}</strong>
          <div className="small muted">{nation.name} · {nation.government}</div>
        </div>
        <span className="rel-badge" style={{ color: relationColor(rel), borderColor: relationColor(rel) }}>{signed(rel)}</span>
      </div>

      <div className="chat scroll">
        {!thread?.messages.length && (
          <div className="muted small center pad">Open the conversation. Make concrete offers — {nation.name} acts in its own interest.</div>
        )}
        {thread?.messages.map((m, i) => (
          <Fragment key={i}>
            {i === thread.concludedUpTo && i > 0 && <div className="concluded-divider">talks concluded</div>}
            <div className={`msg ${m.role}${i < thread.concludedUpTo ? ' old' : ''}`}>
              <div className="who">{m.role === 'player' ? state.nations[state.playerNation].leader : nation.leader}</div>
              <div className="text">{m.text}</div>
            </div>
          </Fragment>
        ))}
        {thread && thread.concludedUpTo === thread.messages.length && thread.messages.length > 0 && (
          <div className="concluded-divider">talks concluded</div>
        )}
        {busy === 'chat' && <div className="msg nation typing"><span className="spinner" /> {nation.leader} is considering…</div>}
        <div ref={end} />
      </div>

      <div className="chat-input">
        <textarea
          rows={2}
          value={text}
          disabled={disabled}
          placeholder={`Message ${nation.leader}…`}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              void send();
            }
          }}
        />
        <div className="row">
          <button className="btn" disabled={disabled || unconcluded === 0} onClick={() => onConclude(nation.id)} title="Record any agreements in the event log">
            {busy === 'conclude' ? <><span className="spinner" /> Recording…</> : 'Conclude talks'}
          </button>
          <button className="btn primary" disabled={disabled || !text.trim()} onClick={send}>Send</button>
        </div>
      </div>
    </div>
  );
}
