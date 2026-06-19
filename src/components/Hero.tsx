import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import { LAYERS } from '../lib/data'
import { Kinetic, Label } from './ui'
import { easeQuart } from '../lib/motion'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

export default function Hero() {
  const reduced = usePrefersReducedMotion()
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const yText = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : -60])
  const fade = useTransform(scrollYProgress, [0, 0.85], [1, 0])

  return (
    <section
      id="top"
      ref={ref}
      className="relative mx-auto grid min-h-dvh max-w-7xl grid-cols-1 items-center gap-12 px-5 pb-24 pt-36 sm:px-8 lg:pt-40 xl:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)]"
    >
      <motion.div style={{ y: yText, opacity: fade }} className="flex min-w-0 flex-col gap-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: easeQuart, delay: 0.1 }}
        >
          <Label>Edge-инфраструктура · v3</Label>
        </motion.div>

        <Kinetic
          className="text-hero font-display font-semibold text-ink"
          lines={['Инфраструктура,', 'собранная', 'слоями']}
          accentIndex={2}
          delay={0.15}
        />

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, ease: easeQuart, delay: 0.6 }}
          className="text-lead max-w-xl text-pretty text-ink-2"
        >
          Edge, runtime, данные и наблюдаемость — четыре слоя одной платформы.
          Без склеек между сервисами, без отдельного pipeline на каждый из них.
        </motion.p>

        {/* No CTA on the first screen — a quiet scroll cue instead. */}
        <motion.a
          href="#layers"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, ease: easeQuart, delay: 0.8 }}
          className="group mt-2 inline-flex items-center gap-3 text-sm text-ink-3 hover:text-ink"
        >
          <span className="flex size-10 items-center justify-center rounded-full border border-line transition-colors group-hover:border-ink">
            <ArrowDown className="size-4 transition-transform duration-300 group-hover:translate-y-0.5" />
          </span>
          Смотреть, как это устроено
        </motion.a>
      </motion.div>

      {/* Right: the strata, rendered literally as stacked layers */}
      <HeroStack />
    </section>
  )
}

function HeroStack() {
  const reduced = usePrefersReducedMotion()
  return (
    <div className="relative hidden min-w-0 xl:block" aria-hidden>
      <div className="flex flex-col gap-3">
        {LAYERS.map((layer, i) => (
          <motion.div
            key={layer.id}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: easeQuart, delay: 0.5 + i * 0.12 }}
            whileHover={reduced ? undefined : { x: -10 }}
            className="card group relative flex items-center justify-between px-6 py-5"
            style={{ marginLeft: `${i * 14}px` }}
          >
            <div className="flex items-center gap-4">
              <layer.icon className="size-5 text-ink-3 transition-colors group-hover:text-signal" />
              <div>
                <p className="font-display text-base font-medium text-ink">{layer.name}</p>
                <p className="mono-label mt-0.5 !normal-case !tracking-normal">{layer.spec[0]}</p>
              </div>
            </div>
            <span className="font-mono text-xs text-ink-4">{layer.index}</span>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
