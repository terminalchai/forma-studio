/**
 * Grain noise overlay — renders an SVG noise texture blended over its parent.
 * Parent must have position: relative; overflow: hidden.
 */
export function GrainOverlay({ opacity = 0.055, blend = 'overlay' }) {
  return (
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        borderRadius: 'inherit',
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        backgroundRepeat: 'repeat',
        backgroundSize: '180px 180px',
        opacity,
        pointerEvents: 'none',
        mixBlendMode: blend,
        zIndex: 10,
      }}
    />
  )
}

/**
 * Dot grid background — CSS radial-gradient dots.
 */
export function DotGrid({ size = 28, dotSize = 1, color = 'rgba(255,255,255,0.07)', style = {} }) {
  return (
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: `radial-gradient(${color} ${dotSize}px, transparent 0)`,
        backgroundSize: `${size}px ${size}px`,
        pointerEvents: 'none',
        zIndex: 0,
        ...style,
      }}
    />
  )
}
