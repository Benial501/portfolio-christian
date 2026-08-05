import { motion } from 'framer-motion'
import type { ComponentType } from 'react'
import type { LucideIcon } from 'lucide-react'

interface SkillCardProps {
  name: string
  icon: LucideIcon | ComponentType<{ className?: string }>
  index?: number
}

export function SkillCard({ name, icon: Icon, index = 0 }: SkillCardProps) {
  return (
    <motion.div
      className="flex items-center gap-3 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 shadow-[var(--shadow-soft)] transition-colors hover:border-[#d1d5db]"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.4, ease: 'easeOut', delay: index * 0.04 }}
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--color-accent)]/8 text-[var(--color-accent)]">
        <Icon className="h-4 w-4" />
      </span>
      <span className="text-sm font-semibold tracking-tight text-[var(--color-text)]">
        {name}
      </span>
    </motion.div>
  )
}
