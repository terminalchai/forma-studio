import { useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { LineReveal, FadeUp } from './ui/LineReveal'

const PROJECTS = [
  {
    index: '01',
    name: 'Ocamba',
    full: 'Ocamba — Landing Page',
    tags: ['Web Design', 'Branding'],
    year: '2025',
    accent: '#a78bfa',
    image: '/images/ocamba.jpeg',
    bg: 'linear-gradient(135deg, #100c1e 0%, #1e1240 50%, #2e1868 100%)',
  },
  {
    index: '02',
    name: 'NiftyNafty',
    full: 'NiftyNafty — DeFi Platform',
    tags: ['UI/UX', 'Motion'],
    year: '2025',
    accent: '#4ade80',
    image: '/images/niftynafty.jpeg',
    bg: 'linear-gradient(135deg, #081210 0%, #102318 50%, #183828 100%)',
  },
  {
    index: '03',
    name: 'Polars',
    full: 'Polars — Web3 Identity',
    tags: ['Branding', '3D Design'],
    year: '2024',
    accent: '#60a5fa',
    image: '/images/polars.jpeg',
    bg: 'linear-gradient(135deg, #090d18 0%, #121a30 50%, #1c2848 100%)',
  },
  {
    index: '04',
    name: 'Mindnest',
    full: 'Mindnest — App Platform',
    tags: ['Product Design', 'Dev'],
    year: '2024',
    accent: '#fb923c',
    image: '/images/mindnest.jpeg',
    bg: 'linear-gradient(135deg, #140e06 0%, #201408 50%, #3c1e08 100%)',
  },
  {
    index: '05',
    name: 'Bottlehaus',
    full: 'Bottlehaus — E-Commerce',
    tags: ['Shopify', 'Identity'],
    year: '2023',
    accent: '#22d3ee',
    image: '/images/bottlehaus.jpeg',
    bg: 'linear-gradient(135deg, #080e12 0%, #0e1820 50%, #102030 100%)',
  },
]

function FloatingPreview({ project, visible, x, y }) {
  const [imgOk, setImgOk] = useState(false)
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key={project.index}
          initial={{ opacity: 0, scale: 0.88, rotate: -2 }}
          animate={{ opacity: 1, scale: 1, rotate: -1 }}
          exit={{ opacity: 0, scale: 0.88, rotate: 2 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          style={{
            position: 'fixed',
            left: x + 24, top: y - 80,
            width: 360, height: 240,
            borderRadius: 16,
            overflow: 'hidden',
            pointerEvents: 'none',
            zIndex: 9999,
            border: '1px solid rgba(255,255,255,0.08)',
            boxShadow: '0 32px 64px rgba(0,0,0,0.6)',
          }}
        >
          <img
            src={project.image}
            alt={project.name}
            onLoad={() => setImgOk(true)}
            style={{
              width: '100%', height: '100%', objectFit: 'cover',
              opacity: imgOk ? 1 : 0, transition: 'opacity 0.3s',
            }}
          />
          <div style={{
            position: 'absolute', inset: 0,
            background: project.bg,
            opacity: imgOk ? 0 : 1,
            transition: 'opacity 0.3s',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <svg viewBox="0 0 360 240" style={{ width: '100%', height: '100%' }}>
              <defs>
                <radialGradient id={'g' + project.index} cx="55%" cy="40%" r="55%">
                  <stop offset="0%" stopColor={project.accent} stopOpacity="0.28"/>
                  <stop offset="100%" stopColor={project.accent} stopOpacity="0"/>
                </radialGradient>
              </defs>
              <rect width="360" height="240" fill={'url(#g' + project.index + ')'}/>
              {[60,100,140].map(r => (
                <circle key={r} cx="180" cy="120" r={r}
                  fill="none" stroke={project.accent} strokeOpacity="0.1" strokeWidth="1"/>
              ))}
              <circle cx="180" cy="120" r="7" fill={project.accent} opacity="0.5"/>
            </svg>
          </div>
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, transparent 40%, rgba(0,0,0,0.55) 100%)' }}/>
          <div style={{
            position: 'absolute', bottom: 16, left: 18,
            fontFamily: "'Syne', sans-serif",
            fontSize: 13, fontWeight: 700, color: 'rgba(255,255,255,0.9)',
          }}>{project.full}</div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function ProjectRow({ project, index }) {
  const [hovered, setHovered] = useState(false)
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 })

  return (
    <>
      <motion.div
        className="work-row"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onMouseMove={e => setCursorPos({ x: e.clientX, y: e.clientY })}
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.7, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
        style={{
          display: 'grid',
          gridTemplateColumns: '3.5rem 1fr auto auto',
          alignItems: 'center',
          gap: '3vw',
          padding: '28px 0',
          borderBottom: '1px solid var(--glass-border)',
          cursor: 'none',
          position: 'relative',
        }}
      >
        <motion.div
          animate={{ scaleX: hovered ? 1 : 0, opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.4, ease: [0.16,1,0.3,1] }}
          style={{
            position: 'absolute', inset: '0 -2px',
            background: 'rgba(255,255,255,0.022)',
            transformOrigin: 'left', pointerEvents: 'none', borderRadius: 4,
          }}
        />
        <span className="work-index" style={{
          fontFamily: "'Syne', sans-serif", fontSize: 11, fontWeight: 700,
          letterSpacing: '0.2em',
          color: hovered ? 'var(--gold)' : 'var(--ink-dim)',
          transition: 'color 0.25s',
        }}>{project.index}</span>
        <div className="work-main">
          <motion.div
            animate={{ x: hovered ? 8 : 0 }}
            transition={{ duration: 0.4, ease: [0.16,1,0.3,1] }}
            style={{
              fontFamily: "'Syne', sans-serif",
              fontSize: 'clamp(22px, 2.6vw, 42px)',
              fontWeight: 700, letterSpacing: '-0.03em',
              color: hovered ? 'var(--ink)' : 'rgba(240,235,225,0.55)',
              transition: 'color 0.25s', lineHeight: 1,
            }}
          >{project.name}</motion.div>
          <div className="work-tags" style={{ display: 'flex', gap: 10, marginTop: 7, opacity: hovered ? 1 : 0.45, transition: 'opacity 0.25s' }}>
            {project.tags.map(t => (
              <span key={t} style={{
                fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase',
                color: hovered ? project.accent : 'var(--ink-dim)', transition: 'color 0.25s',
              }}>{t}</span>
            ))}
          </div>
        </div>
        <span className="work-year" style={{
          fontSize: 13, color: hovered ? 'var(--ink-mid)' : 'var(--ink-dim)',
          fontWeight: 300, transition: 'color 0.25s', letterSpacing: '0.06em',
        }}>{project.year}</span>
        <motion.div
          className="work-arrow"
          animate={{ x: hovered ? 0 : -10, opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.35, ease: [0.16,1,0.3,1] }}
          style={{
            width: 40, height: 40, borderRadius: '50%',
            border: '1px solid rgba(255,255,255,0.14)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: 'var(--ink)', flexShrink: 0,
          }}
        >
          <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
            <path d="M1 7h12M8 3l5 4-5 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </motion.div>
      </motion.div>
      <FloatingPreview project={project} visible={hovered} x={cursorPos.x} y={cursorPos.y} />
    </>
  )
}

export default function Work() {
  return (
    <section
      id="work"
      className="work-section"
      style={{
        padding: '140px 5vw',
        maxWidth: 'none',
        borderTop: '1px solid var(--glass-border)',
      }}
    >
      <div className="work-header" style={{
        display: 'flex', alignItems: 'flex-end',
        justifyContent: 'space-between',
        marginBottom: 72,
      }}>
        <div>
          <FadeUp delay={0}>
            <span className="label" style={{ display: 'block', marginBottom: 16 }}>Selected work</span>
          </FadeUp>
          <LineReveal delay={0.1} duration={1}>
            <h2 style={{
              fontFamily: "'Syne', sans-serif",
              fontSize: 'clamp(38px, 5vw, 72px)',
              fontWeight: 800, letterSpacing: '-0.04em',
              color: 'var(--ink)', lineHeight: 0.95,
            }}>Our latest<br />projects.</h2>
          </LineReveal>
        </div>
        <FadeUp delay={0.3}>
          <a href="#contact" style={{
            fontSize: 13, color: 'var(--ink-dim)',
            borderBottom: '1px solid rgba(255,255,255,0.12)',
            paddingBottom: 3, letterSpacing: '0.04em', transition: 'color 0.2s',
          }}
            onMouseEnter={e => e.currentTarget.style.color = 'var(--ink)'}
            onMouseLeave={e => e.currentTarget.style.color = 'var(--ink-dim)'}
          >View all work </a>
        </FadeUp>
      </div>
      <div style={{ borderTop: '1px solid var(--glass-border)' }}>
        {PROJECTS.map((p, i) => (
          <ProjectRow key={p.index} project={p} index={i} />
        ))}
      </div>
    </section>
  )
}
