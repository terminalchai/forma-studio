import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { LineReveal, FadeUp } from './ui/LineReveal'

function StudioPhoto() {
  const [imgOk, setImgOk] = useState(false)
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.9, ease: [0.16,1,0.3,1] }}
      style={{
        width: '100%',
        aspectRatio: '16/10',
        borderRadius: 16,
        overflow: 'hidden',
        marginBottom: 48,
        border: '1px solid var(--glass-border)',
        position: 'relative',
      }}
    >
      <img
        src="/images/studio.jpeg"
        alt="FORMA studio"
        onLoad={() => setImgOk(true)}
        style={{
          width: '100%', height: '100%', objectFit: 'cover',
          opacity: imgOk ? 1 : 0, transition: 'opacity 0.8s',
        }}
      />
      {!imgOk && (
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(135deg, #0f0e0c 0%, #1a1810 40%, #141210 100%)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <svg viewBox="0 0 620 388" style={{ width: '100%', height: '100%' }}>
            <defs>
              <radialGradient id="sg1" cx="60%" cy="35%" r="50%">
                <stop offset="0%" stopColor="#c9a96e" stopOpacity="0.16"/>
                <stop offset="100%" stopColor="#c9a96e" stopOpacity="0"/>
              </radialGradient>
            </defs>
            <rect width="620" height="388" fill="url(#sg1)"/>
            {[80,130,180,230].map(r => (
              <circle key={r} cx="310" cy="194" r={r}
                fill="none" stroke="rgba(201,169,110,0.06)" strokeWidth="1"/>
            ))}
            <line x1="0" y1="194" x2="620" y2="194" stroke="rgba(255,255,255,0.04)" strokeWidth="1"/>
            <line x1="310" y1="0" x2="310" y2="388" stroke="rgba(255,255,255,0.04)" strokeWidth="1"/>
            <circle cx="310" cy="194" r="5" fill="rgba(201,169,110,0.5)"/>
            <text x="310" y="280" textAnchor="middle" fontFamily="'Syne', sans-serif" fontSize="11"
              fill="rgba(255,255,255,0.18)" letterSpacing="0.3em">FORMA STUDIO</text>
          </svg>
        </div>
      )}
    </motion.div>
  )
}

const STATS = [
  { target: 48,  suffix: '+', label: 'Projects shipped' },
  { target: 3,   suffix: '×', label: 'Awwwards wins' },
  { target: 12,  suffix: '',  label: 'Countries served' },
  { target: 6,   suffix: 'yr',label: 'In the craft' },
]

function CountUp({ target, suffix, duration = 1800 }) {
  const [val, setVal] = useState(0)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  useEffect(() => {
    if (!inView) return
    let start = 0
    const step = Math.ceil(target / (duration / 16))
    const timer = setInterval(() => {
      start += step
      if (start >= target) { setVal(target); clearInterval(timer) }
      else setVal(start)
    }, 16)
    return () => clearInterval(timer)
  }, [inView, target, duration])

  return (
    <span ref={ref}>
      {val}{suffix}
    </span>
  )
}

const SERVICES = [
  'Web Design & Development',
  'Brand Identity & Strategy',
  'Motion & Interaction Design',
  '3D & Spatial Interfaces',
  'UX Research & Audits',
]

export default function About() {
  return (
    <section
      id="about"
      className="about-section"
      style={{
        padding: '160px 5vw',
        maxWidth: 'none',
        borderTop: '1px solid var(--glass-border)',
      }}
    >
      {/* label */}
      <FadeUp delay={0}>
        <span className="label about-label" style={{ display: 'block', marginBottom: 72 }}>
          About the studio
        </span>
      </FadeUp>

      {/* two-col layout */}
      <div className="about-grid" style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '7vw',
        alignItems: 'start',
      }}>
        {/* LEFT — sticky statement */}
        <div className="about-sticky" style={{ position: 'sticky', top: 100 }}>
          <LineReveal delay={0.05} duration={1}>
            <h2 style={{
              fontFamily: "'Syne', sans-serif",
              fontSize: 'clamp(34px, 4.2vw, 68px)',
              fontWeight: 700, lineHeight: 1.08,
              letterSpacing: '-0.035em',
              color: 'var(--ink)',
              marginBottom: 32,
            }}>
              Design is<br />thinking made
            </h2>
          </LineReveal>
          <LineReveal delay={0.22} duration={1}>
            <h2 style={{
              fontFamily: "'Syne', sans-serif",
              fontSize: 'clamp(34px, 4.2vw, 68px)',
              fontWeight: 700, lineHeight: 1.08,
              letterSpacing: '-0.035em',
              color: 'var(--gold)',
            }}>
              visible.
            </h2>
          </LineReveal>

          {/* services list */}
          <div className="about-services" style={{ marginTop: 52 }}>
            {SERVICES.map((s, i) => (
              <motion.div
                key={s}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.7, delay: 0.1 + i * 0.08, ease: [0.16,1,0.3,1] }}
                style={{
                  display: 'flex', alignItems: 'center', gap: 14,
                  padding: '14px 0',
                  borderBottom: '1px solid var(--glass-border)',
                  fontSize: 14, fontWeight: 400, color: 'var(--ink-mid)',
                  cursor: 'default',
                  transition: 'color 0.2s',
                }}
                whileHover={{ color: 'var(--ink)' }}
              >
                <span style={{
                  width: 5, height: 5, borderRadius: '50%',
                  background: 'var(--gold)', flexShrink: 0,
                }} />
                {s}
              </motion.div>
            ))}
          </div>
        </div>

        {/* RIGHT — studio image + story + stats */}
        <div className="about-content">
          {/* studio photo */}
          <StudioPhoto />

          <FadeUp delay={0.1}>
            <p style={{
              fontSize: 16, fontWeight: 300, lineHeight: 1.85,
              color: 'var(--ink-mid)', marginBottom: 28,
            }}>
              FORMA was born from the belief that digital products deserve the same
              care and intention as physical objects. We're a small, focused studio —
              obsessing over details that others skip.
            </p>
          </FadeUp>
          <FadeUp delay={0.22}>
            <p style={{
              fontSize: 16, fontWeight: 300, lineHeight: 1.85,
              color: 'var(--ink-mid)', marginBottom: 72,
            }}>
              Designers and engineers work as one unit — no handoff lag, no vision
              lost in translation. We move fast without losing the soul.
            </p>
          </FadeUp>

          {/* stats grid */}
          <div className="about-stats" style={{
            display: 'grid', gridTemplateColumns: '1fr 1fr',
            gap: '28px 48px',
          }}>
            {STATS.map(({ target, suffix, label }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16,1,0.3,1] }}
                style={{ borderTop: '1px solid var(--glass-border)', paddingTop: 22 }}
              >
                <div style={{
                  fontFamily: "'Syne', sans-serif",
                  fontSize: 'clamp(36px, 4vw, 56px)',
                  fontWeight: 800, letterSpacing: '-0.04em',
                  color: 'var(--ink)', lineHeight: 1,
                  marginBottom: 10,
                }}>
                  <CountUp target={target} suffix={suffix} />
                </div>
                <div style={{
                  fontSize: 12, color: 'var(--ink-dim)',
                  letterSpacing: '0.08em', textTransform: 'uppercase',
                  fontWeight: 500,
                }}>
                  {label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
