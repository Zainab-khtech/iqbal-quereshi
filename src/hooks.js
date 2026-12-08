import { useEffect, useState } from 'react'
import { useMotionValue, useSpring } from 'framer-motion'

const QUERY = '(prefers-reduced-motion: reduce)'

export function useReducedMotion() {
  const [reduced, setReduced] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(QUERY).matches
  )
  useEffect(() => {
    const mq = window.matchMedia(QUERY)
    const on = () => setReduced(mq.matches)
    on()
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  return reduced
}

/* Normalised pointer (-0.5..0.5) with spring smoothing. Works for mouse, pen and
   touch. When idle it drifts gently so touch devices still get light movement.
   With reduced motion the light stays still (no parallax, no drift). */
export function usePointer(reduced) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 60, damping: 18, mass: 0.6 })
  const sy = useSpring(y, { stiffness: 60, damping: 18, mass: 0.6 })

  useEffect(() => {
    if (reduced) {
      x.set(0); y.set(0); sx.jump(0); sy.jump(0)
      return undefined
    }
    let last = 0
    let raf = 0
    const set = (e) => {
      last = performance.now()
      x.set(e.clientX / window.innerWidth - 0.5)
      y.set(e.clientY / window.innerHeight - 0.5)
    }
    const tick = (t) => {
      if (t - last > 2200) {
        x.set(Math.sin(t / 3800) * 0.28)
        y.set(Math.cos(t / 5200) * 0.2)
      }
      raf = requestAnimationFrame(tick)
    }
    const onVisibility = () => { if (document.hidden) cancelAnimationFrame(raf); else raf = requestAnimationFrame(tick) }
    window.addEventListener('pointermove', set, { passive: true })
    window.addEventListener('pointerdown', set, { passive: true })
    document.addEventListener('visibilitychange', onVisibility)
    raf = requestAnimationFrame(tick)
    return () => {
      window.removeEventListener('pointermove', set)
      window.removeEventListener('pointerdown', set)
      document.removeEventListener('visibilitychange', onVisibility)
      cancelAnimationFrame(raf)
    }
  }, [reduced, x, y, sx, sy])

  return { x: sx, y: sy }
}
