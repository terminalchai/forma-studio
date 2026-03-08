const ITEMS = [
  'IDENTITY',
  '·',
  'WEB  DESIGN',
  '·',
  'MOTION',
  '·',
  'BRANDING',
  '·',
  'UI / UX',
  '·',
  'GLASS  MORPHISM',
  '·',
  'INTERACTION',
  '·',
  '3D  DESIGN',
  '·',
]

function Track({ reverse = false, speed = '30s' }) {
  const doubled = [...ITEMS, ...ITEMS]
  return (
    <div style={{ overflow: 'hidden' }}>
      <div
        className={`marquee-track${reverse ? ' reverse' : ''}`}
        style={{ animationDuration: speed }}
      >
        {doubled.map((item, i) => (
          <span key={i} className="marquee-item" style={{
            display: 'inline-block',
            padding: '0 28px',
            fontFamily: "'Syne', sans-serif",
            fontSize: 12,
            fontWeight: 700,
            letterSpacing: '0.25em',
            textTransform: 'uppercase',
            color: item === '·' ? 'var(--gold)' : 'var(--ink-dim)',
            lineHeight: 1,
          }}>
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}

export default function MarqueeStrip() {
  return (
    <div className="marquee-strip" style={{
      padding: '32px 0',
      borderTop: '1px solid var(--glass-border)',
      borderBottom: '1px solid var(--glass-border)',
      display: 'flex', flexDirection: 'column', gap: 18,
      overflow: 'hidden',
    }}>
      <Track />
      <Track reverse speed="38s" />
    </div>
  )
}
