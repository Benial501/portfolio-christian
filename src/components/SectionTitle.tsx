import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

interface SectionTitleProps {
  title: string
  subtitle?: string
  align?: 'left' | 'center'
  children?: ReactNode
}

export function SectionTitle({
  title,
  subtitle,
  align = 'left',
  children,
}: SectionTitleProps) {
  return (
    <motion.div
      className={[
        'mb-10 max-w-2xl',
        align === 'center' ? 'mx-auto text-center' : '',
      ].join(' ')}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.55, ease: 'easeOut' }}
    >
      <h2 className="text-3xl font-bold tracking-tight text-[var(--color-text)] md:text-4xl">
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-3 text-base leading-relaxed text-[var(--color-muted)] md:text-lg">
          {subtitle}
        </p>
      ) : null}
      {children}
    </motion.div>
  )
}
