import { ImageResponse } from 'next/og';
import { PROJECTS } from '@/lib/config';
import { getRepo } from '@/lib/github';
import { hue } from '@/lib/util';
export const alt = 'Project preview';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export default async function Image({ params }: { params: { slug: string } }) {
  const r = await getRepo(params.slug);
  const h = PROJECTS[params.slug]?.accent ?? hue(params.slug);
  const text = PROJECTS[params.slug]?.tagline || r?.description || 'A project by Ritik';
  return new ImageResponse(
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 72, background: '#0b1433', color: '#e6ebff', borderLeft: `24px solid hsl(${h} 75% 58%)` }}>
      <div style={{ fontSize: 36, fontWeight: 700, display: 'flex', color: '#8e9bc2' }}>ritik / projects</div>
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div style={{ fontSize: 84, fontWeight: 800, lineHeight: 1.05, display: 'flex', wordBreak: 'break-all' }}>{params.slug}</div>
        <div style={{ fontSize: 34, color: '#b9c4ee', marginTop: 24, display: 'flex' }}>{text.slice(0, 140)}</div>
      </div>
      <div style={{ fontSize: 28, color: '#8e9bc2', display: 'flex' }}>{(r?.languages || []).slice(0, 3).join(', ')}</div>
    </div>, size);
}
