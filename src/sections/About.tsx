import { SectionTitle } from '@/components/SectionTitle'

export function About() {
  return (
    <section id="chi-sono" className="py-20 md:py-28">
      <div className="container-page">
        <SectionTitle title="Chi sono">
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--color-muted)] md:text-lg">
            Ho iniziato a programmare a scuola e da allora non ho più smesso:
            progetto e pubblico applicazioni web reali, come WALLT, una web app
            full stack per la gestione delle finanze personali. Uso ogni giorno
            strumenti di AI come Claude Code e Cursor per sviluppare, testare e
            correggere il codice più in fretta, senza rinunciare a capire cosa
            scrivo. Oggi lavoro in Poste Italiane e cerco un ruolo da Junior Web
            Developer, da remoto o a Firenze.
          </p>
        </SectionTitle>
      </div>
    </section>
  )
}
