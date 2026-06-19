import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { useMagnetic } from '../hooks/useMagnetic'
import { easeQuart, riseLine, stagger, viewportOnce } from '../lib/motion'

/** Mono eyebrow label with a leading tick. */
export function Label({ children }: { children: ReactNode }) {
  return (
    <span className="mono-label inline-flex items-center gap-2">
      <span className="h-px w-6 bg-signal" />
      {children}
    </span>
  )
}

/**
 * Kinetic headline: each line is clipped and rises from its baseline on scroll.
 * Pass an array of lines (strings or nodes). `accentIndex` tints one line signal.
 */
export function Kinetic({
  lines,
  className = '',
  accentIndex,
  delay = 0,
}: {
  lines: ReactNode[]
  className?: string
  accentIndex?: number
  delay?: number
}) {
  return (
    <motion.h2
      variants={stagger(0.1, delay)}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      className={className}
    >
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.08em]">
          <motion.span
            variants={riseLine}
            className="block"
            style={i === accentIndex ? { color: 'var(--color-signal)' } : undefined}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </motion.h2>
  )
}

type CTAProps = {
  children: ReactNode
  href?: string
  variant?: 'solid' | 'ghost'
  magnetic?: boolean
  className?: string
  onClick?: () => void
}

/** Studio CTA — graphite solid or hairline ghost, optional magnetic pull. */
export function CTA({
  children,
  href = '#',
  variant = 'solid',
  magnetic = false,
  className = '',
  onClick,
}: CTAProps) {
  const mag = useMagnetic(magnetic ? 0.4 : 0)
  const base =
    'group inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-medium will-change-transform transition-colors duration-300'
  const styles =
    variant === 'solid'
      ? 'bg-ink text-paper hover:bg-signal'
      : 'border border-line text-ink hover:border-ink'

  return (
    <motion.a
      ref={magnetic ? (mag.ref as React.Ref<HTMLAnchorElement>) : undefined}
      href={href}
      onClick={onClick}
      onMouseMove={magnetic ? mag.onMouseMove : undefined}
      onMouseLeave={magnetic ? mag.onMouseLeave : undefined}
      style={magnetic ? { x: mag.x, y: mag.y } : undefined}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.3, ease: easeQuart }}
      className={`${base} ${styles} ${className}`}
    >
      {children}
      <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </motion.a>
  )
}
