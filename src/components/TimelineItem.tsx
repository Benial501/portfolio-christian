import { motion } from 'framer-motion'
import type { LucideIcon } from 'lucide-react'

interface TimelineItemProps {
  year: string
  title: string
  description: string
  icon: LucideIcon
  isLast?: boolean
  index?: number
}

export function TimelineItem({
  year,
  title,
  description,
  icon: Icon,
  isLast = false,
  index = 0,
}: TimelineItemProps) {
  return (
    <motion.li
      className="relative flex gap-4 pb-6 last:pb-0 md:gap-5"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.45, ease: 'easeOut', delay: index * 0.05 }}
    >
      <div className="flex flex-col items-center">
        <span className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--color-accent)]/20 bg-[var(--color-accent)] text-white">
          <Icon className="h-3.5 w-3.5" strokeWidth={1.75} />
        </span>
        {!isLast ? (
          <span className="mt-2 w-px flex-1 bg-[var(--color-border)]" />
        ) : null}
      </div>

      <div className="min-w-0 flex-1 pb-1 pt-0.5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-accent)]">
          {year}
        </p>
        <h3 className="mt-1 text-base font-bold tracking-tight text-[var(--color-text)] md:text-lg">
          {title}
        </h3>
        <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[var(--color-muted)]">
          {description}
        </p>
      </div>
    </motion.li>
  )
}
