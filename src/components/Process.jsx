import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { LineReveal, FadeUp } from './ui/LineReveal'

const STEPS = [
  {
    num: '01',
    title: 'Discover',
    sub: '1–2 weeks',
    body: 'Deep-dive research into your users, competition, and brand DNA. Stakeholder interviews, competitive audits, user flow mapping. We listen first — no assumptions, only clarity.',
    tags: ['Research', 'Interviews', 'Audit'],
  },
  {
    num: '02',
    title: 'Concept',
    sub: '2–3 weeks',
    body: 'From insights to direction. We explore multiple creative routes before converging on the one that fits perfectly. Moodboards, wireframes, motion principles.',
    tags: ['Strategy', 'Wireframes', 'Motion'],
  },
  {
    num: '03',
    title: 'Build',
    sub: '4–8 weeks',
    body: 'Design and engineering work in total lockstep. Pixel-perfect UI, production-quality code, motion that has purpose and restraint. Daily transparency, no surprises.',
    tags: ['UI Design', 'Dev', 'QA'],
  },
  {
    num: '04',
    title: 'Launch',
    sub: '1–2 weeks',
    body: "We don't throw files over the fence. We ship together, measure together, and iterate together until it truly sings. Then we stay on call.",
    tags: ['Deploy', 'Analytics', 'Iterate'],
  },
]

export default function Process() {
  const [active, setActive] = useState(null)

  return (
    <section
      id="process"
      className="process-section"
      style={{
        padding: '160px 5vw',
        maxWidth: 'none',
        borderTop: '1px solid var(--glass-border)',
      }}
    >
      {/* header */}
      <div className="process-header" style={{
        display: 'flex', alignItems: 'flex-end',
        justifyContent: 'space-between', marginBottom: 72,
        flexWrap: 'wrap', gap: 24,
      }}>
        <div>
          <FadeUp delay={0}>
            <span className="label" style={{ display: 'block', marginBottom: 16 }}>How we work</span>
          </FadeUp>
          <LineReveal delay={0.1} duration={1}>
            <h2 style={{
              fontFamily: "'Syne', sans-serif",
              fontSize: 'clamp(40px, 5vw, 72px)',
              fontWeight: 800, letterSpacing: '-0.04em',
              color: 'var(--ink)', lineHeight: 0.95,
            }}>Our process.</h2>
          </LineReveal>
        </div>

        <FadeUp delay={0.3}>
          <p style={{
            maxWidth: 300, fontSize: 14, fontWeight: 300,
            color: 'var(--ink-mid)', lineHeight: 1.8,
          }}>
            Four stages, zero guesswork. A framework that keeps projects on track
            without killing the creative spark.
          </p>
        </FadeUp>
      </div>

      {/* accordion rows */}
      <div>
        {STEPS.map((step, i) => {
          const isOpen = active === i
          return (
            <motion.div
              className="process-row"
              key={step.num}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.8, delay: i * 0.08, ease: [0.16,1,0.3,1] }}
              onClick={() => setActive(isOpen ? null : i)}
              style={{
                borderBottom: '1px solid var(--glass-border)',
                cursor: 'none',
                transition: 'background 0.25s',
                background: isOpen ? 'rgba(255,255,255,0.02)' : 'transparent',
                borderRadius: isOpen ? 12 : 0,
                overflow: 'hidden',
              }}
            >
              {/* row header */}
              <div className="process-row-head" style={{
                display: 'grid',
                gridTemplateColumns: '80px 1fr auto auto',
                alignItems: 'center',
                gap: '3vw',
                padding: '32px 20px',
              }}>
                {/* number */}
                <span className="process-num" style={{
                  fontFamily: "'Syne', sans-serif", fontSize: 12,
                  fontWeight: 700, letterSpacing: '0.2em',
                  color: isOpen ? 'var(--gold)' : 'var(--ink-dim)',
                  transition: 'color 0.25s',
                }}>
                  {step.num}
                </span>

                {/* title */}
                <span className="process-title" style={{
                  fontFamily: "'Syne', sans-serif",
                  fontSize: 'clamp(26px, 3vw, 44px)',
                  fontWeight: 700, letterSpacing: '-0.03em',
                  color: isOpen ? 'var(--ink)' : 'var(--ink-mid)',
                  lineHeight: 1, transition: 'color 0.25s',
                }}>
                  {step.title}
                </span>

                {/* tags — hidden when closed */}
                <div className="process-tags" style={{
                  display: 'flex', gap: 8,
                  opacity: isOpen ? 0 : 1, transition: 'opacity 0.2s',
                }}>
                  {step.tags.map(t => (
                    <span key={t} style={{
                      padding: '4px 12px', borderRadius: 999,
                      border: '1px solid var(--glass-border)',
                      fontSize: 11, color: 'var(--ink-dim)',
                      letterSpacing: '0.06em', whiteSpace: 'nowrap',
                    }}>{t}</span>
                  ))}
                </div>

                {/* timeline + plus */}
                <div className="process-meta" style={{ display: 'flex', alignItems: 'center', gap: 16, justifyContent: 'flex-end' }}>
                  <span style={{ fontSize: 11, color: 'var(--ink-dim)', letterSpacing: '0.08em', whiteSpace: 'nowrap' }}>
                    {step.sub}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.3 }}
                    style={{
                      display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                      width: 28, height: 28, borderRadius: '50%',
                      border: '1px solid var(--glass-border)',
                      fontSize: 16, color: 'var(--ink-dim)',
                      fontWeight: 300,
                    }}
                  >+</motion.span>
                </div>
              </div>

              {/* expanded body */}
              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.45, ease: [0.16,1,0.3,1] }}
                    style={{ overflow: 'hidden' }}
                  >
                    <div className="process-body" style={{
                      padding: '0 20px 32px',
                      paddingLeft: 'calc(80px + 3vw)',
                      display: 'flex', alignItems: 'flex-start',
                      gap: '5vw',
                    }}>
                      <p style={{
                        fontSize: 14, fontWeight: 300, lineHeight: 1.85,
                        color: 'var(--ink-mid)', maxWidth: 480,
                      }}>{step.body}</p>
                      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', flexShrink: 0 }}>
                        {step.tags.map(t => (
                          <span key={t} style={{
                            padding: '6px 16px', borderRadius: 999,
                            border: '1px solid rgba(201,169,110,0.25)',
                            background: 'rgba(201,169,110,0.06)',
                            fontSize: 11, color: 'var(--gold)',
                            letterSpacing: '0.1em', textTransform: 'uppercase', fontWeight: 500,
                          }}>{t}</span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
