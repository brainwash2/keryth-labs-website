import { ImageResponse } from 'next/og';
import { SITE_URL } from '@/lib/site';

export const alt = 'KERYTH LABS — Independent software engineering studio';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#17191D',
          color: '#EEECE5',
          padding: '72px',
          border: '18px solid #24272B',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
          <div
            style={{
              width: 56,
              height: 56,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: '2px solid #C77C53',
              borderRadius: 12,
              color: '#D99A76',
              fontSize: 36,
              fontWeight: 700,
            }}
          >
            K
          </div>
          <div style={{ display: 'flex', gap: 14, alignItems: 'baseline' }}>
            <span style={{ fontSize: 34, letterSpacing: 1, fontWeight: 700 }}>KERYTH</span>
            <span style={{ color: '#D99A76', fontSize: 20, letterSpacing: 5 }}>LABS</span>
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
          <div style={{ color: '#D99A76', fontSize: 20, letterSpacing: 7, textTransform: 'uppercase' }}>
            Independent software engineering studio
          </div>
          <div style={{ fontSize: 76, lineHeight: 1.05, letterSpacing: -2, maxWidth: 940 }}>
            Complex ideas. Engineered into reality.
          </div>
          <div style={{ color: '#BDB7AE', fontSize: 26 }}>
            Custom software · AI engineering · Intelligent automation
          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', color: '#8D877F', fontSize: 18 }}>
          <span>ALGERIA · REMOTE WORLDWIDE</span>
          <span>{SITE_URL.host}</span>
        </div>
      </div>
    ),
    size
  );
}
