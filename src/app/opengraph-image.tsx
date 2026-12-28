import { ImageResponse } from 'next/og';

export const alt = "tobenoticed — Your product is good. Let's get it noticed.";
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
          backgroundColor: '#111116',
          padding: '72px',
          color: '#F2F1EC',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
          }}
        >
          <div
            style={{
              backgroundColor: '#2A5FD8',
              color: '#F2F1EC',
              padding: '10px 20px',
              fontSize: '28px',
              fontWeight: 800,
              letterSpacing: '-0.03em',
            }}
          >
            to
          </div>
          <div
            style={{
              fontSize: '36px',
              fontWeight: 800,
              letterSpacing: '-0.03em',
            }}
          >
            benoticed
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '24px',
            maxWidth: '900px',
          }}
        >
          <div
            style={{
              fontSize: '78px',
              fontWeight: 800,
              lineHeight: 1.0,
              letterSpacing: '-0.035em',
            }}
          >
            Your product is good. Let&apos;s get it noticed.
          </div>
          <div
            style={{
              fontSize: '30px',
              color: '#D3D3D2',
              lineHeight: 1.35,
            }}
          >
            Simple marketing and smart AI for good businesses in India.
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div
            style={{
              backgroundColor: '#2A5FD8',
              color: '#F2F1EC',
              padding: '16px 28px',
              fontSize: '26px',
              fontWeight: 700,
            }}
          >
            Get a free 20-minute check-up
          </div>
          <div
            style={{
              fontSize: '24px',
              color: '#D3D3D2',
            }}
          >
            tobenoticed.in
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
