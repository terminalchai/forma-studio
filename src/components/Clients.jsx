import { motion } from 'framer-motion'
import { FadeUp } from './ui/LineReveal'

const CLIENTS = [
  'Notion', 'Vercel', 'Linear', 'Stripe', 'Figma',
  'Loom', 'Arc Browser', 'Framer', 'Raycast', 'Resend',
]

export default function Clients() {
  return (
    <section
      className="clients-section"
      style={{
        padding: '80px 0',
        borderTop: '1px solid var(--glass-border)',
        overflow: 'hidden',
      }}
    >
      <FadeUp delay={0}>
        <p style={{
          textAlign: 'center',
          fontSize: 11, letterSpacing: '0.28em',
          textTransform: 'uppercase',
          color: 'var(--ink-dim)',
          marginBottom: 40,
        }}>
          Trusted by forward-thinking teams
        </p>
      </FadeUp>

      {/* single-row infinite marquee */}
      <div className="clients-wrap" style={{ position: 'relative', overflow: 'hidden' }}>
        {/* left/right fade edges */}
        <div className="clients-fade clients-fade-left" style={{
          position: 'absolute', left: 0, top: 0, bottom: 0, width: 120, zIndex: 2,
          background: 'linear-gradient(to right, var(--bg), transparent)',
          pointerEvents: 'none',
        }} />
        <div className="clients-fade clients-fade-right" style={{
          position: 'absolute', right: 0, top: 0, bottom: 0, width: 120, zIndex: 2,
          background: 'linear-gradient(to left, var(--bg), transparent)',
          pointerEvents: 'none',
        }} />

        <div className="clients-track" style={{
          display: 'flex',
          gap: 0,
          animation: 'marquee 22s linear infinite',
          width: 'max-content',
        }}>
          {[...CLIENTS, ...CLIENTS, ...CLIENTS].map((name, i) => (
            <motion.div
              key={i}
              whileHover={{ color: 'var(--ink)' }}
              className="clients-item"
              style={{
                display: 'flex', alignItems: 'center', gap: 0,
                padding: '0 40px',
                color: 'var(--ink-dim)',
                fontFamily: "'Syne', sans-serif",
                fontSize: 'clamp(13px, 1.1vw, 16px)',
                fontWeight: 600,
                letterSpacing: '0.04em',
                whiteSpace: 'nowrap',
                transition: 'color 0.22s',
                cursor: 'default',
              }}
            >
              {name}
              <span style={{
                display: 'inline-block',
                marginLeft: 40,
                width: 3, height: 3,
                borderRadius: '50%',
                background: 'rgba(255,255,255,0.12)',
              }} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
