import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Cover from '@/components/Cover';
import { PROJECTS, SITE } from '@/lib/config';
import { getCommits, getReadme, getRepo } from '@/lib/github';
import { ago } from '@/lib/util';

export const revalidate = 1800;
type Props = { params: { slug: string } };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const r = await getRepo(params.slug);
  if (!r) return { title: 'Project not found' };
  const desc = PROJECTS[r.name]?.tagline || r.description || `${r.name}, a project by ${SITE.name}.`;
  return { title: r.name, description: desc, alternates: { canonical: `/projects/${r.name}` }, openGraph: { title: r.name, description: desc, type: 'article' } };
}

export default async function ProjectPage({ params }: Props) {
  const r = await getRepo(params.slug);
  if (!r) notFound();
  const [readme, commits] = await Promise.all([getReadme(r.name), getCommits(r.name)]);
  const o = PROJECTS[r.name] || {}, cs = o.caseStudy;
  return (
    <article className="detail">
      <a className="crumb" href="/#projects">Back to projects</a>
      <Cover name={r.name} accent={o.accent} />
      <h1>{r.name}</h1>
      <p className="big lede" style={{ marginTop: '1rem' }}>{o.tagline || r.description || 'No description yet. The code speaks for itself.'}</p>
      <div className="meta" style={{ margin: '1rem 0' }}>
        {r.languages?.length ? <span>{r.languages.join(', ')}</span> : r.language ? <span>{r.language}</span> : null}
        <span>★ {r.stargazers_count}</span><span>Forks {r.forks_count}</span><span>Updated {ago(r.pushed_at)}</span>
      </div>
      {!!r.topics?.length && <div className="tags">{r.topics.map((t) => <span key={t}>{t}</span>)}</div>}
      <div className="cta"><a className="btn p" href={r.html_url} target="_blank" rel="noopener">View source on GitHub</a>{r.homepage && <a className="btn" href={r.homepage} target="_blank" rel="noopener">Live site</a>}</div>

      {cs && (<>
        <h2>The problem</h2><p className="lede">{cs.problem}</p>
        <h2>Architecture</h2><ol className="cs-steps">{cs.architecture.map((s) => <li key={s}>{s}</li>)}</ol>
        <h2>Technical decisions</h2><div className="cs">{cs.decisions.map((d) => <div key={d.title}><h3>{d.title}</h3><p>{d.body}</p></div>)}</div>
        <h2>Outcome</h2><p className="lede">{cs.outcome}</p>
      </>)}

      {!!commits.length && (<><h2>Recent commits</h2><ul className="commits">{commits.map((c) => <li key={c.url}><a href={c.url} target="_blank" rel="noopener">{c.msg}</a><time>{ago(c.date)}</time></li>)}</ul></>)}
      {readme && (<><h2>README</h2><div className="readme" dangerouslySetInnerHTML={{ __html: readme }} /></>)}
    </article>
  );
}
