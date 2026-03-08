import { useEffect } from 'react'
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'

export default function AmbientFX() {
  const reduceMotion = useReducedMotion()
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const smoothX = useSpring(pointerX, { stiffness: 90, damping: 24, mass: 0.45 })
  const smoothY = useSpring(pointerY, { stiffness: 90, damping: 24, mass: 0.45 })
  const { scrollYProgress } = useScroll()

  const orbAY = useTransform(scrollYProgress, [0, 1], ['-6%', '10%'])
  const orbBY = useTransform(scrollYProgress, [0, 1], ['10%', '-10%'])
  const glowOpacity = useTransform(scrollYProgress, [0, 0.45, 1], [0.45, 0.75, 0.5])

  const pointerGlow = useMotionTemplate`
    radial-gradient(
      520px circle at ${smoothX}px ${smoothY}px,
      rgba(201,169,110,0.18) 0%,
      rgba(201,169,110,0.08) 18%,
      rgba(201,169,110,0.02) 32%,
      transparent 68%
    )
  `

  useEffect(() => {
    const setCenter = () => {
      pointerX.set(window.innerWidth * 0.5)
      pointerY.set(window.innerHeight * 0.32)
    }

    setCenter()

    if (reduceMotion) {
      window.addEventListener('resize', setCenter)
      return () => window.removeEventListener('resize', setCenter)
    }

    const handleMove = (e) => {
      pointerX.set(e.clientX)
      pointerY.set(e.clientY)
    }

    window.addEventListener('resize', setCenter)
    window.addEventListener('mousemove', handleMove, { passive: true })

    return () => {
      window.removeEventListener('resize', setCenter)
      window.removeEventListener('mousemove', handleMove)
    }
  }, [pointerX, pointerY, reduceMotion])

  return (
    <div aria-hidden="true" className="ambient-fx">
      <motion.div className="ambient-progress" style={{ scaleX: scrollYProgress }} />

      <motion.div
        className="ambient-pointer"
        style={{
          opacity: glowOpacity,
          background: reduceMotion
            ? 'radial-gradient(circle at 50% 24%, rgba(201,169,110,0.12) 0%, transparent 55%)'
            : pointerGlow,
        }}
      />

      <motion.div className="ambient-orb ambient-orb-a" style={{ y: reduceMotion ? 0 : orbAY }} />
      <motion.div className="ambient-orb ambient-orb-b" style={{ y: reduceMotion ? 0 : orbBY }} />
      <div className="ambient-mesh" />
      <div className="ambient-vignette" />
    </div>
  )
}