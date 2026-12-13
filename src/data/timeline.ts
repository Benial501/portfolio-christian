import type { LucideIcon } from 'lucide-react'
import {
  BookOpen,
  Briefcase,
  FolderKanban,
  GraduationCap,
  Leaf,
  Package,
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
    id: 'itis',
    year: '2021',
    title: 'Inizio ITIS Antonio Meucci',
    description:
      'Inizio il percorso all’ITIS Antonio Meucci, indirizzo Informatica e Telecomunicazioni.',
    icon: BookOpen,
  },
  {
    id: 'ecommerce',
    year: '2022',
    title: 'Primo progetto online — E-commerce',
    description:
      'Realizzo il mio primo progetto online, avvicinandomi al mondo digitale e alla creazione di prodotti web.',
    icon: ShoppingBag,
  },
  {
    id: 'giardini',
    year: '2023',
    title: 'Prima esperienza lavorativa — Manutenzione giardini',
    description:
      'Durante l’estate lavoro nella manutenzione di giardini privati, sviluppando responsabilità, precisione e organizzazione del lavoro.',
    icon: Leaf,
  },
  {
    id: 'stage-commit',
    year: 'Settembre 2025',
    title: 'PCTO presso Commit Software',
    description:
      'Prima esperienza in ambiente aziendale come stagista sviluppatore frontend, su un’interfaccia per la prenotazione delle sale riunioni.',
    icon: Briefcase,
  },
  {
    id: 'diploma',
    year: '2026',
    title: 'Diploma di Perito informatico',
    description:
      'Mi diplomo in Informatica e Telecomunicazioni all’ITIS Antonio Meucci.',
    icon: GraduationCap,
  },
  {
    id: 'progetti-personali',
    year: '2026',
    title: 'WALLT in produzione e progetti personali',
    description:
      'Pubblico WALLT in produzione e continuo a sviluppare progetti personali come DAYLY e CRM LAB.',
    icon: FolderKanban,
  },
  {
    id: 'poste',
    year: 'Dicembre 2026',
    title: 'Poste Italiane',
    description:
      'Inizio a lavorare come addetto allo smistamento pacchi nel centro logistico di Sesto Fiorentino.',
    icon: Package,
  },
]
