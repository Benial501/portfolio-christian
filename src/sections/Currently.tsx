import { motion } from 'framer-motion'
import { BookOpen, Code2, Wallet } from 'lucide-react'
import { SectionTitle } from '@/components/SectionTitle'

const currentFocus = [
  {
    title: 'Frontend Development',
    description: 'Approfondimento di interfacce, componenti e prodotti web.',
    icon: Code2,
  },
  {
    title: 'WALLT',
    description: 'Sviluppo e miglioramento della web app di finanza personale.',
    icon: Wallet,
  },
  {
    title: 'Apprendimento continuo',
    description: 'Studio e sperimentazione di nuovi strumenti e tecnologie.',
    icon: BookOpen,
  },
]

export function Currently() {
  return (
    <section id="attualmente" className="py-16 md:py-20">
      <div className="container-page">
        <SectionTitle title="Attualmente">
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--color-muted)] md:text-lg">
            Sto continuando a migliorare le mie competenze nello sviluppo web
            attraverso nuovi progetti personali, approfondimento delle
            tecnologie frontend e sperimentazione di nuovi strumenti.
          </p>
          <p className="mt-3 max-w-2xl text-base font-semibold leading-relaxed text-[var(--color-text)] md:text-lg">
            Cerco un ruolo da Junior Web Developer (apprendistato o contratto
            junior), da remoto o a Firenze.
          </p>
        </SectionTitle>

        <div className="grid gap-4 sm:grid-cols-3">
          {currentFocus.map((item, index) => {
            const Icon = item.icon
            return (
              <motion.div
                key={item.title}
                className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-bg)] p-5"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{
                  duration: 0.45,
                  ease: 'easeOut',
                  delay: index * 0.06,
                }}
              >
                <span className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--color-accent)]/8 text-[var(--color-accent)]">
                  <Icon className="h-4 w-4" strokeWidth={1.75} />
                </span>
                <h3 className="text-base font-bold tracking-tight text-[var(--color-text)]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-muted)]">
                  {item.description}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
