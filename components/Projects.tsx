'use client';
import Link from 'next/link';
import { useMemo, useState, type CSSProperties, type PointerEvent } from 'react';
import type { Repo } from '@/lib/github';
import { ago, score } from '@/lib/util';
import Cover from './Cover';

type Meta = Record<string, { tagline?: string; accent?: number }>;
const langsOf = (r: Repo) => (r.languages?.length ? r.languages : r.language ? [r.language] : []);

export default function Projects({ repos, error, pinned, meta, github }: { repos: Repo[]; error?: string; pinned: string[]; meta: Meta; github: string }) {
  const [lang, setLang] = useState('All'), [q, setQ] = useState(''), [sort, setSort] = useState('smart');
  const pins = useMemo(() => pinned.map((p) => p.toLowerCase()), [pinned]);
  const isPin = (r: Repo) => pins.includes(r.name.toLowerCase());
  const langs = useMemo(() => Array.from(new Set(repos.flatMap(langsOf))).sort(), [repos]);
  const list = useMemo(() => {
    const s = q.toLowerCase();
    const f = repos.filter((r) => (lang === 'All' || langsOf(r).includes(lang)) && (!s || [r.name, r.description, ...(r.topics || [])].join(' ').toLowerCase().includes(s)));
    const cmp = sort === 'stars' ? (a: Repo, b: Repo) => b.stargazers_count - a.stargazers_count
      : sort === 'recent' ? (a: Repo, b: Repo) => +new Date(b.pushed_at) - +new Date(a.pushed_at) : (a: Repo, b: Repo) => score(b) - score(a);
    return f.sort((a, b) => Number(isPin(b)) - Number(isPin(a)) || cmp(a, b));
  }, [repos, lang, q, sort, pins]); // eslint-disable-line react-hooks/exhaustive-deps

  const tilt = (e: PointerEvent<HTMLDivElement>) => {
    const c = (e.target as HTMLElement).closest('.card') as HTMLElement | null; if (!c) return;
    const r = c.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
    c.style.setProperty('--mx', px * 100 + '%'); c.style.setProperty('--my', py * 100 + '%'); c.style.setProperty('--ry', (px - 0.5) * 6 + 'deg'); c.style.setProperty('--rx', (0.5 - py) * 6 + 'deg');
  };
  const untilt = (e: PointerEvent<HTMLDivElement>) => { const c = (e.target as HTMLElement).closest('.card') as HTMLElement | null; if (c) { c.style.setProperty('--rx', '0deg'); c.style.setProperty('--ry', '0deg'); } };

  if (error) return <div className="err"><p>{error}</p><a className="btn" href={`https://github.com/${github}?tab=repositories`} target="_blank" rel="noopener">Open GitHub directly</a></div>;
  return (
    <>
      <div className="bar">
        <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search projects" aria-label="Search projects" />
        <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort projects">
          <option value="smart">Sort: best first</option><option value="recent">Sort: recently updated</option><option value="stars">Sort: most starred</option>
        </select>
      </div>
      <div className="fl" role="group" aria-label="Filter by language">
        {['All', ...langs].map((l) => <button key={l} type="button" aria-pressed={l === lang} onClick={() => setLang(l)}>{l}</button>)}
      </div>
      <p id="status" role="status" aria-live="polite">{list.length ? `Showing ${list.length} of ${repos.length} public repositories.` : ''}</p>
      {!list.length ? <div className="err">{repos.length ? 'No projects match. Clear the search or pick another language.' : 'No public repositories yet. Publish one on GitHub and it will show up here.'}</div> : (
        <div className="grid" onPointerMove={tilt} onPointerOut={untilt}>
          {list.map((r, i) => {
            const m = meta[r.name] || {};
            return (
              <Link key={r.name} className="card in" href={`/projects/${r.name}`} style={{ '--i': Math.min(i, 12) } as CSSProperties}>
                <Cover name={r.name} accent={m.accent} />
                <h3>{r.name}{isPin(r) && <span className="pinb">Pinned</span>}</h3>
                {(m.tagline || r.description) ? <p>{m.tagline || r.description}</p> : <p className="e">No description yet. The code speaks for itself.</p>}
                <div className="meta">
                  {langsOf(r)[0] && <span>{langsOf(r).slice(0, 2).join(', ')}</span>}
                  <span>★ {r.stargazers_count}</span><span>Forks {r.forks_count}</span><span>Updated {ago(r.pushed_at)}</span>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </>
  );
}
