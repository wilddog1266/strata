import { motion } from 'framer-motion'
import { CAPABILITIES, STACK } from '../lib/data'
import { Label } from './ui'
import { fadeUp, stagger, viewportOnce } from '../lib/motion'

export default function Capabilities() {
  const row = [...STACK, ...STACK]
  return (
    <section id="capabilities" className="mx-auto max-w-7xl px-5 py-28 sm:px-8 sm:py-36">
      <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
        {/* sticky intro — non-linear grid */}
        <div className="lg:sticky lg:top-32 lg:self-start">
          <div className="mb-6">
            <Label>Возможности</Label>
          </div>
          <h2 className="text-h2 font-display font-semibold text-ink">Всё, что обычно собирают из десяти сервисов</h2>
          <p className="mt-5 max-w-sm text-ink-2">
            Один контракт, один счёт, одна консоль. Strata закрывает периметр целиком — от маршрутизации до алертов.
          </p>
        </div>

        <motion.div
          variants={stagger(0.07)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-line-soft bg-line-soft sm:grid-cols-2"
        >
          {CAPABILITIES.map((c, i) => (
            <motion.article
              key={c.title}
              variants={fadeUp}
              className="group relative bg-paper p-7 transition-colors duration-300 hover:bg-card"
            >
              <span className="font-mono text-xs text-ink-4">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mt-4 font-display text-xl font-medium text-ink">{c.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-2">{c.body}</p>
              <span className="mt-5 block h-px w-8 bg-line transition-all duration-300 group-hover:w-16 group-hover:bg-signal" />
            </motion.article>
          ))}
        </motion.div>
      </div>

      {/* stack marquee */}
      <div className="mt-20 flex flex-col gap-6 overflow-hidden">
        <p className="mono-label text-center">работает с вашим стеком</p>
        <div
          className="flex w-max animate-marquee gap-12 [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]"
          style={{ '--marquee-duration': '36s' } as React.CSSProperties}
        >
          {row.map((s, i) => (
            <span key={`${s}-${i}`} className="shrink-0 font-display text-2xl font-medium text-ink-4">
              {s}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
