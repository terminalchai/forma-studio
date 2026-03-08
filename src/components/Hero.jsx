import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'
import { LineReveal, FadeUp } from './ui/LineReveal'
import { DotGrid } from './ui/Texture'
import MagneticButton from './ui/MagneticButton'

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const textY     = useTransform(scrollYProgress, [0, 1], ['0%', '-18%'])
  const imgY      = useTransform(scrollYProgress, [0, 1], ['0%', '-10%'])
  const bgOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])
  const imgScale  = useTransform(scrollYProgress, [0, 1], [1, 1.08])

  const [imgLoaded, setImgLoaded] = useState(false)

  return (
    <section
      ref={ref}
      id="hero"
      style={{
        minHeight: '100vh',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        position: 'relative', overflow: 'hidden',
        maxWidth: 'none',
      }}
    >
      {/* dot grid */}
      <motion.div style={{ opacity: bgOpacity, position: 'absolute', inset: 0, zIndex: 0 }}>
        <DotGrid size={32} dotSize={1} color="rgba(255,255,255,0.04)" />
      </motion.div>

      {/* ── LEFT PANEL ── */}
      <motion.div
        className="hero-copy"
        style={{
          display: 'flex', flexDirection: 'column', justifyContent: 'flex-end',
          padding: '0 4vw 7vh 5vw',
          position: 'relative', zIndex: 2,
          y: textY,
        }}
      >
        {/* top meta */}
        <motion.div
          className="hero-meta"
          initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.45, duration: 1, ease: [0.16,1,0.3,1] }}
          style={{
            position: 'absolute', top: 108,
            display: 'flex', alignItems: 'center', gap: 16,
          }}
        >
          <span className="label">Creative Digital Studio</span>
          <span style={{ width: 32, height: 1, background: 'var(--ink-dim)', display: 'block' }} />
          <span className="label">Est. 2020</span>
        </motion.div>

        {/* availability */}
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
          style={{ marginBottom: 32 }}
        >
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            <span style={{
              width: 6, height: 6, borderRadius: '50%',
              background: '#4ade80', boxShadow: '0 0 8px #4ade80',
            }} />
            <span className="label">Available for projects — 2026</span>
          </div>
        </motion.div>

        {/* HERO HEADLINE */}
        <div style={{ marginBottom: '5vh' }}>
          {[
            { text: 'WE CRAFT', outline: false },
            { text: 'DIGITAL',  outline: false },
            { text: 'WORLDS.',  outline: true  },
          ].map(({ text, outline }, i) => (
            <LineReveal key={text} delay={0.06 + i * 0.18} duration={1.1}>
              <h1
                className="display"
                style={{
                  fontFamily: "'Syne', sans-serif",
                  fontSize: 'clamp(52px, 7.5vw, 124px)',
                  fontWeight: 800, lineHeight: 0.88,
                  letterSpacing: '-0.045em',
                  color: outline ? 'transparent' : 'var(--ink)',
                  WebkitTextStroke: outline ? '1px rgba(240,235,225,0.3)' : '0',
                  display: 'block', userSelect: 'none',
                }}
              >
                {text}
              </h1>
            </LineReveal>
          ))}
        </div>

        {/* description + CTAs */}
        <FadeUp delay={0.82}>
          <div className="hero-bottom" style={{
            borderTop: '1px solid var(--glass-border)', paddingTop: 28,
            display: 'flex', flexDirection: 'column', gap: 28,
          }}>
            <p style={{
              fontSize: 15, fontWeight: 300, lineHeight: 1.9,
              color: 'var(--ink-mid)', maxWidth: 360,
            }}>
              A focused studio of designers, engineers<br />
              and storytellers — crafting digital products<br />
              that move, breathe and last.
            </p>

            <div className="hero-actions" style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
              <MagneticButton>
                <a href="#work" style={{
                  display: 'inline-flex', alignItems: 'center', gap: 12,
                  padding: '14px 34px', borderRadius: 999,
                  background: 'var(--ink)', color: 'var(--bg)',
                  fontFamily: "'Syne', sans-serif",
                  fontWeight: 700, fontSize: 14, letterSpacing: '0.01em',
                  whiteSpace: 'nowrap',
                }}>
                  See our work
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M1 7h12M8 3l5 4-5 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </a>
              </MagneticButton>

              <a href="#contact" style={{
                fontSize: 14, color: 'var(--ink-mid)',
                borderBottom: '1px solid rgba(255,255,255,0.14)', paddingBottom: 2,
                whiteSpace: 'nowrap', transition: 'color 0.22s',
              }}
                onMouseEnter={e => e.currentTarget.style.color = 'var(--ink)'}
                onMouseLeave={e => e.currentTarget.style.color = 'var(--ink-mid)'}
              >
                Start a project ↗
              </a>
            </div>
          </div>
        </FadeUp>
      </motion.div>

      {/* ── RIGHT PANEL — hero visual ── */}
      <motion.div
        className="hero-visual-panel"
        style={{
          position: 'relative', overflow: 'hidden',
          borderLeft: '1px solid var(--glass-border)',
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 1.4, ease: [0.16,1,0.3,1] }}
      >
        {/* parallax image or CSS fallback */}
        <motion.div
          style={{
            position: 'absolute', inset: '-8%',
            y: imgY, scale: imgScale,
          }}
        >
          <img
            src="/images/hero-visual.jpeg"
            alt="FORMA studio visual"
            onLoad={() => setImgLoaded(true)}
            style={{
              width: '100%', height: '100%',
              objectFit: 'cover',
              opacity: imgLoaded ? 1 : 0,
              transition: 'opacity 0.8s ease',
            }}
          />
          {/* CSS fallback — shows when no image */}
          {!imgLoaded && (
            <div style={{
              position: 'absolute', inset: 0,
              background: `
                radial-gradient(ellipse 80% 60% at 60% 40%, rgba(201,169,110,0.18) 0%, transparent 55%),
                radial-gradient(ellipse 50% 70% at 30% 80%, rgba(140,100,255,0.1) 0%, transparent 55%),
                radial-gradient(ellipse 100% 100% at 50% 50%, #0f0e0c 40%, #080808 100%)
              `,
            }}>
              {/* elegant geometric art fallback */}
              <svg viewBox="0 0 600 900" style={{ width: '100%', height: '100%', opacity: 0.6 }}>
                <defs>
                  <radialGradient id="gld" cx="55%" cy="38%" r="45%">
                    <stop offset="0%" stopColor="#c9a96e" stopOpacity="0.22"/>
                    <stop offset="100%" stopColor="#c9a96e" stopOpacity="0"/>
                  </radialGradient>
                  <radialGradient id="pur" cx="35%" cy="75%" r="40%">
                    <stop offset="0%" stopColor="#a78bfa" stopOpacity="0.12"/>
                    <stop offset="100%" stopColor="#a78bfa" stopOpacity="0"/>
                  </radialGradient>
                </defs>
                <rect width="600" height="900" fill="url(#gld)"/>
                <rect width="600" height="900" fill="url(#pur)"/>
                {/* concentric arcs */}
                {[180,240,300,360,420].map((r,i) => (
                  <circle key={r} cx="320" cy="320" r={r}
                    fill="none" stroke="rgba(201,169,110,0.06)" strokeWidth="1"
                    strokeDasharray={i % 2 === 0 ? '4 12' : '1 8'}
                  />
                ))}
                {/* fine horizontal scan-lines */}
                {Array.from({length: 30}, (_,i) => (
                  <line key={i}
                    x1="0" y1={100 + i * 24} x2="600" y2={100 + i * 24}
                    stroke="rgba(255,255,255,0.025)" strokeWidth="1"
                  />
                ))}
                {/* golden cross-hair accent */}
                <line x1="320" y1="200" x2="320" y2="440" stroke="rgba(201,169,110,0.25)" strokeWidth="1"/>
                <line x1="200" y1="320" x2="440" y2="320" stroke="rgba(201,169,110,0.25)" strokeWidth="1"/>
                <circle cx="320" cy="320" r="6" fill="rgba(201,169,110,0.55)"/>
                <circle cx="320" cy="320" r="40" fill="none" stroke="rgba(201,169,110,0.2)" strokeWidth="1"/>
                {/* floating small squares */}
                {[[120,480,40],[460,600,28],[80,200,18],[500,220,12]].map(([x,y,s],i)=>(
                  <rect key={i} x={x-s/2} y={y-s/2} width={s} height={s}
                    fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1"
                    transform={`rotate(${i*15+8} ${x} ${y})`}
                  />
                ))}
              </svg>
            </div>
          )}
        </motion.div>

        {/* dark gradient overlay at bottom */}
        <div style={{
          position: 'absolute', inset: 0, zIndex: 3,
          background: 'linear-gradient(to bottom, rgba(8,8,8,0.2) 0%, transparent 30%, transparent 60%, rgba(8,8,8,0.7) 100%)',
          pointerEvents: 'none',
        }} />

        {/* bottom right counter */}
        <FadeUp delay={1.1}>
          <div className="hero-counter" style={{
            position: 'absolute', bottom: '7vh', right: '4vw',
            zIndex: 4,
            textAlign: 'right',
          }}>
            <div style={{
              fontFamily: "'Syne', sans-serif",
              fontSize: 'clamp(48px, 5vw, 80px)',
              fontWeight: 800, lineHeight: 1,
              letterSpacing: '-0.04em',
              color: 'var(--gold)',
            }}>48+</div>
            <div style={{ fontSize: 11, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--ink-mid)', marginTop: 6 }}>
              Projects<br />Delivered
            </div>
          </div>
        </FadeUp>

        {/* top right label */}
        <motion.div
          className="hero-location"
          initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0, duration: 0.8 }}
          style={{
            position: 'absolute', top: 108, right: '4vw',
            zIndex: 4,
            display: 'flex', alignItems: 'center', gap: 8,
          }}
        >
          <span className="label">Est. 2020 · Berlin</span>
        </motion.div>
      </motion.div>

      {/* scroll cue */}
      <motion.div
        className="hero-scroll"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        transition={{ delay: 2.0, duration: 1 }}
        style={{
          position: 'absolute', bottom: 28, left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
          zIndex: 10,
        }}
      >
        <span className="label" style={{ fontSize: 9 }}>scroll</span>
        <motion.div
          animate={{ scaleY: [1, 0.3, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          style={{
            width: 1, height: 44, transformOrigin: 'top',
            background: 'linear-gradient(to bottom, var(--ink-dim), transparent)',
          }}
        />
      </motion.div>
    </section>
  )
}
