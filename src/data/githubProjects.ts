export interface GithubProject {
  name: string
  description: string
  technology: string
  github: string
}

export const githubProjects: GithubProject[] = [
  {
    name: 'App asporto - ristorazioni',
    description:
      'Piattaforma mobile-first per ordini da asporto e gestione ordini ristoranti',
    technology: 'TypeScript',
    github: 'https://github.com/Benial501/prenotazioni-ristorante',
  },
  {
    name: 'WALLT',
    description: 'Web app per la gestione delle finanze personali',
    technology: 'Vue',
    github: 'https://github.com/Benial501/wallt',
  },
  {
    name: 'Daily Quotes',
    description: 'Gestione delle citazioni degli autori',
    technology: 'Vue',
    github: 'https://github.com/Benial501/progetto-dailyQuotes',
  },
  {
    name: 'Money Tracker',
    description: 'Progetto di tracciamento delle spese',
    technology: 'PHP',
    github: 'https://github.com/Benial501/progetto-moneytracker',
  },
  {
    name: 'Centro Scommesse',
    description: 'Applicazione sviluppata in Java',
    technology: 'Java',
    github: 'https://github.com/Benial501/centro_scommesse',
  },
  {
    name: 'Banca Frontend',
    description: 'Interfaccia frontend per un progetto bancario',
    technology: 'TypeScript',
    github: 'https://github.com/Benial501/progetto_banca_frontend',
  },
  {
    name: 'Cosmo35',
    description: 'Sito web per un’agenzia di pulizie',
    technology: 'HTML',
    github: 'https://github.com/Benial501/cosmo35',
  },
  {
    name: 'Tris',
    description: 'Gioco del tris in JavaScript',
    technology: 'JavaScript',
    github: 'https://github.com/Benial501/progettoTris',
  },
]
