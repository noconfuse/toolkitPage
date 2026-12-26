import { ImageResponse } from 'next/og';
import { SITE_NAME } from '@/lib/site-config';

// 社交分享图（1200×630），构建期生成，无外部资源依赖。
export const alt = SITE_NAME;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const INK = '#0f2b28';
const GREEN = '#0f3d3a';
const BG = '#f7f6f3';

export default function OpengraphImage() {
  // 3×3 点阵，中心缺失
  const cells = Array.from({ length: 9 }, (_, i) => i);

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 96px',
          background: BG,
          color: INK,
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              fontSize: 104,
              fontWeight: 700,
              letterSpacing: '-0.03em',
              lineHeight: 1,
            }}
          >
            <div
              style={{
                width: 30,
                height: 30,
                borderRadius: 15,
                background: GREEN,
                marginRight: 22,
              }}
            />
            {SITE_NAME}
          </div>
          <div style={{ fontSize: 32, color: '#4b5b58', marginTop: 28 }}>
            Local-first browser tools · nothing uploaded
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', width: 216, height: 216 }}>
          {cells.map((i) => (
            <div
              key={i}
              style={{
                width: 56,
                height: 56,
                margin: 8,
                borderRadius: 28,
                background: i === 4 ? 'transparent' : GREEN,
              }}
            />
          ))}
        </div>
      </div>
    ),
    size
  );
}
