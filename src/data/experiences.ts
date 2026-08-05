export interface Experience {
  id: string
  role: string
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
    id: 'stage-commit',
    role: 'Sistema prenotazione sale riunioni',
    category: 'Stage aziendale',
    period: '2025 / 2026',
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
