export interface GithubProject {
  name: string
  description: string
  technology: string
  github: string
}

export const githubProjects: GithubProject[] = [
  {
    name: 'WALLT',
    description: 'Web app full stack per la gestione delle finanze personali',
    technology: 'JavaScript',
    github: 'https://github.com/Benial501/wallt',
  },
  {
    name: 'DAYLY',
    description: 'PWA offline per organizzare giornate, progetti e obiettivi',
    technology: 'Vue',
    github: 'https://github.com/Benial501/dayly',
  },
  {
    name: 'App asporto - ristorazioni',
    description:
      'Piattaforma mobile-first per ordini da asporto e gestione ordini ristoranti',
    technology: 'TypeScript',
    github: 'https://github.com/Benial501/prenotazioni-ristorante',
  },
  {
    name: 'CRM LAB',
    description: 'Sito della mia agenzia digitale per attività e professionisti',
    technology: 'TypeScript',
    github: 'https://github.com/Benial501/crm-lab',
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
    name: 'Cosmo35',
    description: 'Sito vetrina per un’impresa di pulizie',
    technology: 'HTML',
    github: 'https://github.com/Benial501/cosmo35',
  },
]
