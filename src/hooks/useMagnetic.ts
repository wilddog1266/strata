import { useRef } from 'react'
import { useMotionValue, useSpring, type MotionValue } from 'framer-motion'
import { usePrefersReducedMotion } from './usePrefersReducedMotion'

/**
 * Magnetic cursor attraction for buttons. Returns spring-smoothed x/y motion
 * values plus pointer handlers. No-ops under reduced-motion.
 */
export function useMagnetic(strength = 0.4) {
  const ref = useRef<HTMLElement>(null)
  const reduced = usePrefersReducedMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 })
  const springY = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 })

  const onMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reduced || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const relX = e.clientX - (rect.left + rect.width / 2)
    const relY = e.clientY - (rect.top + rect.height / 2)
    x.set(relX * strength)
    y.set(relY * strength)
  }

  const onMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  return {
    ref,
    x: springX as MotionValue<number>,
    y: springY as MotionValue<number>,
    onMouseMove,
    onMouseLeave,
  }
}
