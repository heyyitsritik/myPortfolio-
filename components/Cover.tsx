import { hue } from '@/lib/util';
// A deterministic generated cover: same repo name, same artwork. Pass accent to override the hue.
export default function Cover({ name, accent }: { name: string; accent?: number }) {
  const h = accent ?? hue(name);
  let seed = hue(name) * 97 + name.length * 13 + 1;
  const rnd = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
  const cells: React.ReactNode[] = [];
  for (let y = 0; y < 6; y++) for (let x = 0; x < 12; x++) {
    const v = rnd();
    if (v > 0.6) cells.push(<rect key={`${x}-${y}`} x={x * 20 + 4} y={y * 20 + 4} width={v > 0.9 ? 16 : 7} height={v > 0.9 ? 16 : 7} rx="2" fill={`hsl(${h} 70% ${v > 0.9 ? 48 : 60}%)`} opacity={0.3 + v * 0.6} />);
  }
  let d = ''; let y = 28 + rnd() * 20;
  for (let i = 0; i <= 12; i++) { y = Math.min(112, y + 4 + rnd() * 10 - (i > 6 ? 6 : 0)); d += `${i ? 'L' : 'M'}${i * 20 + 4},${Math.max(14, 118 - y)} `; }
  return (
    <svg className="cover" viewBox="0 0 244 124" preserveAspectRatio="xMidYMid slice" aria-hidden="true" style={{ background: `hsl(${h} 70% 50% / .13)` }}>
      {cells}<path d={d} fill="none" stroke={`hsl(${h} 75% 45%)`} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
