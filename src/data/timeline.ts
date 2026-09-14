import type { LucideIcon } from 'lucide-react'
import {
  BookOpen,
  Briefcase,
  FolderKanban,
  Leaf,
  ShoppingBag,
} from 'lucide-react'

export interface TimelineEvent {
  id: string
  year: string
  title: string
  description: string
  icon: LucideIcon
}

export const timeline: TimelineEvent[] = [
  {
    id: 'ecommerce',
    year: '2022',
    title: 'Prima esperienza informatica — Progetto e-commerce',
    description:
      'Ho realizzato il mio primo progetto online durante la seconda superiore, avvicinandomi al mondo digitale e alla creazione di prodotti web.',
    icon: ShoppingBag,
  },
  {
    id: 'giardini',
    year: '2023',
    title: 'Prima esperienza lavorativa — Manutenzione giardini',
    description:
      'Durante i periodi estivi ho lavorato nella manutenzione di giardini privati, sviluppando responsabilità, precisione e organizzazione del lavoro.',
    icon: Leaf,
  },
  {
    id: 'formazione',
    year: '2023 — 2025',
    title: 'Formazione informatica',
    description:
      'Durante il percorso scolastico ho costruito le basi dello sviluppo software e web attraverso studio e progetti pratici.',
    icon: BookOpen,
  },
  {
    id: 'stage-commit',
    year: '2025 / 2026',
    title: 'Stage aziendale — Commit',
    description:
      'Prima esperienza in ambiente aziendale, collaborando allo sviluppo di un progetto interno per la gestione delle prenotazioni.',
    icon: Briefcase,
  },
  {
    id: 'progetti-personali',
    year: '2026',
    title: 'Progetti personali',
    description:
      'Continuo ad accumulare esperienza pratica creando progetti personali, applicando e consolidando competenze di sviluppo, design e product thinking.',
    icon: FolderKanban,
  },
]
