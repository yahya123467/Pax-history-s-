/**
 * Brainstorm: ask the planning staff for a menu of options (like Pax Historia's Brainstorm).
 * Pick a focus, optionally state a goal, get 5 idea cards. Each card can be queued as an
 * order (editable afterwards) or sent to the advisor for a second opinion.
 */
import { useState } from 'react';
import { BRAINSTORM_FOCUSES, type BrainstormFocus, type BrainstormIdea, type WorldState } from '../../../shared/types';

const FOCUS_LABELS: Record<BrainstormFocus, string> = {
  any: '✨ Anything',
  military: '⚔️ Military',
  diplomacy: '🤝 Diplomacy',
  economy: '🏭 Economy',
  domestic: '🏛 Domestic',
  covert: '🕵️ Covert',
  wildcard: '🎲 Wildcard',
};
const RISK_LABEL = { low: 'Low risk', medium: 'Medium risk', high: 'High risk' };

interface Props {
  state: WorldState;
  disabled: boolean;
  ideas: BrainstormIdea[];
  loading: boolean;
  queued: string[];
  onGenerate: (focus: BrainstormFocus, goal: string) => void;
  onQueue: (order: string) => void;
  onDiscuss: (idea: BrainstormIdea) => void;
}

export function BrainstormPanel({ state, disabled, ideas, loading, queued, onGenerate, onQueue, onDiscuss }: Props) {
  const [focus, setFocus] = useState<BrainstormFocus>('any');
  const [goal, setGoal] = useState('');
  const me = state.nations[state.playerNation];

  return (
    <div className="panel-body">
      <p className="small muted">Your planning staff will draft five distinct options for {me.name}. Nothing happens until you queue one and jump.</p>

      <div className="eyebrow">Focus</div>
      <div className="chips focus-chips">
        {BRAINSTORM_FOCUSES.map((f) => (
          <button key={f} className={`chip ${focus === f ? 'selected' : ''}`} onClick={() => setFocus(f)} disabled={loading}>
            {FOCUS_LABELS[f]}
          </button>
        ))}
      </div>

      <div className="eyebrow">Goal <span className="muted">(optional)</span></div>
      <input
        className="search"
        value={goal}
        maxLength={300}
        disabled={loading}
        placeholder="e.g. Bring Austria into our sphere without war"
        onChange={(e) => setGoal(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && !disabled) onGenerate(focus, goal);
        }}
      />
      <button className="btn primary block" disabled={disabled} onClick={() => onGenerate(focus, goal)}>
        {loading ? <><span className="spinner" /> Drafting options…</> : ideas.length ? '↻ Brainstorm again' : '💡 Brainstorm ideas'}
      </button>

      {ideas.map((idea, i) => {
        const isQueued = queued.includes(idea.order);
        return (
          <article key={i} className={`idea-card risk-${idea.risk}`}>
            <header className="row">
              <strong>{idea.title}</strong>
              <span className={`risk-badge ${idea.risk}`}>{RISK_LABEL[idea.risk]}</span>
            </header>
            <p className="idea-order">“{idea.order}”</p>
            {idea.rationale && <p className="small muted">{idea.rationale}</p>}
            {idea.targets.length > 0 && (
              <div className="idea-targets small">
                {idea.targets.map((t) => (
                  <span key={t} className="target"><i className="flag" style={{ background: state.nations[t]?.color }} /> {state.nations[t]?.name ?? t}</span>
                ))}
              </div>
            )}
            <div className="row">
              <button className="btn" disabled={disabled} onClick={() => onDiscuss(idea)}>🧭 Ask advisor</button>
              <button className="btn primary" disabled={isQueued} onClick={() => onQueue(idea.order)}>{isQueued ? '✓ Queued' : '+ Queue order'}</button>
            </div>
          </article>
        );
      })}
      {!ideas.length && !loading && <p className="muted small center pad">Pick a focus and press Brainstorm.</p>}
    </div>
  );
}
