import { ImageResponse } from 'next/og'
import { profile, seo, siteUrl } from '@/data/portfolio'

export const alt = seo.title
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '0 96px',
          background: '#0f172a',
          color: '#f8fafc',
        }}
      >
        <div style={{ width: 120, height: 8, background: '#60a5fa', marginBottom: 48 }} />
        <div style={{ fontSize: 96, letterSpacing: -2 }}>{profile.name}</div>
        <div style={{ fontSize: 52, color: '#60a5fa', marginTop: 16 }}>{profile.title}</div>
        <div style={{ fontSize: 34, color: '#cbd5e1', marginTop: 40 }}>{profile.positioning}</div>
        <div style={{ fontSize: 26, color: '#94a3b8', marginTop: 64 }}>
          {new URL(siteUrl).host}
        </div>
      </div>
    ),
    size,
  )
}
