import { ImageResponse } from 'next/og';

export const alt = 'tobenoticed — You make the product. We get it noticed.';
export const size = {
  width: 1200,
  height: 630,
};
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
          backgroundColor: '#FFFFFF',
          padding: '72px',
          color: '#0D0F16',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div
            style={{
              backgroundColor: '#2A5FD8',
              color: '#FFFFFF',
              padding: '10px 18px',
              fontSize: '30px',
              fontWeight: 800,
            }}
          >
            to
          </div>
          <div style={{ fontSize: '38px', fontWeight: 800, letterSpacing: '-0.03em' }}>
            benoticed
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '940px' }}>
          <div
            style={{
              fontSize: '82px',
              fontWeight: 800,
              lineHeight: 0.98,
              letterSpacing: '-0.035em',
            }}
          >
            You make the product. We get it noticed.
          </div>
          <div style={{ fontSize: '30px', color: '#505666' }}>
            Story, creatives and selling for brands that deserve a second look.
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div
            style={{
              backgroundColor: '#2A5FD8',
              color: '#FFFFFF',
              padding: '16px 30px',
              fontSize: '26px',
              fontWeight: 700,
            }}
          >
            Free 20-minute check-up
          </div>
          <div style={{ fontSize: '24px', color: '#505666' }}>tobenoticed</div>
        </div>
      </div>
    ),
    { ...size },
  );
}
