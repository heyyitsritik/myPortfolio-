import HeroMap from '@/components/HeroMap';
import CharacterStage from '@/components/CharacterStage';
import Projects from '@/components/Projects';
import Activity from '@/components/Activity';
import Icon from '@/components/Icons';
import { EXPERIENCE, PROJECTS, RECORD, SITE, STACK } from '@/lib/config';
import { getActivity, getRepos } from '@/lib/github';
import WorldEnvironment from '@/components/WorldEnvironment';

export const revalidate = 1800;

const Pill = ({ href, icon, text, ext }: { href: string; icon: string; text: string; ext?: boolean }) => (
  <a className="pill" href={href} {...(ext ? { target: '_blank', rel: 'noopener' } : {})}><Icon n={icon} />{text}</a>
);

export default async function Home() {
  const [{ repos, error }, activity] = await Promise.all([getRepos(), getActivity()]);
  const meta = Object.fromEntries(Object.entries(PROJECTS).map(([k, v]) => [k, { tagline: v.tagline, accent: v.accent }]));
  const gh = `https://github.com/${SITE.github}`;
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Person', name: SITE.name, jobTitle: 'Machine Learning Engineer', url: SITE.url, address: { '@type': 'PostalAddress', addressLocality: 'Gurugram', addressCountry: 'IN' }, sameAs: [gh, SITE.linkedin] }) }} />
      <section className="hero" id="top" aria-label="Introduction">
        <HeroMap />
        <WorldEnvironment />
         <CharacterStage />
        <div className="hero-in">
          <p className="hero-eyebrow">MACHINE LEARNING ENGINEER · MLOPS · GENAI</p><h1>Models are easy. <span>Systems are the work.</span></h1>
          <p className="lede">I’m Ritik, a machine learning engineer in Gurugram. Since 2021 I’ve taken models out of notebooks and into services that people depend on.</p>
          <div className="cta"><a className="btn p" href="#projects">See my projects</a><a className="btn" href="#contact">Get in touch</a></div>
          <p className="hint">I build dependable machine learning systems, from model development to production.</p>
        </div>
      </section>

      <section className="sec" id="about"><div className="rail"><h2>About</h2><p>Who is behind the repos</p></div>
        <div><p className="big">I build machine learning that keeps working after the demo: measured, served behind clean APIs, and cheap to change.</p>
          <dl className="pr">
            <div><dt>Measure before tuning</dt><dd>A baseline and a real metric come first. Cleverness comes later.</dd></div>
            <div><dt>Ship the smallest thing that teaches</dt><dd>A deployed v1 answers more questions than a perfect notebook.</dd></div>
            <div><dt>Make it observable</dt><dd>If I can’t see a model misbehave, I can’t fix it.</dd></div>
          </dl></div></section>

      <section className="sec" id="stack"><div className="rail"><h2>Stack</h2><p>What I reach for</p></div>
        <div>{STACK.map(([g, items]) => <div className="grp" key={g}><h3>{g}</h3><div className="chips">{items.map((t) => <span className="chip" key={t}>{t}</span>)}</div></div>)}</div></section>

      <section className="sec" id="projects"><div className="rail"><h2>Projects</h2><p>Pulled live from my public GitHub repositories. New repos appear here on their own.</p></div>
        <div><Projects repos={repos} error={error} pinned={SITE.pinned} meta={meta} github={SITE.github} /></div></section>

      <section className="sec" id="experience"><div className="rail"><h2>Experience</h2><p>Newest first</p></div>
        <div><ol className="tl">{EXPERIENCE.map((e) => (
          <li key={e.role + e.org}><h3>{e.role}</h3><div className="w">{e.org}, {e.place}. {e.when}</div><ul>{e.points.map((p) => <li key={p}>{p}</li>)}</ul></li>))}</ol>
          <div className="rec"><h3>Education, publications and patents</h3>{RECORD.map((r) => <div key={r}>{r}</div>)}</div></div></section>

      <section className="sec" id="recognition"><div className="rail"><h2>Recognition</h2><p>Research and intellectual property</p></div>
        <div className="recognition-card">
          <span className="recognition-kicker">INDIAN PATENT · GRANTED 26 JUNE 2025</span>
          <h3>System and Method for Monitoring Social Distancing</h3>
          <p className="patent-number">567974</p>
          <dl><div><dt>Application</dt><dd>202111007503</dd></div><div><dt>Inventors</dt><dd>Ritik and Dr. Rashmi Priyadarshini</dd></div><div><dt>Patentee</dt><dd>Sharda University</dd></div><div><dt>Filed</dt><dd>23 February 2021</dd></div></dl>
          <p className="recognition-note">Patent details presented from the certificate supplied for this portfolio.</p><a className="patent-certificate-link" href="/certificates/social-distancing-patent-certificate.png" target="_blank" rel="noopener">View patent certificate ↗</a>
        </div>
      </section>

      <section className="sec" id="contact"><div className="rail"><h2>Contact</h2><p>Open to ML engineering roles and project work</p></div>
        <div><p className="big">Have a model to ship, or a system to untangle?</p>
          <p style={{ margin: '1.5rem 0 0', color: 'var(--mut)' }}>You can find me at:</p>
          <div className="pills">
            {SITE.emails.map((e) => <Pill key={e} href={`mailto:${e}`} icon="mail" text={e} />)}
            <Pill href={gh} icon="gh" text="GitHub" ext /><Pill href={SITE.linkedin} icon="in" text="LinkedIn" ext /><Pill href={SITE.resume} icon="doc" text="Resume" ext />
          </div></div></section>

      <section className="sec" id="activity"><div className="rail"><h2>Activity</h2><p>Live from GitHub</p></div>
        <div><Activity a={activity} github={SITE.github} /></div></section>
    </>
  );
}
