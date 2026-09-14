export interface Project {
  id: string
  title: string
  badge: string
  statusLabel: string
  status?: 'completed' | 'in-progress' | 'concept'
  problem: string
  solution: string
  tags: string[]
  featured?: boolean
  image?: string
  images?: string[]
  imageCaptions?: string[]
  githubUrl?: string
  liveUrl?: string
}

export const projects: Project[] = [
  {
    id: 'wallt',
    title: 'WALLT',
    badge: 'Progetto personale',
    statusLabel: 'Visualizza app',
    status: 'completed',
    problem:
      'Necessità di avere maggiore controllo sulla gestione delle proprie finanze personali.',
    solution:
      'Ho progettato e sviluppato una web app per monitorare entrate, spese e organizzare il proprio budget.',
    tags: ['UI/UX', 'Product Design', 'Frontend Development', 'Web App'],
    featured: true,
    githubUrl: 'https://github.com/Benial501/wallt',
    liveUrl: 'https://www.wallt.it',
  },
  {
    id: 'prenotazioni-ristorante',
    title: 'App asporto - ristorazioni',
    badge: 'Progetto personale',
    statusLabel: 'Visualizza app',
    status: 'completed',
    problem:
      'I ristoranti spesso gestiscono gli ordini da asporto in modo frammentato, senza un flusso chiaro per clienti e staff.',
    solution:
      'Ho progettato e sviluppato una piattaforma mobile-first per ordini da asporto: menu personalizzabile, checkout ospite o con account e gestione ordini per i ristoratori.',
    tags: ['UI/UX', 'Product Design', 'Frontend Development', 'Web App'],
    featured: true,
    githubUrl: 'https://github.com/Benial501/prenotazioni-ristorante',
    liveUrl: 'https://prenotazioni-ristorante-demo.vercel.app/',
  },
]
