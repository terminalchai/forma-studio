import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'

/**
 * Wraps any children in a magnetic hover effect.
 * strength: how many px it pulls (default 0.35 of offset)
 */
export default function MagneticButton({ children, strength = 0.38, style = {}, className = '', ...rest }) {
  const ref = useRef(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 200, damping: 22 })
  const sy = useSpring(my, { stiffness: 200, damping: 22 })

  const onMove = (e) => {
    const rect = ref.current.getBoundingClientRect()
    const cx = (e.clientX - rect.left - rect.width / 2) * strength
    const cy = (e.clientY - rect.top - rect.height / 2) * strength
    mx.set(cx)
    my.set(cy)
  }
  const onLeave = () => { mx.set(0); my.set(0) }

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ display: 'inline-block', x: sx, y: sy, ...style }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  )
}
