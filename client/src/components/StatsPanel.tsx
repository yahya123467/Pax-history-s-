/** Nation dossier + world rankings (the "Stats" tab in Open Historia's right drawer). */
import type { WorldState } from '../../../shared/types';
import { relation, relationColor, signed } from '../lib/format';

function Bar({ label, value }: { label: string; value: number }) {
  return (
    <div className="stat">
      <span>{label}</span>
      <div className="bar"><div style={{ width: `${value}%` }} /></div>
      <b>{value}</b>
    </div>
  );
}

export function StatsPanel({ state, onTalk }: { state: WorldState; onTalk: (id: string) => void }) {
  const me = state.nations[state.playerNation];
  const counts = new Map<string, number>();
  for (const p of Object.values(state.provinces)) counts.set(p.owner, (counts.get(p.owner) ?? 0) + 1);
  const majors = Object.values(state.nations).filter((n) => n.alive && !n.minor);
  const ranked = [...majors].sort((a, b) => (counts.get(b.id) ?? 0) - (counts.get(a.id) ?? 0) || b.economy - a.economy);
  const rels = majors
    .filter((n) => n.id !== me.id)
    .map((n) => ({ n, r: relation(state, me.id, n.id) }))
    .sort((a, b) => b.r - a.r);
  const friends = rels.filter((x) => x.r >= 25).slice(0, 5);
  const rivals = rels.filter((x) => x.r <= -25).reverse().slice(0, 5);

  return (
    <div className="panel-body">
      <div className="dossier">
        <i className="flag huge" style={{ background: me.color }} />
        <div>
          <h3>{me.name}</h3>
          <div className="small muted">{me.leader} · {me.government}</div>
        </div>
      </div>
      <Bar label="Stability" value={me.stability} />
      <Bar label="Economy" value={me.economy} />
      <div className="small muted">{counts.get(me.id) ?? 0} provinces · ranked #{ranked.findIndex((n) => n.id === me.id) + 1} of {ranked.length} powers</div>
      {me.goals.length > 0 && (
        <div className="small"><span className="eyebrow">National goals</span><ul className="goals-list">{me.goals.map((g) => <li key={g}>{g}</li>)}</ul></div>
      )}

      <div className="two-col">
        <div>
          <div className="eyebrow">Friends</div>
          {friends.length ? friends.map(({ n, r }) => (
            <button key={n.id} className="mini-row" onClick={() => onTalk(n.id)}>
              <i className="flag" style={{ background: n.color }} /> {n.name} <b style={{ color: relationColor(r) }}>{signed(r)}</b>
            </button>
          )) : <div className="small muted">None yet</div>}
        </div>
        <div>
          <div className="eyebrow">Rivals</div>
          {rivals.length ? rivals.map(({ n, r }) => (
            <button key={n.id} className="mini-row" onClick={() => onTalk(n.id)}>
              <i className="flag" style={{ background: n.color }} /> {n.name} <b style={{ color: relationColor(r) }}>{signed(r)}</b>
            </button>
          )) : <div className="small muted">None</div>}
        </div>
      </div>

      <div className="eyebrow">World powers</div>
      <table className="rank-table">
        <thead><tr><th>#</th><th>Nation</th><th title="Provinces">▦</th><th title="Economy">⚙</th><th title="Stability">⚖</th></tr></thead>
        <tbody>
          {ranked.slice(0, 15).map((n, i) => (
            <tr key={n.id} className={n.id === me.id ? 'me' : ''}>
              <td>{i + 1}</td>
              <td><i className="flag" style={{ background: n.color }} /> {n.name}</td>
              <td>{counts.get(n.id) ?? 0}</td>
              <td>{n.economy}</td>
              <td>{n.stability}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
