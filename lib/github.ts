import { SITE } from './config';
import { score } from './util';

const API = 'https://api.github.com';
const H = (accept = 'application/vnd.github+json'): Record<string, string> => ({
  Accept: accept, 'X-GitHub-Api-Version': '2022-11-28',
  ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}),
});
export type Repo = {
  name: string; description: string | null; html_url: string; homepage: string | null; language: string | null;
  stargazers_count: number; forks_count: number; pushed_at: string; created_at: string;
  topics?: string[]; archived: boolean; fork: boolean; languages?: string[];
};
export type Day = { date: string; count: number };
export type Activity = { days: Day[]; total: number; source: 'graphql' | 'events' | 'none' };

async function gh<T>(path: string): Promise<T> {
  const r = await fetch(API + path, { headers: H(), next: { revalidate: 1800 } });
  if (!r.ok) { const e = new Error(String(r.status)) as Error & { status?: number; rem?: string | null }; e.status = r.status; e.rem = r.headers.get('x-ratelimit-remaining'); throw e; }
  return r.json() as Promise<T>;
}
const explain = (e: unknown) => {
  const x = e as { status?: number; rem?: string | null };
  if (x.status === 404) return `No GitHub user named “${SITE.github}”. Check GITHUB_USERNAME.`;
  if (x.status === 403 && x.rem === '0') return 'GitHub’s API limit was reached. It will recover shortly.';
  return 'GitHub could not be reached right now.';
};

export async function getRepos(): Promise<{ repos: Repo[]; error?: string }> {
  try {
    let all: Repo[] = [];
    for (let p = 1; p <= 5; p++) {
      const b = await gh<Repo[]>(`/users/${SITE.github}/repos?per_page=100&type=owner&sort=pushed&page=${p}`);
      all = all.concat(b); if (b.length < 100) break;
    }
    all = all.filter((r) => !SITE.hideRepos.includes(r.name) && !r.archived && (SITE.showForks || !r.fork));
    const top = [...all].sort((a, b) => score(b) - score(a)).slice(0, 12);
    await Promise.all(top.map(async (r) => {
      try { r.languages = Object.keys(await gh<Record<string, number>>(`/repos/${SITE.github}/${r.name}/languages`)); } catch { /* keep primary language */ }
    }));
    return { repos: all };
  } catch (e) { return { repos: [], error: explain(e) }; }
}

export async function getRepo(name: string): Promise<Repo | null> {
  try {
    const r = await gh<Repo>(`/repos/${SITE.github}/${encodeURIComponent(name)}`);
    try { r.languages = Object.keys(await gh<Record<string, number>>(`/repos/${SITE.github}/${encodeURIComponent(name)}/languages`)); } catch {}
    return r;
  } catch { return null; }
}
// GitHub renders the README to sanitized HTML for us, so no markdown dependency is needed.
export async function getReadme(name: string): Promise<string | null> {
  try {
    const r = await fetch(`${API}/repos/${SITE.github}/${encodeURIComponent(name)}/readme`, { headers: H('application/vnd.github.html+json'), next: { revalidate: 1800 } });
    return r.ok ? await r.text() : null;
  } catch { return null; }
}
export async function getCommits(name: string) {
  try {
    const c = await gh<{ html_url: string; commit: { message: string; author: { date: string } } }[]>(`/repos/${SITE.github}/${encodeURIComponent(name)}/commits?per_page=6`);
    return c.map((x) => ({ msg: x.commit.message.split('\n')[0], date: x.commit.author.date, url: x.html_url }));
  } catch { return []; }
}

// Full year via GraphQL when a server-side token exists; otherwise the public events feed (about 90 days).
export async function getActivity(): Promise<Activity> {
  if (process.env.GITHUB_TOKEN) {
    try {
      const to = new Date(), from = new Date(to.getTime() - 364 * 864e5);
      const query = `query($u:String!,$f:DateTime!,$t:DateTime!){user(login:$u){contributionsCollection(from:$f,to:$t){contributionCalendar{totalContributions weeks{contributionDays{date contributionCount}}}}}}`;
      const r = await fetch(API + '/graphql', { method: 'POST', headers: { ...H(), 'Content-Type': 'application/json' }, body: JSON.stringify({ query, variables: { u: SITE.github, f: from.toISOString(), t: to.toISOString() } }), next: { revalidate: 3600 } });
      const cal = (await r.json()).data.user.contributionsCollection.contributionCalendar;
      const days: Day[] = cal.weeks.flatMap((w: { contributionDays: { date: string; contributionCount: number }[] }) => w.contributionDays.map((d) => ({ date: d.date, count: d.contributionCount })));
      return { days, total: cal.totalContributions, source: 'graphql' };
    } catch { /* fall through to events */ }
  }
  try {
    const by: Record<string, number> = {};
    for (let p = 1; p <= 10; p++) {
      const b = await gh<{ type: string; created_at: string; payload: { size?: number } }[]>(`/users/${SITE.github}/events/public?per_page=30&page=${p}`);
      b.forEach((e) => { if (e.type === 'PushEvent') { const d = e.created_at.slice(0, 10); by[d] = (by[d] || 0) + (e.payload.size || 1); } });
      if (b.length < 30) break;
    }
    const n = new Date(), T = Date.UTC(n.getUTCFullYear(), n.getUTCMonth(), n.getUTCDate()), days: Day[] = [];
    for (let i = 89; i >= 0; i--) { const d = new Date(T - i * 864e5).toISOString().slice(0, 10); days.push({ date: d, count: by[d] || 0 }); }
    return { days, total: days.reduce((a, b) => a + b.count, 0), source: 'events' };
  } catch { return { days: [], total: 0, source: 'none' }; }
}
