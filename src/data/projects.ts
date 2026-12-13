export interface Project {
  id: string
  title: string
  badge: string
  statusLabel: string
  status?: 'completed' | 'in-progress' | 'concept'
  problem: string
  solution: string
  details?: string
  tags: string[]
  featured?: boolean
  /** Card compatta nella sezione "Altri progetti" */
  compact?: boolean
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
    badge: 'Progetto principale',
    statusLabel: 'Visualizza app',
    status: 'completed',
    problem:
      'Avere sotto controllo conti, spese ed entrate in un unico posto.',
    solution:
      'Web app full stack per la gestione delle finanze personali, pensata per il mercato italiano.',
    details:
      'Frontend in Vue 3 con Pinia, Vue Router, Tailwind CSS e Chart.js; backend REST in Node.js ed Express; database PostgreSQL con Sequelize; autenticazione JWT e login con Google (OAuth 2.0); import di movimenti da CSV ed Excel; notifiche push; sicurezza con rate limiting, validazione degli input e Helmet.',
    tags: ['Vue 3', 'Node.js', 'Express', 'PostgreSQL', 'OAuth', 'Full Stack'],
    featured: true,
    githubUrl: 'https://github.com/Benial501/wallt',
    liveUrl: 'https://www.wallt.it/',
  },
  {
    id: 'dayly',
    title: 'DAYLY',
    badge: 'Progetto personale',
    statusLabel: 'Visualizza app',
    status: 'completed',
    problem:
      'Organizzare giornate, progetti e obiettivi anche senza connessione.',
    solution:
      'PWA installabile che funziona offline; dati salvati in locale con IndexedDB, backup in JSON e assistente AI opzionale.',
    tags: ['Vue 3', 'PWA', 'IndexedDB', 'AI'],
    featured: true,
    githubUrl: 'https://github.com/Benial501/dayly',
    liveUrl: 'https://dayly-delta.vercel.app',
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
    tags: ['Next.js', 'React', 'TypeScript', 'Prisma', 'Tailwind CSS', 'Zod'],
    featured: true,
    githubUrl: 'https://github.com/Benial501/prenotazioni-ristorante',
    liveUrl: 'https://prenotazioni-ristorante-demo.vercel.app/',
  },
  {
    id: 'crm-lab',
    title: 'CRM LAB',
    badge: 'Agenzia digitale',
    statusLabel: 'Visita il sito',
    status: 'completed',
    problem: '',
    solution:
      'Il mio progetto di agenzia digitale: siti web e soluzioni digitali per attività e professionisti. Ho sviluppato il sito in TypeScript e realizzato un sito vetrina per un’impresa di pulizie (Cosmo35).',
    tags: ['TypeScript', 'Siti vetrina'],
    compact: true,
    githubUrl: 'https://github.com/Benial501/crm-lab',
    liveUrl: 'https://crm-lab.it',
  },
]
