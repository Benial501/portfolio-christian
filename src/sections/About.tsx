import { SectionTitle } from '@/components/SectionTitle'

export function About() {
  return (
    <section id="chi-sono" className="py-20 md:py-28">
      <div className="container-page">
        <SectionTitle title="Chi sono">
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--color-muted)] md:text-lg">
            Ho iniziato a programmare durante il percorso scolastico,
            sviluppando interesse per il mondo web e per la creazione di
            applicazioni. Oggi continuo il mio percorso attraverso studio,
            progetti personali ed esperienze pratiche, con l’obiettivo di
            migliorare continuamente le mie competenze.
          </p>
        </SectionTitle>
      </div>
    </section>
  )
}
