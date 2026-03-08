import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { FadeUp } from './ui/LineReveal'

const TESTIMONIALS = [
  {
    quote: "FORMA didn't just build our product — they re-imagined what it could be. The attention to craft, interaction detail, and overall execution was beyond anything we expected.",
    author: 'Aya Nakamura',
    role: 'CEO, Polars',
    logo: 'POLARS',
    accentColor: '#60a5fa',
  },
]

export default function Testimonial() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const t = TESTIMONIALS[0]

  return (
    <section
      ref={ref}
      style={{
        padding: '140px 5vw',
        borderTop: '1px solid var(--glass-border)',
        position: 'relative',
      }}
    >
      {/* subtle glow */}
      <div style={{
        position: 'absolute', left: '50%', top: '50%',
        width: 800, height: 500,
        background: 'radial-gradient(ellipse, rgba(201,169,110,0.04) 0%, transparent 65%)',
        transform: 'translate(-50%,-50%)',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: 1100, margin: '0 auto', position: 'relative', zIndex: 1 }}>
        {/* label row */}
        <FadeUp delay={0}>
          <div className="testimonial-head" style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            marginBottom: 72,
          }}>
            <span className="label">What clients say</span>
            <span style={{
              fontFamily: "'Syne', sans-serif",
              fontSize: 13, fontWeight: 700, letterSpacing: '0.15em',
              color: 'var(--ink-dim)',
            }}>{t.logo}</span>
          </div>
        </FadeUp>

        {/* big quote */}
        <div style={{ marginBottom: 64 }}>
          {/* opening quote mark */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 0.4, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.05 }}
            style={{
              fontFamily: "'Syne', sans-serif",
              fontSize: 'clamp(64px, 7vw, 100px)',
              fontWeight: 800,
              lineHeight: 0.7,
              color: 'var(--gold)',
              marginBottom: 20,
              userSelect: 'none',
            }}
          >
            &ldquo;
          </motion.div>

          <FadeUp delay={0.18}>
            <blockquote style={{
              fontFamily: "'Syne', sans-serif",
              fontSize: 'clamp(24px, 3.2vw, 50px)',
              fontWeight: 600,
              lineHeight: 1.22,
              letterSpacing: '-0.025em',
              color: 'var(--ink)',
              margin: 0,
              maxWidth: 920,
            }}>
              {t.quote}
            </blockquote>
          </FadeUp>
        </div>

        {/* author */}
        <FadeUp delay={0.55}>
          <div className="testimonial-author" style={{
            display: 'flex', alignItems: 'center', gap: 20,
            borderTop: '1px solid var(--glass-border)', paddingTop: 32,
          }}>
            <div style={{
              width: 44, height: 44, borderRadius: '50%',
              background: `radial-gradient(circle, ${t.accentColor}33 0%, transparent 70%)`,
              border: `1px solid ${t.accentColor}44`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0,
            }}>
              <span style={{
                fontFamily: "'Syne', sans-serif", fontSize: 14,
                fontWeight: 700, color: t.accentColor,
                letterSpacing: '-0.02em',
              }}>
                {t.author.split(' ').map(w => w[0]).join('')}
              </span>
            </div>
            <div>
              <div style={{
                fontFamily: "'Syne', sans-serif",
                fontSize: 16, fontWeight: 700,
                color: 'var(--ink)', letterSpacing: '-0.01em',
              }}>{t.author}</div>
              <div style={{
                fontSize: 12, color: 'var(--ink-dim)',
                marginTop: 3, letterSpacing: '0.06em',
              }}>{t.role}</div>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  )
}
