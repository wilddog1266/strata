import { useState } from 'react'
import { motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { Menu, X } from 'lucide-react'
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
  const [menuOpen, setMenuOpen] = useState(false)

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0
    setAtTop(y < 40)
    setHidden(y > prev && y > 200 && !menuOpen)
  })

  // The bar gets its solid backing whenever it isn't at the very top OR the
  // mobile menu is open (so the panel reads against a surface, not the page).
  const solid = !atTop || menuOpen

  return (
    <motion.header
      initial={{ y: 0 }}
      animate={{ y: hidden ? '-110%' : '0%' }}
      transition={{ duration: 0.5, ease: easeQuart }}
      className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4"
    >
      <nav
        className={`w-full max-w-7xl rounded-3xl transition-all duration-500 ${
          solid ? 'border border-line-soft bg-paper/80 backdrop-blur-xl' : 'border border-transparent'
        }`}
      >
        <div className="flex items-center justify-between px-5 py-3">
          <a
            href="#top"
            className="flex items-center gap-2.5"
            aria-label="Strata — на главную"
            onClick={() => setMenuOpen(false)}
          >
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

          <div className="flex items-center gap-2">
            {/* Wrapper controls visibility — CTA's own `inline-flex` base would
                otherwise win over a `hidden` utility on the element itself. */}
            <div className="hidden sm:block">
              <CTA href="#start" className="!px-5 !py-2.5 !text-[13px]">
                Запросить доступ
              </CTA>
            </div>

            {/* Mobile menu toggle */}
            <button
              type="button"
              aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
              className="flex size-10 items-center justify-center rounded-full border border-line text-ink transition-colors hover:border-ink md:hidden"
            >
              {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>

        {/* Mobile dropdown panel — conditionally mounted, faded/slid in with a
            CSS animation. Height is left to natural flow, and the fade is pure
            CSS so it can't get stuck at an invisible initial state. */}
        {menuOpen && (
          <div className="animate-menu-in md:hidden">
            <ul className="flex flex-col gap-1 border-t border-line-soft px-5 py-4">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setMenuOpen(false)}
                    className="block rounded-xl px-3 py-3 text-base text-ink-2 transition-colors hover:bg-paper-2 hover:text-ink"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
              <li className="mt-2">
                <CTA
                  href="#start"
                  onClick={() => setMenuOpen(false)}
                  className="w-full justify-center !py-3"
                >
                  Запросить доступ
                </CTA>
              </li>
            </ul>
          </div>
        )}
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
