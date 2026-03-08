import { useEffect, useRef } from 'react'

export function useReveal(threshold = 0.15) {
  const ref = useRef(null)
  useEffect(() => {
    if (!ref.current) return
    const els = ref.current.querySelectorAll ? 
      [ref.current, ...ref.current.querySelectorAll('.reveal, .reveal-up')] 
      : [ref.current]
    const io = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('in') }),
      { threshold }
    )
    els.forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [threshold])
  return ref
}
