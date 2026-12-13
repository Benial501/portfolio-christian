export interface Experience {
  id: string
  role: string
  company?: string
  location?: string
  category: string
  period: string
  objective?: string
  contribution?: string
  description?: string
  technologies?: string[]
  featured?: boolean
}

export const experiences: Experience[] = [
  {
    id: 'poste-italiane',
    role: 'Addetto allo smistamento pacchi',
    company: 'Poste Italiane',
    location: 'Sesto Fiorentino',
    category: 'Contratto a tempo determinato',
    period: 'Dicembre 2026 — in corso',
    description:
      'Smistamento e gestione dei pacchi in un centro logistico ad alto volume, nel rispetto di tempi, procedure e standard di qualità. Lavoro in team in un ambiente organizzato.',
  },
  {
    id: 'stage-commit',
    role: 'Stagista Sviluppatore Frontend (PCTO)',
    company: 'Commit Software',
    location: 'Firenze',
    category: 'Stage aziendale',
    period: 'Settembre 2025 · 1 mese',
    objective:
      'Creazione di un’interfaccia per gestire in modo semplice disponibilità e prenotazioni delle sale aziendali.',
    contribution:
      'Mi sono occupato principalmente della progettazione grafica dell’interfaccia, organizzazione degli elementi e adattamento responsive per dispositivi mobile.',
    technologies: ['Vue', 'JavaScript', 'Responsive Design'],
    featured: true,
  },
  {
    id: 'giardiniere',
    role: 'Manutenzione giardini privati',
    category: 'Esperienza lavorativa estiva',
    period: 'Dal 2023 — Periodi estivi',
    description:
      'Esperienza lavorativa svolta durante i periodi estivi nella manutenzione di giardini privati, sviluppando precisione, costanza e responsabilità nel rapporto con il cliente.',
  },
]
