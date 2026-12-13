import { ProjectCard } from '@/components/ProjectCard'
import { SectionTitle } from '@/components/SectionTitle'
import { projects } from '@/data/projects'
import walltDesktop from '@/assets/projects/wallt-desktop.png'
import walltMobile from '@/assets/projects/wallt-mobile.png'
import walltTransazioni from '@/assets/projects/wallt-transazioni.png'
import walltLogin from '@/assets/projects/wallt-login.png'
import asportoHome from '@/assets/projects/asporto-home.jpg'
import asportoMenu from '@/assets/projects/asporto-menu.jpg'
import asportoCarrello from '@/assets/projects/asporto-carrello.jpg'
import asportoRistorante from '@/assets/projects/asporto-ristorante.jpg'
// Provvisorio: schermata di avvio, da sostituire con screenshot reali dell'app
import daylyDesktop from '@/assets/projects/dayly-desktop.png'

const projectsWithImages = projects.map((project) => {
  if (project.id === 'wallt') {
    return {
      ...project,
      images: [walltDesktop, walltMobile, walltTransazioni, walltLogin],
      imageCaptions: ['Desktop', 'Mobile', 'Transazioni', 'Login'],
    }
  }

  if (project.id === 'dayly') {
    return {
      ...project,
      images: [daylyDesktop],
      imageCaptions: ['Avvio'],
    }
  }

  if (project.id === 'prenotazioni-ristorante') {
    return {
      ...project,
      images: [asportoHome, asportoMenu, asportoCarrello, asportoRistorante],
      imageCaptions: ['Home', 'Menu', 'Carrello', 'Area ristorante'],
    }
  }

  return project
})

const mainProjects = projectsWithImages.filter((project) => !project.compact)
const otherProjects = projectsWithImages.filter((project) => project.compact)

export function Projects() {
  return (
    <section id="progetti" className="py-20 md:py-28">
      <div className="container-page">
        <SectionTitle
          title="Progetti principali"
          subtitle="Progetti personali su cui sto lavorando in modo concreto."
        />

        <div className="grid gap-5">
          {mainProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {otherProjects.length > 0 ? (
          <div className="mt-14">
            <h3 className="mb-5 text-sm font-semibold uppercase tracking-[0.14em] text-[var(--color-muted)]">
              Altri progetti
            </h3>
            <div className="grid gap-5 md:grid-cols-2">
              {otherProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  )
}
