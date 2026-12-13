import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { GitHubIcon } from '@/components/icons'
import { ProjectImageCarousel } from '@/components/ProjectImageCarousel'
import type { Project } from '@/data/projects'

interface ProjectCardProps {
  project: Project
}

export function ProjectCard({ project }: ProjectCardProps) {
  const gallery = project.images?.length
    ? project.images
    : project.image
      ? [project.image]
      : []

  return (
    <motion.article
      className="overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-soft)]"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, ease: 'easeOut' }}
    >
      {gallery.length > 0 ? (
        <ProjectImageCarousel
          images={gallery}
          alt={`Anteprima progetto ${project.title}`}
          captions={project.imageCaptions}
        />
      ) : null}

      <div className={project.compact ? 'p-6' : 'p-6 md:p-8'}>
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <span className="rounded-[var(--radius-full)] bg-[var(--color-accent)]/10 px-3 py-1 text-xs font-semibold text-[var(--color-accent)]">
            {project.badge}
          </span>
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-[var(--radius-full)] border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-1 text-xs font-semibold text-[var(--color-text)] transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
            >
              {project.statusLabel}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          ) : (
            <span className="rounded-[var(--radius-full)] border border-[var(--color-border)] px-3 py-1 text-xs font-medium text-[var(--color-muted)]">
              {project.statusLabel}
            </span>
          )}
        </div>

        <h3
          className={
            project.compact
              ? 'text-xl font-bold tracking-tight text-[var(--color-text)]'
              : 'text-2xl font-bold tracking-tight text-[var(--color-text)] md:text-3xl'
          }
        >
          {project.title}
        </h3>

        {project.compact ? (
          <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)] md:text-base">
            {project.solution}
          </p>
        ) : (
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div>
              <h4 className="text-sm font-semibold uppercase tracking-[0.12em] text-[var(--color-text)]">
                Il problema
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)] md:text-base">
                {project.problem}
              </p>
            </div>
            <div>
              <h4 className="text-sm font-semibold uppercase tracking-[0.12em] text-[var(--color-text)]">
                La soluzione
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)] md:text-base">
                {project.solution}
              </p>
            </div>
          </div>
        )}

        {project.details ? (
          <div className="mt-8">
            <h4 className="text-sm font-semibold uppercase tracking-[0.12em] text-[var(--color-text)]">
              Cosa ho sviluppato
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)] md:text-base">
              {project.details}
            </p>
          </div>
        ) : null}

        <div className="mt-8">
          <h4 className="text-sm font-semibold uppercase tracking-[0.12em] text-[var(--color-text)]">
            Competenze applicate
          </h4>
          <ul className="mt-3 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-[var(--radius-full)] bg-[var(--color-surface-soft)] px-3 py-1 text-xs font-medium text-[var(--color-muted)]"
              >
                {tag}
              </li>
            ))}
          </ul>
        </div>

        {(project.githubUrl || project.liveUrl) && (
          <div className="mt-6 flex flex-wrap items-center gap-4">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-muted)] transition-colors hover:text-[var(--color-text)]"
              >
                <GitHubIcon className="h-4 w-4" />
                Repository GitHub
              </a>
            ) : null}
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-accent)] transition-opacity hover:opacity-80"
              >
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--color-accent)] opacity-40" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--color-accent)]" />
                </span>
                In produzione
              </a>
            ) : null}
          </div>
        )}
      </div>
    </motion.article>
  )
}
