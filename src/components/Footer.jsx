const SOCIAL = [
  { label: 'Twitter',   href: '#' },
  { label: 'Dribbble',  href: '#' },
  { label: 'LinkedIn',  href: '#' },
  { label: 'GitHub',    href: '#' },
]

export default function Footer() {
  return (
    <footer className="site-footer" style={{
      borderTop: '1px solid var(--glass-border)',
      padding: '28px 5vw',
      display: 'flex', alignItems: 'center',
      justifyContent: 'space-between',
      flexWrap: 'wrap', gap: 16,
    }}>
      <div className="site-footer-brand" style={{ display: 'flex', alignItems: 'center', gap: 32 }}>
        <span style={{
          fontFamily: "'Syne', sans-serif",
          fontWeight: 800, fontSize: 14,
          letterSpacing: '-0.02em',
          color: 'var(--ink)',
        }}>
          FORMA
        </span>
        <span style={{ fontSize: 12, color: 'var(--ink-dim)' }}>
          © 2026 Forma Studio. All rights reserved.
        </span>
        <a
          href="https://github.com/terminalchai"
          target="_blank"
          rel="noreferrer"
          style={{
            fontSize: 12,
            color: 'var(--gold)',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            fontWeight: 600,
            borderBottom: '1px solid rgba(201,169,110,0.22)',
            paddingBottom: 2,
          }}
        >
          Built by terminalchai
        </a>
      </div>

      <div className="site-footer-social" style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
        {SOCIAL.map(({ label, href }) => (
          <a key={label} href={href} style={{
            fontSize: 12,
            color: 'var(--ink-dim)',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            fontWeight: 500,
            transition: 'color 0.2s',
          }}
            onMouseEnter={e => e.currentTarget.style.color = 'var(--ink)'}
            onMouseLeave={e => e.currentTarget.style.color = 'var(--ink-dim)'}
          >
            {label}
          </a>
        ))}
      </div>

      <div className="site-footer-status" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#4ade80', boxShadow: '0 0 8px #4ade80', display: 'inline-block' }} />
        <span style={{ fontSize: 12, color: 'var(--ink-dim)', letterSpacing: '0.05em' }}>Available for new projects</span>
      </div>
    </footer>
  )
}
