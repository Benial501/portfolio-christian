import { motion } from 'framer-motion'
import { Mail } from 'lucide-react'
import { Button } from '@/components/Button'
import { GitHubIcon } from '@/components/icons'
import { SectionTitle } from '@/components/SectionTitle'

export function Contact() {
  return (
    <section id="contatti" className="pb-24 pt-8 md:pb-32 md:pt-12">
      <div className="container-page">
        <motion.div
          className="relative overflow-hidden rounded-[1.25rem] border border-[var(--color-border)] bg-[var(--color-surface)] px-6 py-12 shadow-[var(--shadow-soft)] md:px-12 md:py-16"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(37,99,235,0.08),transparent_45%)]" />

          <div className="relative max-w-2xl">
            <SectionTitle
              title="Contatti"
              subtitle="Per proposte lavorative o collaborazioni, puoi scrivermi."
            />

            <div className="flex flex-wrap gap-3">
              <Button href="mailto:christian.sanmauro14@gmail.com">
                <Mail className="h-4 w-4" />
                Scrivimi una email
              </Button>
              <Button
                href="https://github.com/Benial501"
                variant="secondary"
                external
              >
                <GitHubIcon className="h-4 w-4" />
                GitHub
              </Button>
            </div>

            <p className="mt-6 text-sm text-[var(--color-muted)]">
              Preferisco una comunicazione diretta e concreta.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
