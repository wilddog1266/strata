import { useState } from 'react'
import { motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { CTA } from './ui'
import { easeQuart } from '../lib/motion'

const LINKS = [
  { label: 'Слои', href: '#layers' },
  { label: 'Возможности', href: '#capabilities' },
  { label: 'Работы', href: '#work' },
]

/** Premium navbar: invisible at the top, reveals only on scroll-up. */
export default function Navbar() {
  const { scrollY } = useScroll()
  const [hidden, setHidden] = useState(false)
  const [atTop, setAtTop] = useState(true)

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0
    setAtTop(y < 40)
    setHidden(y > prev && y > 200)
  })

  return (
    <motion.header
      initial={{ y: 0 }}
      animate={{ y: hidden ? '-110%' : '0%' }}
      transition={{ duration: 0.5, ease: easeQuart }}
      className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4"
    >
      <nav
        className={`flex w-full max-w-7xl items-center justify-between rounded-full px-5 py-3 transition-all duration-500 ${
          atTop
            ? 'border border-transparent'
            : 'border border-line-soft bg-paper/80 backdrop-blur-xl'
        }`}
      >
        <a href="#top" className="flex items-center gap-2.5" aria-label="Strata — на главную">
          <Mark />
          <span className="font-display text-base font-semibold tracking-tight text-ink">Strata</span>
        </a>

        <ul className="hidden items-center gap-7 md:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="link-underline text-sm text-ink-2 hover:text-ink">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <CTA href="#start" className="!px-5 !py-2.5 !text-[13px]">
          Запросить доступ
        </CTA>
      </nav>
    </motion.header>
  )
}

function Mark() {
  return (
    <span className="flex size-8 flex-col justify-center gap-[3px] rounded-lg bg-ink px-2">
      <span className="h-[3px] w-full rounded-full bg-paper" />
      <span className="h-[3px] w-full rounded-full bg-signal" />
      <span className="h-[3px] w-full rounded-full bg-ink-3" />
    </span>
  )
}
