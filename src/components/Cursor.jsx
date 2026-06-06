import { useEffect, useRef } from 'react'

// Global custom cursor: instant dot + lerped ring.
// Expands on hover over interactive elements, pulses on click.
export default function Cursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)

  useEffect(() => {
    // Skip on touch devices
    if (window.matchMedia('(pointer: coarse)').matches) return

    const dot = dotRef.current
    const ring = ringRef.current
    const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 }
    const ringPos = { x: mouse.x, y: mouse.y }
    let raf

    const onMove = (e) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
      // position is instant; scale lives on the inner element
      dot.style.transform = `translate(${mouse.x}px, ${mouse.y}px)`
    }

    const isInteractive = (el) =>
      el && el.closest('a, button, input, textarea, select, [data-hover]') !== null

    const onOver = (e) => {
      if (isInteractive(e.target)) {
        ring.style.width = '48px'
        ring.style.height = '48px'
        ring.style.borderColor = 'var(--accent)'
        ring.style.backgroundColor = 'rgba(124,58,237,0.08)'
      }
    }
    const onOut = (e) => {
      if (isInteractive(e.target)) {
        ring.style.width = '32px'
        ring.style.height = '32px'
        ring.style.borderColor = '#fff'
        ring.style.backgroundColor = 'transparent'
      }
    }

    const inner = dot.firstChild
    const onDown = () => (inner.style.transform = 'scale(2)')
    const onUp = () => (inner.style.transform = 'scale(1)')

    const loop = () => {
      ringPos.x += (mouse.x - ringPos.x) * 0.12
      ringPos.y += (mouse.y - ringPos.y) * 0.12
      ring.style.transform = `translate(${ringPos.x}px, ${ringPos.y}px)`
      raf = requestAnimationFrame(loop)
    }

    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseover', onOver)
    window.addEventListener('mouseout', onOut)
    window.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup', onUp)
    raf = requestAnimationFrame(loop)

    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseover', onOver)
      window.removeEventListener('mouseout', onOut)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup', onUp)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <>
      <div ref={dotRef} className="cursor-dot">
        <span
          style={{
            display: 'block',
            width: '100%',
            height: '100%',
            borderRadius: '9999px',
            background: '#fff',
            transition: 'transform 0.15s ease',
          }}
        />
      </div>
      <div ref={ringRef} className="cursor-ring" />
    </>
  )
}
