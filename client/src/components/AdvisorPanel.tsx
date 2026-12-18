/**
 * Advisor, in two sections:
 *  - Briefing: a one-tap situation report (headline, threats, opportunities, recommended
 *    orders), cached for the current turn.
 *  - Ask: free chat with suggested questions; suggested orders get a "+ Queue order" button.
 */
import { useEffect, useRef, useState } from 'react';
import type { BriefingItem, WorldState } from '../../../shared/types';
import { api } from '../lib/api';
import { formatDate } from '../lib/format';

export type AdvisorSection = 'briefing' | 'ask';

interface Props {
  state: WorldState;
  section: AdvisorSection;
  onSection: (s: AdvisorSection) => void;
  busy: 'advisor' | 'briefing' | null;
  disabled: boolean;
  queued: string[];
  onAsk: (message: string) => Promise<boolean>;
  onBriefing: () => void;
  onAddOrder: (order: string) => void;
  onTalk: (nationId: string) => void;
}

export function AdvisorPanel(props: Props) {
  const { section, onSection } = props;
  return (
    <div className="panel-body chat-layout">
      <div className="seg">
        <button className={section === 'briefing' ? 'active' : ''} onClick={() => onSection('briefing')}>📋 Briefing</button>
        <button className={section === 'ask' ? 'active' : ''} onClick={() => onSection('ask')}>💬 Ask</button>
      </div>
      {section === 'briefing' ? <Briefing {...props} /> : <Ask {...props} />}
    </div>
  );
}

function QueueButton({ order, queued, onAddOrder }: { order: string; queued: string[]; onAddOrder: (o: string) => void }) {
  const isQueued = queued.includes(order);
  return (
    <button className="chip add-order" disabled={isQueued} onClick={() => onAddOrder(order)}>
      {isQueued ? '✓ Queued' : '+ Queue'}: {order}
    </button>
  );
}

function Briefing({ state, busy, disabled, queued, onBriefing, onAddOrder, onTalk }: Props) {
  const b = state.advisorBriefing;
  const current = b && b.turn === state.turn;
  const loading = busy === 'briefing';

  const items = (title: string, cls: string, list: BriefingItem[]) =>
    list.length > 0 && (
      <section className={`brief-section ${cls}`}>
        <div className="eyebrow">{title}</div>
        {list.map((it, i) => {
          const n = it.nation ? state.nations[it.nation] : null;
          return (
            <div key={i} className="brief-item">
              {n && (
                <button className="brief-nation" onClick={() => onTalk(n.id)} title={`Open talks with ${n.name}`}>
                  <i className="flag" style={{ background: n.color }} /> {n.name}
                </button>
              )}
              <span>{it.text}</span>
            </div>
          );
        })}
      </section>
    );

  return (
    <div className="scroll brief-scroll">
      {!b && !loading && (
        <div className="center pad">
          <p className="muted small">Ask your chief advisor for a confidential assessment of {state.nations[state.playerNation].name}'s position this month.</p>
        </div>
      )}
      {loading && <div className="msg nation typing"><span className="spinner" /> Your advisor is preparing the briefing…</div>}
      {b && !loading && (
        <article className="briefing">
          <div className="eyebrow">Confidential · {formatDate(b.date)}{!current && ' · out of date'}</div>
          <h3>{b.headline}</h3>
          <p>{b.summary}</p>
          {items('⚠ Threats', 'threats', b.threats)}
          {items('★ Opportunities', 'opps', b.opportunities)}
          {b.recommendedOrders.length > 0 && (
            <section className="brief-section">
              <div className="eyebrow">Recommended orders</div>
              {b.recommendedOrders.map((o) => <QueueButton key={o} order={o} queued={queued} onAddOrder={onAddOrder} />)}
            </section>
          )}
        </article>
      )}
      <button className="btn primary block" disabled={disabled} onClick={onBriefing}>
        {loading ? <><span className="spinner" /> Preparing…</> : current ? '↻ Refresh briefing' : b ? '📋 Brief me on this month' : '📋 Request briefing'}
      </button>
    </div>
  );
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

function Ask({ state, busy, disabled, queued, onAsk, onAddOrder }: Props) {
  const [text, setText] = useState('');
  const [suggestions, setSuggestions] = useState<string[]>([]);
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
    <>
      <div className="chat scroll">
        {!messages.length && (
          <div className="muted small center pad">Your chief advisor knows the state of the world. Ask for an assessment, or for orders to queue.</div>
        )}
        {messages.map((m, i) => (
          <div key={i} className={`msg ${m.role === 'player' ? 'player' : 'nation advisor'}`}>
            <div className="who">{m.role === 'player' ? state.nations[state.playerNation].leader : 'Chief advisor'}</div>
            <div className="text">{m.text}</div>
            {m.role === 'nation' && suggestedOrders(m.text).map((o) => <QueueButton key={o} order={o} queued={queued} onAddOrder={onAddOrder} />)}
          </div>
        ))}
        {busy === 'advisor' && <div className="msg nation typing"><span className="spinner" /> Your advisor is drafting a memo…</div>}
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
    </>
  );
}
