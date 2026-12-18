/** Private advisor chat with one-tap suggested questions; advice can be copied into the orders queue. */
import { useEffect, useRef, useState } from 'react';
import type { WorldState } from '../../../shared/types';
import { api } from '../lib/api';

interface Props {
  state: WorldState;
  busy: boolean;
  disabled: boolean;
  onAsk: (message: string) => Promise<boolean>;
  onAddOrder: (order: string) => void;
}

/** Lines that look like suggested orders ("- Do X", "1. Do Y"). */
function suggestedOrders(text: string): string[] {
  return text
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => /^([-*•]|\d+[.)])\s+/.test(l))
    .map((l) => l.replace(/^([-*•]|\d+[.)])\s+/, '').replace(/\*\*/g, '').trim())
    .filter((l) => l.length > 8 && l.length < 300);
}

export function AdvisorPanel({ state, busy, disabled, onAsk, onAddOrder }: Props) {
  const [text, setText] = useState('');
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [added, setAdded] = useState<Set<string>>(new Set());
  const end = useRef<HTMLDivElement>(null);
  const messages = state.advisor ?? [];

  useEffect(() => {
    api.advisorSuggestions().then(setSuggestions).catch(() => {});
  }, []);
  useEffect(() => { end.current?.scrollIntoView({ block: 'end' }); }, [messages.length, busy]);

  async function ask(q: string) {
    if (!q.trim()) return;
    if (await onAsk(q)) setText('');
  }

  return (
    <div className="panel-body chat-layout">
      <div className="chat scroll">
        {!messages.length && (
          <div className="muted small center pad">
            Your chief advisor knows the state of the world. Ask for an assessment or for orders to queue.
          </div>
        )}
        {messages.map((m, i) => (
          <div key={i} className={`msg ${m.role === 'player' ? 'player' : 'nation advisor'}`}>
            <div className="who">{m.role === 'player' ? state.nations[state.playerNation].leader : 'Chief advisor'}</div>
            <div className="text">{m.text}</div>
            {m.role === 'nation' &&
              suggestedOrders(m.text).map((o) => (
                <button
                  key={o}
                  className="chip add-order"
                  disabled={added.has(o)}
                  onClick={() => {
                    onAddOrder(o);
                    setAdded(new Set(added).add(o));
                  }}
                >
                  {added.has(o) ? '✓ Queued' : '+ Queue order'}: {o.slice(0, 60)}{o.length > 60 ? '…' : ''}
                </button>
              ))}
          </div>
        ))}
        {busy && <div className="msg nation typing"><span className="spinner" /> Your advisor is drafting a memo…</div>}
        <div ref={end} />
      </div>
      <div className="chips suggestions">
        {suggestions.map((s) => (
          <button key={s} className="chip" disabled={disabled} onClick={() => ask(s)}>{s}</button>
        ))}
      </div>
      <div className="chat-input">
        <textarea
          rows={2}
          value={text}
          disabled={disabled}
          placeholder="Ask your advisor…"
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              void ask(text);
            }
          }}
        />
        <div className="row end">
          <button className="btn primary" disabled={disabled || !text.trim()} onClick={() => ask(text)}>Ask</button>
        </div>
      </div>
    </div>
  );
}
