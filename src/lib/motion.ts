import type { Variants, Transition } from 'framer-motion'

/** Premium out-quart curve — the house easing. */
export const easeQuart = [0.22, 1, 0.36, 1] as const

export const baseTransition: Transition = { duration: 0.8, ease: easeQuart }

/** Line/word rises from a clipped baseline — the kinetic-type primitive. */
export const riseLine: Variants = {
  hidden: { y: '110%' },
  show: { y: '0%', transition: { duration: 0.9, ease: easeQuart } },
}

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: baseTransition },
}

export const stagger = (children = 0.08, delay = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: children, delayChildren: delay } },
})

export const viewportOnce = { once: true, margin: '-12% 0px' } as const
