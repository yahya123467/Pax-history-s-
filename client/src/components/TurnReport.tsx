/**
 * Newspaper-style turn report shown after each jump (like Supremacy 1914's daily paper and
 * Pax Historia's news feed), with the mechanical verdicts so the player sees what the AI
 * changed and what the rules rejected.
 */
import type { TurnReport as Report, WorldState } from '../../../shared/types';
import { formatDate } from '../lib/format';

interface Props {
  state: WorldState;
  report: Report;
  onClose: () => void;
  onShowChanges: () => void;
}

export function TurnReport({ state, report, onClose, onShowChanges }: Props) {
  const me = state.nations[state.playerNation];
  const narrative = report.narrative.replace(/^\[Offline mock engine[^\]]*\]\s*/, '');
  const headlines = report.headlines ?? [];
  const [lead, ...rest] = headlines;
  const changed = report.changedProvinces ?? [];
  const months = report.months ?? 1;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <article className="newspaper" onClick={(e) => e.stopPropagation()} role="dialog" aria-label="Turn report">
        <header className="masthead">
          <div className="paper-name">The World Gazette</div>
          <div className="paper-meta">
            <span>{formatDate(report.endDate ?? state.date)}</span>
            <span>Turn {report.turn} · {months === 12 ? 'one year' : `${months} month${months === 1 ? '' : 's'}`} in review</span>
          </div>
        </header>

        {lead && <h2 className="lead">{lead}</h2>}
        {rest.length > 0 && (
          <div className="sub-heads">
            {rest.map((h, i) => <div key={i} className="sub-head">{h}</div>)}
          </div>
        )}

        <div className="paper-cols">
          <section>
            <div className="col-title">Dispatch to {me.leader}</div>
            {narrative.split(/\n{2,}/).map((p, i) => <p key={i}>{p}</p>)}
          </section>
          <section>
            {report.nationReactions.length > 0 && (
              <>
                <div className="col-title">Foreign reactions</div>
                {report.nationReactions.map((r, i) => (
                  <blockquote key={i}>“{r.reaction}”<cite>— {r.nation}</cite></blockquote>
                ))}
              </>
            )}
            <div className="col-title">What changed</div>
            <div className="chips">
              {report.applied.map((a, i) => <span key={`a${i}`} className="chip ok">{a}</span>)}
              {report.rejected.map((a, i) => <span key={`r${i}`} className="chip bad" title="Rejected by the rules engine">✕ {a}</span>)}
              {!report.applied.length && !report.rejected.length && <span className="small muted">No mechanical changes.</span>}
            </div>
          </section>
        </div>

        <footer className="row">
          <button className="btn" disabled={!changed.length} onClick={onShowChanges}>
            🗺 Show {changed.length} border change{changed.length === 1 ? '' : 's'} on map
          </button>
          <button className="btn primary" onClick={onClose}>Back to the map</button>
        </footer>
      </article>
    </div>
  );
}
