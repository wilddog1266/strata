import { motion } from 'framer-motion'
import { METRICS } from '../lib/data'
import { fadeUp, stagger, viewportOnce } from '../lib/motion'

export default function Metrics() {
  return (
    <section className="border-y border-line-soft bg-paper-2">
      <motion.div
        variants={stagger(0.1)}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="mx-auto grid max-w-7xl grid-cols-2 gap-px px-5 sm:px-8 lg:grid-cols-4"
      >
        {METRICS.map((m) => (
          <motion.div key={m.label} variants={fadeUp} className="flex flex-col gap-3 py-14 pr-6">
            <span className="tabular font-display text-5xl font-semibold text-ink sm:text-6xl">{m.value}</span>
            <span className="max-w-[14rem] text-sm leading-snug text-ink-3">{m.label}</span>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
