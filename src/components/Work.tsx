import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { WORK } from '../lib/data'
import { Label } from './ui'
import { easeQuart, fadeUp, stagger, viewportOnce } from '../lib/motion'

/** Studio case rows — hover lifts the row, reveals the accent rail and result. */
export default function Work() {
  const [hovered, setHovered] = useState<number | null>(null)

  return (
    <section id="work" className="mx-auto max-w-7xl px-5 py-28 sm:px-8 sm:py-36">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-col gap-5">
          <Label>Избранное</Label>
          <h2 className="text-h2 font-display font-semibold text-ink">Что команды собрали на Strata</h2>
        </div>
        <p className="max-w-xs text-sm text-ink-3">
          Меньше движущихся частей — короче путь от коммита до продакшена.
        </p>
      </div>

      <motion.ul
        variants={stagger(0.08)}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="mt-14 border-t border-line"
        onMouseLeave={() => setHovered(null)}
      >
        {WORK.map((c, i) => (
          <motion.li
            key={c.client}
            variants={fadeUp}
            onMouseEnter={() => setHovered(i)}
            className="group relative border-b border-line"
          >
            <a href="#" className="grid grid-cols-[auto_1fr_auto] items-center gap-5 py-7 sm:gap-8">
              {/* accent rail + client */}
              <div className="flex items-center gap-5">
                <motion.span
                  className="hidden h-12 w-1 rounded-full bg-signal sm:block"
                  initial={false}
                  animate={{ scaleY: hovered === i ? 1 : 0, opacity: hovered === i ? 1 : 0 }}
                  transition={{ duration: 0.4, ease: easeQuart }}
                  style={{ transformOrigin: 'center' }}
                />
                <motion.span
                  className="font-display text-2xl font-medium text-ink sm:text-4xl"
                  animate={{ x: hovered === i ? 8 : 0 }}
                  transition={{ duration: 0.4, ease: easeQuart }}
                >
                  {c.client}
                </motion.span>
              </div>

              {/* result — fades up on hover (desktop) */}
              <p className="hidden max-w-md text-ink-2 lg:block lg:opacity-0 lg:transition-opacity lg:duration-300 lg:group-hover:opacity-100">
                {c.result}
              </p>

              <div className="flex items-center gap-6 justify-self-end">
                <span className="font-mono text-xs text-ink-3">{c.field}</span>
                <span className="hidden font-mono text-xs text-ink-4 sm:block">{c.year}</span>
                <ArrowUpRight className="size-5 text-ink-3 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-signal" />
              </div>
            </a>
            {/* result on mobile */}
            <p className="-mt-3 pb-6 text-sm text-ink-2 lg:hidden">{c.result}</p>
          </motion.li>
        ))}
      </motion.ul>
    </section>
  )
}
