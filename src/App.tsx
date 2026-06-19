import { motion, useScroll, useSpring } from 'framer-motion'
import { useLenis } from './hooks/useLenis'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Manifesto from './components/Manifesto'
import LayersScroll from './components/LayersScroll'
import Metrics from './components/Metrics'
import Work from './components/Work'
import Capabilities from './components/Capabilities'
import StartCTA from './components/StartCTA'
import Footer from './components/Footer'

export default function App() {
  useLenis()
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 })

  return (
    <>
      <a
        href="#layers"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-paper"
      >
        Перейти к содержанию
      </a>

      {/* page noise — material over the whole off-white surface */}
      <div className="noise pointer-events-none fixed inset-0 -z-10" aria-hidden />

      <motion.div
        style={{ scaleX: progress }}
        className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-signal"
        aria-hidden
      />

      <Navbar />

      <main>
        <Hero />
        <Manifesto />
        <LayersScroll />
        <Metrics />
        <Work />
        <Capabilities />
        <StartCTA />
      </main>

      <Footer />
    </>
  )
}
