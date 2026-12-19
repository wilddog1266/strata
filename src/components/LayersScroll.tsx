import { useLayoutEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { LAYERS } from '../lib/data'
import { Label } from './ui'
import { easeQuart } from '../lib/motion'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { useIsMobile } from '../hooks/useMediaQuery'

gsap.registerPlugin(ScrollTrigger)

export default function LayersScroll() {
  const reduced = usePrefersReducedMotion()
  const isMobile = useIsMobile()
  // Static stacked fallback for reduced-motion / mobile.
  if (reduced || isMobile) {
    return (
      <section id="layers" className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <Header />
        <div className="mt-14 flex flex-col gap-4">
          {LAYERS.map((l) => (
            <article key={l.id} id={`layer-${l.id}`} className="card scroll-mt-24 p-7">
              <div className="mb-3 flex items-center gap-3">
                <l.icon className="size-5 text-signal" />
                <span className="font-mono text-xs text-ink-4">{l.index}</span>
                <span className="font-display text-lg font-medium text-ink">{l.name}</span>
              </div>
              <h3 className="text-2xl font-medium text-ink">{l.title}</h3>
              <p className="mt-2 text-ink-2">{l.body}</p>
            </article>
          ))}
        </div>
      </section>
    )
  }

  return <PinnedLayers />
}

// Unmount the entire pinned section before switching layouts. GSAP wraps
// the pin in a spacer, so React must not reconcile its children in place.
function PinnedLayers() {
  const rootRef = useRef<HTMLElement>(null)
  const pinRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: rootRef.current,
        start: 'top top',
        end: () => `+=${LAYERS.length * 90}%`,
        pin: pinRef.current,
        scrub: true,
        onUpdate: (self) => {
          setActive(Math.min(LAYERS.length - 1, Math.floor(self.progress * LAYERS.length * 0.999)))
        },
      })
    }, rootRef)
    return () => ctx.revert()
  }, [])

  const layer = LAYERS[active]

  return (
    <section id="layers" ref={rootRef} className="relative">
      {LAYERS.map((item, i) => (
        <span key={item.id} id={`layer-${item.id}`} aria-hidden className="absolute" style={{ top: `${(i + 0.25) * 90}vh` }} />
      ))}
      <div ref={pinRef} className="mx-auto flex min-h-dvh max-w-7xl flex-col justify-center px-5 py-20 sm:px-8">
        <Header />

        <div className="mt-12 grid grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_0.8fr]">
          {/* Active layer — crossfading content */}
          <div className="relative min-h-[320px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={layer.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -24 }}
                transition={{ duration: 0.5, ease: easeQuart }}
              >
                <div className="flex items-center gap-4">
                  <span className="flex size-14 items-center justify-center rounded-2xl bg-signal-wash">
                    <layer.icon className="size-7 text-signal" />
                  </span>
                  <span className="font-mono text-sm text-ink-4">
                    {layer.index} / {String(LAYERS.length).padStart(2, '0')}
                  </span>
                </div>
                <p className="mt-7 font-display text-sm font-medium uppercase tracking-[0.2em] text-ink-3">
                  {layer.name}
                </p>
                <h3 className="text-h2 mt-3 max-w-xl font-display font-semibold text-ink">{layer.title}</h3>
                <p className="text-lead mt-5 max-w-md text-ink-2">{layer.body}</p>
                <div className="mt-7 flex flex-wrap gap-2">
                  {layer.spec.map((s) => (
                    <span key={s} className="rounded-full border border-line px-3.5 py-1.5 font-mono text-xs text-ink-2">
                      {s}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Layer index — the literal stack, active band highlighted */}
          <div className="flex flex-col gap-2.5">
            {LAYERS.map((l, i) => {
              const on = i === active
              return (
                <div
                  key={l.id}
                  className="relative flex items-center gap-4 rounded-2xl border px-5 py-4 transition-all duration-500"
                  style={{
                    borderColor: on ? 'rgba(20,20,26,0.16)' : 'var(--color-line-soft)',
                    background: on ? 'var(--color-card)' : 'transparent',
                    transform: on ? 'translateX(0)' : 'translateX(12px)',
                    opacity: i <= active ? 1 : 0.4,
                  }}
                >
                  <span
                    className="h-9 w-1 rounded-full transition-colors duration-500"
                    style={{ background: on ? 'var(--color-signal)' : 'var(--color-line)' }}
                  />
                  <l.icon className="size-5" style={{ color: on ? 'var(--color-ink)' : 'var(--color-ink-3)' }} />
                  <span
                    className="font-display text-base font-medium transition-colors duration-500"
                    style={{ color: on ? 'var(--color-ink)' : 'var(--color-ink-3)' }}
                  >
                    {l.name}
                  </span>
                  <span className="ml-auto font-mono text-xs text-ink-4">{l.index}</span>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

function Header() {
  return (
    <div className="flex max-w-2xl flex-col gap-5">
      <Label>Четыре слоя</Label>
      <h2 className="text-h2 font-display font-semibold text-ink">
        Не набор сервисов, <br className="hidden sm:block" />а единый разрез
      </h2>
    </div>
  )
}
