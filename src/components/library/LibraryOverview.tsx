/* Case library with nothing picked: a short map of every area, topic and sub-topic instead of hundreds of cards.
   Each sub-topic links to its cases; "Show every case" switches to the full list of cards. */
import type { Data } from '../../lib/data';
import { TAX } from '../../lib/taxonomy';
import type { TreeNode } from './filtering';

export default function LibraryOverview({ data, onPick, onShowAll }: { data: Data; onPick: (n: TreeNode) => void; onShowAll: () => void }) {
  const cnt = data.count;
  return (
    <>
      <div className="res-head"><p>Choose a topic, or search above</p><button type="button" className="btn btn-sm" onClick={onShowAll}>Show every case ({data.cases.length})</button></div>
      {TAX.map(a => {
        const ca = cnt('area', a.id); if (!ca) return null;
        return (
          <section className="ov-area" key={a.id} aria-labelledby={'ov-' + a.id}>
            <h2 className="ov-h" id={'ov-' + a.id}>
              <button type="button" className="linklike" onClick={() => onPick({ k: 'area', id: a.id })}>{a.label}</button>
              <span className="n">{ca} cases</span>{a.papers && a.papers.length > 0 && <span className="ov-papers">{a.papers.join(' & ')}</span>}
            </h2>
            <div className="ov-grid">
              {a.topics.map(t => {
                const ct = cnt('topic', t.id); if (!ct) return null;
                return (
                  <div className="ov-topic" key={t.id}>
                    <button type="button" className="ov-t linklike" onClick={() => onPick({ k: 'topic', id: t.id })}>{t.label}</button>
                    <ul>{t.subs.map(s => { const cs = cnt('sub', s.id); return cs ? (
                      <li key={s.id}><button type="button" className="ov-s" onClick={() => onPick({ k: 'sub', id: s.id })}><span>{s.label}{s.beyond && <span className="beyond" title="Not named in the OCR H418 specification">Beyond spec</span>}</span><span className="n">{cs}</span></button></li>
                    ) : null; })}</ul>
                  </div>
                );
              })}
            </div>
          </section>
        );
      })}
    </>
  );
}
