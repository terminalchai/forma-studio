import { motion } from 'framer-motion'
import { LineReveal, FadeUp } from './ui/LineReveal'
import MagneticButton from './ui/MagneticButton'

export default function Contact() {
  return (
    <section
      id="contact"
      className="contact-section"
      style={{
        padding: '160px 5vw 120px',
        maxWidth: 'none',
        borderTop: '1px solid var(--glass-border)',
        minHeight: '88vh',
        display: 'flex', flexDirection: 'column',
        justifyContent: 'space-between',
        position: 'relative', overflow: 'hidden',
      }}
    >
      {/* subtle radial glow behind headline */}
      <div className="contact-glow" style={{
        position: 'absolute', bottom: '20%', left: '40%',
        width: 600, height: 600, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(201,169,110,0.05) 0%, transparent 70%)',
        transform: 'translate(-50%, 0)',
        pointerEvents: 'none', zIndex: 0,
      }} />

      {/* label */}
      <FadeUp delay={0} style={{ position: 'relative', zIndex: 2 }}>
        <span className="label">Get in touch</span>
      </FadeUp>

      {/* mega headline */}
      <div className="contact-headline" style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '60px 0', position: 'relative', zIndex: 2 }}>
        {[
          { text: "LET'S BUILD", outline: false },
          { text: 'SOMETHING',   outline: false },
          { text: 'REAL.',       outline: true  },
        ].map(({ text, outline }, i) => (
          <LineReveal key={text} delay={0.1 + i * 0.17} duration={1.05}>
            <div style={{
              fontFamily: "'Syne', sans-serif",
              fontWeight: 800,
              fontSize: 'clamp(58px, 10.5vw, 168px)',
              lineHeight: 0.9,
              letterSpacing: '-0.045em',
              color: outline ? 'transparent' : 'var(--ink)',
              WebkitTextStroke: outline ? '1px rgba(240,235,225,0.28)' : '0',
              userSelect: 'none',
            }}>{text}</div>
          </LineReveal>
        ))}
      </div>

      {/* bottom row */}
      <FadeUp delay={0.65} style={{ position: 'relative', zIndex: 2 }}>
        <div className="contact-bottom" style={{
          display: 'flex', alignItems: 'flex-end',
          justifyContent: 'space-between',
          flexWrap: 'wrap', gap: 32,
          borderTop: '1px solid var(--glass-border)', paddingTop: 36,
        }}>
          {/* email */}
          <div className="contact-email">
            <p style={{
              fontSize: 11, letterSpacing: '0.25em', textTransform: 'uppercase',
              color: 'var(--ink-dim)', marginBottom: 10, fontWeight: 500,
            }}>Drop us a line</p>
            <a href="mailto:hello@forma.studio" style={{
              fontFamily: "'Syne', sans-serif",
              fontSize: 'clamp(18px, 2.2vw, 32px)',
              fontWeight: 600, letterSpacing: '-0.02em',
              color: 'var(--ink)',
              borderBottom: '1px solid rgba(255,255,255,0.14)', paddingBottom: 4,
              transition: 'color 0.25s, border-color 0.25s',
              display: 'inline-block',
            }}
              onMouseEnter={e => { e.currentTarget.style.color = 'var(--gold)'; e.currentTarget.style.borderColor = 'var(--gold)' }}
              onMouseLeave={e => { e.currentTarget.style.color = 'var(--ink)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.14)' }}
            >
              hello@forma.studio
            </a>
          </div>

          {/* cta */}
          <div className="contact-actions" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 14 }}>
            <MagneticButton strength={0.45}>
              <motion.a
                className="contact-primary-cta"
                href="#"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: 14,
                  padding: '16px 38px', borderRadius: 999,
                  background: 'var(--ink)', color: 'var(--bg)',
                  fontFamily: "'Syne', sans-serif",
                  fontWeight: 700, fontSize: 14, letterSpacing: '0.02em',
                  whiteSpace: 'nowrap',
                }}
              >
                Start a project
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M2 8h12M9 4l5 4-5 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </motion.a>
            </MagneticButton>
            <a className="contact-secondary-cta" href="#" style={{
              fontSize: 13, color: 'var(--ink-dim)',
              letterSpacing: '0.04em', paddingBottom: 2,
              borderBottom: '1px solid var(--glass-border)',
              transition: 'color 0.2s',
            }}
              onMouseEnter={e => e.currentTarget.style.color = 'var(--ink-mid)'}
              onMouseLeave={e => e.currentTarget.style.color = 'var(--ink-dim)'}
            >
              Or book a 30-min call →
            </a>
          </div>
        </div>
      </FadeUp>
    </section>
  )
}
