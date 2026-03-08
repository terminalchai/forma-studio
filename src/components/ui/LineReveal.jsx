import { motion } from 'framer-motion'

/**
 * Cinematic line wipe: children slide up from overflow-hidden container.
 * Use for headlines — wrap each line separately.
 */
export function LineReveal({ children, delay = 0, duration = 0.9, once = true, style = {} }) {
  return (
    <div style={{ overflow: 'hidden', ...style }}>
      <motion.div
        initial={{ y: '108%', rotate: 1.5 }}
        whileInView={{ y: '0%', rotate: 0 }}
        viewport={{ once, margin: '-60px' }}
        transition={{ duration, delay, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.div>
    </div>
  )
}

/**
 * Fade up reveal with configurable delay — for body text, labels etc.
 */
export function FadeUp({ children, delay = 0, duration = 0.8, style = {} }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration, delay, ease: [0.16, 1, 0.3, 1] }}
      style={style}
    >
      {children}
    </motion.div>
  )
}

/**
 * Individual word reveal — splits a string into words, each wiped individually.
 */
export function WordReveal({ text, delay = 0, gap = '0.28em', className = '', style = {} }) {
  const words = text.split(' ')
  return (
    <span style={{ display: 'inline-flex', flexWrap: 'wrap', gap, ...style }} className={className}>
      {words.map((word, i) => (
        <span key={i} style={{ overflow: 'hidden', display: 'inline-block' }}>
          <motion.span
            display="inline-block"
            initial={{ y: '110%' }}
            whileInView={{ y: '0%' }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.85, delay: delay + i * 0.065, ease: [0.16, 1, 0.3, 1] }}
            style={{ display: 'inline-block' }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  )
}
