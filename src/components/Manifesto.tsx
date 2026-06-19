import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Label } from './ui'

const TEXT =
  'Каждый слой инфраструктуры обычно живёт отдельно: свой деплой, свой мониторинг, свой счёт. Strata убирает швы между ними — и стек снова становится одним материалом.'

/** Editorial manifesto: words brighten from muted to ink as the block scrolls through. */
export default function Manifesto() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'start 0.3'] })
  const words = TEXT.split(' ')

  return (
    <section className="mx-auto max-w-5xl px-5 py-28 sm:px-8 sm:py-40">
      <div className="mb-10">
        <Label>Тезис</Label>
      </div>
      <p ref={ref} className="flex flex-wrap gap-x-[0.28em] gap-y-2 font-display text-2xl font-medium leading-[1.3] sm:text-4xl sm:leading-[1.25]">
        {words.map((w, i) => (
          <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
            {w}
          </Word>
        ))}
      </p>
    </section>
  )
}

function Word({
  children,
  progress,
  range,
}: {
  children: string
  progress: ReturnType<typeof useScroll>['scrollYProgress']
  range: [number, number]
}) {
  const opacity = useTransform(progress, range, [0.18, 1])
  return <motion.span style={{ opacity }} className="text-ink">{children}</motion.span>
}
