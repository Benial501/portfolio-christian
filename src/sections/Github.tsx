import { motion } from 'framer-motion'
import { SectionTitle } from '@/components/SectionTitle'
import { GithubCarousel } from '@/components/GithubCarousel'
import { githubProjects } from '@/data/githubProjects'
import { Button } from '@/components/Button'
import { GitHubIcon } from '@/components/icons'

export function Github() {
  return (
    <section id="github" className="bg-[var(--color-bg)] py-20 md:py-28">
      <div className="container-page">
        <div className="mb-2 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionTitle
            title="GitHub"
            subtitle="Una raccolta dei progetti sviluppati durante il mio percorso di apprendimento."
          />
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="shrink-0 sm:mb-10"
          >
            <Button
              href="https://github.com/Benial501"
              variant="secondary"
              size="sm"
              external
            >
              <GitHubIcon className="h-4 w-4" />
              Profilo GitHub
            </Button>
          </motion.div>
        </div>

        <GithubCarousel projects={githubProjects} />
      </div>
    </section>
  )
}
