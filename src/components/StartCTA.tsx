import { motion } from 'framer-motion'
import { Kinetic, CTA } from './ui'
import { easeQuart } from '../lib/motion'

/** Dark ink panel — the rhythm break, and the first hard CTA of the page. */
export default function StartCTA() {
  return (
    <section id="start" className="mx-auto max-w-7xl px-5 pb-20 sm:px-8">
      <div className="noise relative overflow-hidden rounded-[28px] bg-ink px-6 py-24 sm:px-16 sm:py-32">
        {/* single subtle signal glow — not a rainbow */}
        <div className="pointer-events-none absolute -right-32 -top-32 size-96 rounded-full bg-signal/20 blur-[120px]" />

        <div className="relative max-w-3xl">
          <span className="mono-label !text-ink-4">Доступ по приглашению</span>
          <Kinetic
            className="text-hero mt-6 font-display font-semibold text-paper"
            lines={['Соберите свой', 'стек заново']}
            accentIndex={1}
          />
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: easeQuart, delay: 0.3 }}
            className="text-lead mt-7 max-w-xl text-ink-4"
          >
            Перенесите один сервис на Strata за выходные. Если периметр не станет
            быстрее и проще — мы вернёмся к вашему текущему стеку без вопросов.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: easeQuart, delay: 0.45 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <CTA href="#" variant="solid" magnetic className="!bg-signal !text-paper hover:!bg-paper hover:!text-ink">
              Запросить доступ
            </CTA>
            <CTA href="#" variant="ghost" className="!border-white/20 !text-paper hover:!border-white/50">
              Документация
            </CTA>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
