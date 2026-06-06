import { useRef } from 'react'

// Reusable 3D tilt wrapper with a mouse-following shine overlay.
// Clamps rotation to ±max degrees; resets smoothly on leave.
export default function TiltCard({
  children,
  className = '',
  max = 8,
  shine = true,
  style = {},
  ...rest
}) {
  const ref = useRef(null)
  const shineRef = useRef(null)

  const onMove = (e) => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    const rotY = (px - 0.5) * 2 * max
    const rotX = -(py - 0.5) * 2 * max
    el.style.transition = 'transform 0.05s ease'
    el.style.transform = `perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg)`
    if (shine && shineRef.current) {
      shineRef.current.style.opacity = '1'
      shineRef.current.style.background = `radial-gradient(circle at ${px * 100}% ${py * 100}%, rgba(255,255,255,0.10), transparent 60%)`
    }
  }

  const onLeave = () => {
    const el = ref.current
    if (!el) return
    el.style.transition = 'transform 0.6s ease'
    el.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)'
    if (shineRef.current) shineRef.current.style.opacity = '0'
  }

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`relative ${className}`}
      style={{ transformStyle: 'preserve-3d', willChange: 'transform', ...style }}
      {...rest}
    >
      {children}
      {shine && (
        <div
          ref={shineRef}
          className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300"
        />
      )}
    </div>
  )
}
