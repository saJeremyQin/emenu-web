import { ImageResponse } from 'next/og';

// The 1200 x 630 preview image for shared links, drawn at build time into out/og.png.
// A route named og.png, not opengraph-image.tsx: that one is exported as a file with no
// extension, which the CloudFront function would rewrite to .html and S3 wouldn't serve as
// image/png. Pages point at it through OPEN_GRAPH_BASE in lib/site.ts.
export const dynamic = 'force-static';

const size = { width: 1200, height: 630 };

const ORANGE = '#E9983E';

export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '80px',
          background: '#FFF8F0',
          borderBottom: `24px solid ${ORANGE}`,
        }}
      >
        <div style={{ display: 'flex', fontSize: 96, fontWeight: 700, color: ORANGE }}>eMenu</div>
        <div style={{ display: 'flex', marginTop: 24, fontSize: 56, fontWeight: 700, color: '#1F2937' }}>
          Table ordering for restaurants
        </div>
        <div style={{ display: 'flex', marginTop: 24, fontSize: 32, color: '#4B5563' }}>
          Waiters order at the table on a phone or tablet. Free for up to 8 tables.
        </div>
      </div>
    ),
    size,
  );
}
