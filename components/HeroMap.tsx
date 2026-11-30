'use client';
import { useEffect, useRef } from 'react';

const CL = [
  { n: 'LLM apps', c: '#2747e8', p: [0.64, 0.3] }, { n: 'Deep learning', c: '#e0568d', p: [0.84, 0.58] },
  { n: 'MLOps', c: '#14a37f', p: [0.6, 0.78] }, { n: 'Data', c: '#e6a700', p: [0.9, 0.2] },
].map((c) => ({ ...c, x: 0, y: 0 }));
type P = { i: number; hx: number; hy: number; x: number; y: number; ph: number };

export default function HeroMap() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current!, x = cv.getContext('2d')!, hero = cv.parentElement!;
    const RM = matchMedia('(prefers-reduced-motion:reduce)').matches;
    let W = 0, H = 0, P: P[] = [], live = true, fg = '#29251F', raf = 0; const m = { x: -999, y: -999 }; const t0 = performance.now();
    const mob = () => W < 760;
    const size = () => {
      const r = cv.getBoundingClientRect(), d = devicePixelRatio || 1; W = r.width; H = r.height; cv.width = W * d; cv.height = H * d; x.setTransform(d, 0, 0, d, 0, 0); P = [];
      CL.forEach((c, i) => {
        c.x = c.p[0] * W; c.y = (mob() ? 0.5 + c.p[1] * 0.46 : c.p[1]) * H;
        for (let k = 0; k < 42; k++) { const a = Math.random() * 6.283, r = Math.pow(Math.random(), 0.6) * Math.min(W, H) * (mob() ? 0.1 : 0.15); P.push({ i, hx: c.x + Math.cos(a) * r, hy: c.y + Math.sin(a) * r * 0.8, x: Math.random() * W, y: Math.random() * H, ph: Math.random() * 6.28 }); }
      });
    };
    const draw = (now: number) => {
      const e = RM ? 1 : Math.min(1, (now - t0) / 2600), k = 1 - Math.pow(1 - e, 3), T = now / 1000; x.clearRect(0, 0, W, H);
      for (const p of P) {
        const tx = p.hx + (RM ? 0 : Math.sin(T * 0.6 + p.ph) * 5), ty = p.hy + (RM ? 0 : Math.cos(T * 0.5 + p.ph) * 5);
        let fx = 0, fy = 0; const dx = p.x - m.x, dy = p.y - m.y, d = Math.hypot(dx, dy);
        if (d < 120) { const f = (120 - d) / 120; fx = (dx / d) * f * 40; fy = (dy / d) * f * 40; }
        p.x += (tx + fx - p.x) * (0.03 + 0.09 * k); p.y += (ty + fy - p.y) * (0.03 + 0.09 * k);
      }
      x.lineWidth = 1;
      for (let a = 0; a < P.length; a++) for (let b = a + 1; b < P.length; b++) {
        const A = P[a], B = P[b]; if (A.i !== B.i) continue; const d = Math.hypot(A.x - B.x, A.y - B.y);
        if (d < 34) { x.globalAlpha = (1 - d / 34) * 0.35 * k; x.strokeStyle = CL[A.i].c; x.beginPath(); x.moveTo(A.x, A.y); x.lineTo(B.x, B.y); x.stroke(); }
      }
      for (const p of P) { x.globalAlpha = 0.55 + 0.45 * k; x.fillStyle = CL[p.i].c; x.beginPath(); x.arc(p.x, p.y, 2.6, 0, 6.283); x.fill(); }
      x.globalAlpha = k; x.fillStyle = fg; x.font = '600 13px "Instrument Sans",sans-serif'; x.textAlign = 'center';
      CL.forEach((c) => {
  const labelWidth = x.measureText(c.n).width;

  const labelX = Math.max(
    labelWidth / 2 + 12,
    Math.min(W - labelWidth / 2 - 12, c.x)
  );

  const labelY = Math.max(
    24,
    Math.min(
      H - 16,
      c.y - Math.min(W, H) * 0.08 - 12
    )
  );

  x.fillText(c.n, labelX, labelY);
}); x.globalAlpha = 1;
    };
    const loop = (now: number) => { if (live && !document.hidden) draw(now); raf = requestAnimationFrame(loop); };
    const col = () => {
      const root = getComputedStyle(document.documentElement);
      fg = root.getPropertyValue('--fg').trim() || fg;
      const accent = root.getPropertyValue('--acc').trim() || '#87947A';
      const secondary = root.getPropertyValue('--hi').trim() || '#C77D5B';
      CL.forEach((c, i) => { c.c = i % 2 ? secondary : accent; });
    };
    const move = (ev: PointerEvent) => { const r = cv.getBoundingClientRect(); m.x = ev.clientX - r.left; m.y = ev.clientY - r.top; };
    const leave = () => { m.x = m.y = -999; };
    const io = new IntersectionObserver((es) => { live = es[0].isIntersecting; }); io.observe(hero);
    const mo = new MutationObserver(col); mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    const mq = matchMedia('(prefers-color-scheme:dark)'); mq.addEventListener('change', col);
    hero.addEventListener('pointermove', move); hero.addEventListener('pointerleave', leave); addEventListener('resize', size);
    size(); col(); raf = requestAnimationFrame(loop); document.fonts?.ready.then(col);
    return () => { cancelAnimationFrame(raf); io.disconnect(); mo.disconnect(); mq.removeEventListener('change', col); hero.removeEventListener('pointermove', move); hero.removeEventListener('pointerleave', leave); removeEventListener('resize', size); };
  }, []);
  return <canvas ref={ref} id="map" aria-hidden="true" />;
}
