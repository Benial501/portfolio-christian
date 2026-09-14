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

const projectsWithImages = projects.map((project) => {
  if (project.id === 'wallt') {
    return {
      ...project,
      images: [walltDesktop, walltMobile, walltTransazioni, walltLogin],
      imageCaptions: ['Desktop', 'Mobile', 'Transazioni', 'Login'],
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

export function Projects() {
  return (
    <section id="progetti" className="py-20 md:py-28">
      <div className="container-page">
        <SectionTitle
          title="Progetti principali"
          subtitle="Progetti personali su cui sto lavorando in modo concreto."
        />

        <div className="grid gap-5">
          {projectsWithImages.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}
