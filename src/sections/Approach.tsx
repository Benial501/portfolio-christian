import { motion } from 'framer-motion'
import { Code2, Search, Wrench } from 'lucide-react'
import { Card } from '@/components/Card'
import { SectionTitle } from '@/components/SectionTitle'

const approachItems = [
  {
    title: 'Analisi',
    description:
      'Prima di sviluppare cerco di comprendere il problema, gli obiettivi del progetto e le esigenze dell’utente.',
    icon: Search,
  },
  {
    title: 'Sviluppo',
    description:
      'Trasformo un’idea in una soluzione concreta attraverso progettazione, sviluppo e attenzione all’esperienza utente.',
    icon: Code2,
  },
  {
    title: 'Miglioramento',
    description:
      'Continuo a migliorare i progetti attraverso test, nuove funzionalità e ottimizzazione.',
    icon: Wrench,
  },
]

export function Approach() {
  return (
    <section id="approccio" className="pb-20 pt-4 md:pb-28 md:pt-6">
      <div className="container-page">
        <SectionTitle
          title="Il mio approccio"
          subtitle="Come affronto un progetto, dalla comprensione del problema al miglioramento continuo."
        />

        <div className="grid gap-4 md:grid-cols-3">
          {approachItems.map((item, index) => {
            const Icon = item.icon
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.5,
                  ease: 'easeOut',
                  delay: index * 0.08,
                }}
              >
                <Card className="h-full transition-shadow hover:shadow-[var(--shadow-card)]">
                  <span className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--color-accent)]/8 text-[var(--color-accent)]">
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <h3 className="text-lg font-bold tracking-tight text-[var(--color-text)]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
                    {item.description}
                  </p>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
