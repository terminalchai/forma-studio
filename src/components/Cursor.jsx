import { useEffect, useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function Cursor() {
  const mx = useMotionValue(-100)
  const my = useMotionValue(-100)
  const ringRef = useRef(null)

  const sx = useSpring(mx, { stiffness: 600, damping: 45 })
  const sy = useSpring(my, { stiffness: 600, damping: 45 })
  const rx = useSpring(mx, { stiffness: 100, damping: 20 })
  const ry = useSpring(my, { stiffness: 100, damping: 20 })

  useEffect(() => {
    const move = (e) => { mx.set(e.clientX); my.set(e.clientY) }
    const over = (e) => {
      if (e.target.closest('a, button, [data-hover]')) ringRef.current?.classList.add('hovering')
    }
    const out = (e) => {
      if (e.target.closest('a, button, [data-hover]')) ringRef.current?.classList.remove('hovering')
    }
    window.addEventListener('mousemove', move)
    document.addEventListener('mouseover', over)
    document.addEventListener('mouseout', out)
    return () => {
      window.removeEventListener('mousemove', move)
      document.removeEventListener('mouseover', over)
      document.removeEventListener('mouseout', out)
    }
  }, [mx, my])

  return (
    <>
      <motion.div className="cursor-dot" style={{ x: sx, y: sy }} />
      <motion.div ref={ringRef} className="cursor-ring" style={{ x: rx, y: ry }} />
    </>
  )
}

