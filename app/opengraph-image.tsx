import { ImageResponse } from 'next/og';
export const alt = 'Ritik, Machine Learning Engineer';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export default function Image() {
  return new ImageResponse(
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 72, background: '#0b1433', color: '#e6ebff' }}>
      <div style={{ fontSize: 44, fontWeight: 800, display: 'flex' }}>ritik</div>
      <div style={{ fontSize: 100, fontWeight: 800, lineHeight: 1.02, display: 'flex', flexDirection: 'column' }}><span>Models are easy.</span><span style={{ color: '#8da2ff' }}>Systems are the work.</span></div>
      <div style={{ fontSize: 30, color: '#8e9bc2', display: 'flex' }}>Machine Learning Engineer, Gurugram</div>
    </div>, size);
}
