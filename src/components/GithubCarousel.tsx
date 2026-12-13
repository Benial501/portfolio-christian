import { motion } from 'framer-motion'
import { GitHubIcon } from '@/components/icons'
import type { GithubProject } from '@/data/githubProjects'

interface GithubCarouselProps {
  projects: GithubProject[]
}

function ProjectNode({ project }: { project: GithubProject }) {
  return (
    <a
      href={project.github}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex w-[220px] shrink-0 flex-col items-center text-center outline-none sm:w-[240px]"
    >
      <motion.div
        className="mb-5 w-full rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 shadow-[var(--shadow-soft)] transition-[border-color,box-shadow,transform] duration-300 group-hover:-translate-y-1 group-hover:border-[var(--color-accent)]/35 group-hover:shadow-[var(--shadow-card)]"
        whileHover={{ y: -2 }}
      >
        <p className="text-sm font-bold tracking-tight text-[var(--color-text)]">
          {project.name}
        </p>
        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[var(--color-muted)]">
          {project.description}
        </p>
      </motion.div>

      <span className="relative z-10 mb-5 flex h-12 w-12 items-center justify-center rounded-full border border-[var(--color-accent)]/25 bg-[var(--color-accent)] text-white shadow-[0_10px_24px_rgba(37,99,235,0.28)] transition-transform duration-300 group-hover:scale-[1.15]">
        <GitHubIcon className="h-5 w-5" />
      </span>

      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-muted)]">
        {project.technology}
      </p>
    </a>
  )
}

export function GithubCarousel({ projects }: GithubCarouselProps) {
  return (
    <div className="relative">
      <div className="absolute left-0 right-0 top-[7.6rem] h-px md:hidden bg-[var(--color-border)]" />
      <ul className="-mx-5 flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-4 pt-2 md:mx-0 md:flex-wrap md:justify-center md:gap-x-8 md:gap-y-10 md:overflow-visible md:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {projects.map((project) => (
          <li key={project.name} className="snap-center">
            <ProjectNode project={project} />
          </li>
        ))}
      </ul>
    </div>
  )
}
