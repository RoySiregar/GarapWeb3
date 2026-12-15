import { ImageResponse } from 'next/og';

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = 'image/png';

type OgInput = { title: string; subtitle?: string; badge?: string };

export function renderOg({ title, subtitle, badge }: OgInput) {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px',
          background: 'linear-gradient(135deg, #07070b 0%, #160b2a 100%)',
          color: '#ffffff',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              fontSize: 30,
              fontWeight: 800,
              letterSpacing: 6,
              color: '#d4d4d8',
            }}
          >
            GARAPWEB3
          </div>
          {badge ? (
            <div
              style={{
                display: 'flex',
                maxWidth: 360,
                padding: '10px 22px',
                border: '2px solid #8b5cf6',
                borderRadius: 999,
                color: '#c4b5fd',
                fontSize: 22,
                fontWeight: 600,
              }}
            >
              {badge}
            </div>
          ) : null}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', maxWidth: 1020, fontSize: 70, fontWeight: 800, lineHeight: 1.08 }}>
            {title}
          </div>
          {subtitle ? (
            <div
              style={{
                display: 'flex',
                marginTop: 26,
                maxWidth: 1000,
                fontSize: 30,
                lineHeight: 1.35,
                color: '#a1a1aa',
              }}
            >
              {subtitle}
            </div>
          ) : null}
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingTop: 28,
            borderTop: '2px solid #27272a',
          }}
        >
          <div style={{ display: 'flex', fontSize: 24, color: '#71717a' }}>
            Airdrop · Testnet · Web3 Games
          </div>
          <div style={{ display: 'flex', fontSize: 24, fontWeight: 700, color: '#a78bfa' }}>DYOR</div>
        </div>
      </div>
    ),
    { ...ogSize }
  );
}
