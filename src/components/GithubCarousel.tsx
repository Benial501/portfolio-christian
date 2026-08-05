import { useEffect, useRef, useState } from 'react'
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
  const trackRef = useRef<HTMLDivElement>(null)
  const [paused, setPaused] = useState(false)
  const looped = [...projects, ...projects]

  useEffect(() => {
    const track = trackRef.current
    if (!track) return

    let frame = 0
    let offset = 0
    const speed = 0.35

    const tick = () => {
      if (!paused) {
        offset += speed
        const half = track.scrollWidth / 2
        if (half > 0 && offset >= half) offset = 0
        track.style.transform = `translate3d(-${offset}px, 0, 0)`
      }
      frame = window.requestAnimationFrame(tick)
    }

    frame = window.requestAnimationFrame(tick)
    return () => window.cancelAnimationFrame(frame)
  }, [paused, projects])

  return (
    <>
      {/* Desktop / tablet: infinite timeline */}
      <div
        className="relative hidden overflow-hidden py-8 md:block"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[var(--color-bg)] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[var(--color-bg)] to-transparent" />

        <div className="absolute left-0 right-0 top-[calc(50%+0.35rem)] h-px -translate-y-1/2 bg-[var(--color-border)]" />

        <div
          ref={trackRef}
          className="flex w-max items-start gap-10 will-change-transform"
        >
          {looped.map((project, index) => (
            <ProjectNode
              key={`${project.name}-${index}`}
              project={project}
            />
          ))}
        </div>
      </div>

      {/* Mobile: native horizontal snap slider */}
      <div className="md:hidden">
        <div className="relative">
          <div className="absolute left-0 right-0 top-[7.6rem] h-px bg-[var(--color-border)]" />
          <ul className="-mx-5 flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-2 pt-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {projects.map((project) => (
              <li key={project.name} className="snap-center">
                <ProjectNode project={project} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  )
}
