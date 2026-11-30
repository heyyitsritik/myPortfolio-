'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';

const LINKS = [['About', 'about'], ['Stack', 'stack'], ['Projects', 'projects'], ['Experience', 'experience'], ['Patent', 'recognition'], ['Contact', 'contact']];
const WORLDS = [
  { id: 'grand-line', name: 'Grand Line', mark: '航', color: '#789181' },
  { id: 'shinobi', name: 'Shinobi Legacy', mark: '忍', color: '#A65F43' },
  { id: 'hunter', name: "Hunter's Journey", mark: '猎', color: '#879B88' },
  { id: 'atelier', name: 'Atelier', mark: 'A', color: '#29251F' },
];

export default function Header() {
  const [cur, setCur] = useState('');
  const [world, setWorld] = useState('atelier');
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const saved = localStorage.getItem('portfolio-world');
    const initial = WORLDS.some(w => w.id === saved) ? saved! : 'atelier';
    setWorld(initial);
    document.documentElement.dataset.world = initial;
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setCur(e.target.id)), { rootMargin: '-35% 0px -55% 0px' });
    document.querySelectorAll('.sec').forEach((s) => io.observe(s));
    const bar = document.getElementById('bar');
    const on = () => { const h = document.documentElement; if (bar) bar.style.transform = `scaleX(${h.scrollTop / (h.scrollHeight - h.clientHeight || 1)})`; };
    addEventListener('scroll', on, { passive: true });
    return () => { io.disconnect(); removeEventListener('scroll', on); };
  }, []);
  const selectWorld = (id: string) => {
    setWorld(id); setMenuOpen(false);
    document.documentElement.dataset.world = id;
    try { localStorage.setItem('portfolio-world', id); } catch {}
  };
  const recruiterView = () => {
    selectWorld('atelier');
    document.getElementById('about')?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };
  return (
    <header>
      <div id="bar" />
      <Link className="logo" href="/" aria-label="Ritik, home">ritik<span>.</span></Link>
      <nav aria-label="Sections">
        {LINKS.map(([l, id]) => <Link key={id} href={`/#${id}`} aria-current={cur === id ? 'true' : undefined}>{l}</Link>)}
        <button className="recruiter-link" type="button" onClick={recruiterView}>Recruiter view ↗</button>
        <div className="world-select">
          <button className="world-trigger" type="button" aria-expanded={menuOpen} aria-label="Choose visual world" onClick={() => setMenuOpen(v => !v)}>
            <span className="world-dots">{WORLDS.map(w => <i key={w.id} className={world === w.id ? 'active' : ''} style={{ background: w.color }} />)}</span>
            <span className="world-trigger-label">WORLD</span><span aria-hidden="true">⌄</span>
          </button>
          {menuOpen && <div className="world-menu" role="group" aria-label="Choose a world">
            {WORLDS.map(w => <button type="button" key={w.id} className={world === w.id ? 'selected' : ''} onClick={() => selectWorld(w.id)}>
              <span className="world-orb" style={{ background: w.color }}>{w.mark}</span><span>{w.name}</span>{world === w.id && <b aria-label="Selected">✓</b>}
            </button>)}
          </div>}
        </div>
      </nav>
      <button className="mobile-world" type="button" onClick={() => setMenuOpen(v => !v)} aria-expanded={menuOpen}>Worlds ◉</button>
      {menuOpen && <div className="mobile-world-menu">
        <strong>Choose a world</strong>
        {WORLDS.map(w => <button type="button" key={w.id} onClick={() => selectWorld(w.id)}><i style={{background:w.color}} />{w.name}</button>)}
        <hr />
        {LINKS.map(([label, id]) => <Link key={id} href={`/#${id}`} onClick={() => setMenuOpen(false)}>{label}</Link>)}
        <button type="button" onClick={recruiterView}>Recruiter view ↗</button>
      </div>}
    </header>
  );
}
