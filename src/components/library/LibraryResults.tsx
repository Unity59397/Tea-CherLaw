/* Case library: the list of matching cases, with the "Revise these N" button, the empty message, and (when sorted by topic) one group per sub-topic. */
import { Fragment, useState } from 'react';
import { SUB } from '../../lib/taxonomy';
import type { Case } from '../../lib/types';
import CaseCard from '../CaseCard';

const plural = (n: number, w: string) => n + ' ' + w + (n === 1 ? '' : 's');

/** when browsing a whole area (or everything), each sub-topic shows this many cases first, so the page stays short */
const PREVIEW = 4;

export default function LibraryResults({ list, byTopic, compact, onRevise, onClear, onPickSub }: { list: Case[]; byTopic: boolean; compact: boolean; onRevise: () => void; onClear: () => void; onPickSub: (sub: string) => void }) {
  const [shown, setShown] = useState<ReadonlySet<string>>(new Set());
  const head = (
    <div className="res-head"><p>{plural(list.length, 'case')}</p>{list.length > 0 && <button type="button" className="btn btn-sm btn-primary" onClick={onRevise}>Revise these {list.length}</button>}</div>
  );
  if (!list.length) return <>{head}<div className="empty">No cases match those filters. Try removing one, or <button type="button" className="linklike" onClick={onClear}><u>clear all filters</u></button>.</div></>;
  if (!byTopic) return <>{head}<div className="grid">{list.map(c => <CaseCard key={c.id} c={c} />)}</div></>;
  const groups: { sub: string; items: Case[] }[] = [];
  list.forEach(c => { const last = groups[groups.length - 1]; if (!last || last.sub !== c.sub) groups.push({ sub: c.sub, items: [c] }); else last.items.push(c); });
  return (
    <>
      {head}
      {groups.map(g => {
        const s = SUB[g.sub], cut = compact && !shown.has(g.sub) && g.items.length > PREVIEW + 1;
        const items = cut ? g.items.slice(0, PREVIEW) : g.items;
        return (
          <Fragment key={g.sub}>
            <section className="grp" id={'grp-' + g.sub}>
              <h2 className="grp-h"><span className="grp-path">{s.a.label} › {s.t.label}</span><button type="button" className="grp-t linklike" onClick={() => onPickSub(g.sub)}>{s.s.label}</button><span className="n">{plural(g.items.length, 'case')}</span>{s.s.beyond && <span className="beyond" title="Not named in the OCR H418 specification">Beyond spec</span>}</h2>
              <div className="grid">{items.map(c => <CaseCard key={c.id} c={c} />)}</div>
              {cut && <button type="button" className="btn btn-sm grp-more" onClick={() => setShown(prev => new Set(prev).add(g.sub))}>Show all {g.items.length} cases on {s.s.label.toLowerCase()}</button>}
            </section>
          </Fragment>
        );
      })}
    </>
  );
}
