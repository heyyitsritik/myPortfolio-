import type { Activity as A } from '@/lib/github';
const lvl = (n: number) => (!n ? 0 : n < 3 ? 1 : n < 6 ? 2 : n < 10 ? 3 : 4);

export default function Activity({ a, github }: { a: A; github: string }) {
  const link = <a href={`https://github.com/${github}`} target="_blank" rel="noopener">View on GitHub</a>;
  if (!a.days.length) return <p className="stats">Activity is unavailable right now. {link}.</p>;
  const c = a.days.map((d) => d.count);
  let run = 0, longest = 0; c.forEach((n) => { run = n ? run + 1 : 0; longest = Math.max(longest, run); });
  let i = c.length - 1; if (!c[i]) i--; let cur = 0; while (i >= 0 && c[i]) { cur++; i--; }
  const first = new Date(a.days[0].date + 'T00:00:00Z').getUTCDay();
  return (
    <>
      <div className="heat heat-y" role="img" aria-label={`GitHub activity, ${a.total} contributions`}>
        {a.days.map((d, k) => <i key={d.date} data-l={lvl(d.count)} title={`${d.count} on ${d.date}`} style={k === 0 ? { gridRowStart: first + 1 } : undefined} />)}
      </div>
      <p className="stats">
        <span>total: <b>{a.total}</b></span><span>active days: <b>{c.filter(Boolean).length}</b></span><span>best day: <b>{Math.max(...c)}</b></span>
        <span>current streak: <b>{cur}d</b></span><span>longest streak: <b>{longest}d</b></span>{link}
      </p>
      {a.source === 'events' && <p className="stats">Showing public commits from the last 90 days. Add a server-side GITHUB_TOKEN to show the full year.</p>}
    </>
  );
}
