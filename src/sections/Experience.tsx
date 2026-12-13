import { useState } from 'react'
import { Leaf, Package } from 'lucide-react'
import { motion } from 'framer-motion'
import { Card } from '@/components/Card'
import { ProjectImageCarousel } from '@/components/ProjectImageCarousel'
import { SectionTitle } from '@/components/SectionTitle'
import { experiences } from '@/data/experiences'
import prenotazioni from '@/assets/projects/prenotazioni.png'
import gardenPoster from '@/assets/experiences/giardinaggio.jpg'

const commitImages = [prenotazioni]
const commitCaptions = ['Interfaccia calendario']

/** Put the video file here: public/experiences/giardinaggio.mp4 */
const GARDEN_VIDEO_SRC = '/experiences/giardinaggio.mp4'

function GardenMedia() {
  const [useVideo, setUseVideo] = useState(true)

  return (
    <div className="relative h-36 w-28 shrink-0 overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface-soft)] sm:h-40 sm:w-32">
      {useVideo ? (
        <video
          className="h-full w-full object-cover"
          src={GARDEN_VIDEO_SRC}
          poster={gardenPoster}
          muted
          autoPlay
          loop
          playsInline
          preload="metadata"
          aria-label="Video esperienza manutenzione giardini"
          onError={() => setUseVideo(false)}
        />
      ) : (
        <img
          src={gardenPoster}
          alt="Manutenzione giardini privati"
          className="h-full w-full object-cover"
          loading="lazy"
        />
      )}
    </div>
  )
}

export function Experience() {
  return (
    <section
      id="esperienze"
      className="bg-[var(--color-surface)] py-20 md:py-28"
    >
      <div className="container-page">
        <SectionTitle
          title="Esperienze"
          subtitle="Esperienze concrete in ambito aziendale e lavorativo."
        />

        <div className="space-y-5">
          {experiences.map((item, index) =>
            item.featured ? (
              <motion.article
                key={item.id}
                className="overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-bg)] shadow-[var(--shadow-soft)]"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  ease: 'easeOut',
                  delay: index * 0.06,
                }}
              >
                <div className="p-6 md:p-8">
                  <div className="mb-4 flex flex-wrap items-center gap-2">
                    <span className="rounded-[var(--radius-full)] bg-[var(--color-accent)]/10 px-3 py-1 text-xs font-semibold text-[var(--color-accent)]">
                      {item.category}
                    </span>
                    <span className="rounded-[var(--radius-full)] border border-[var(--color-border)] px-3 py-1 text-xs font-medium text-[var(--color-muted)]">
                      {item.period}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold tracking-tight text-[var(--color-text)] md:text-3xl">
                    {item.role}
                  </h3>
                  {item.company ? (
                    <p className="mt-2 text-base font-semibold text-[var(--color-text)]">
                      {item.company}
                      {item.location ? (
                        <span className="font-normal text-[var(--color-muted)]">
                          {' '}
                          · {item.location}
                        </span>
                      ) : null}
                    </p>
                  ) : null}

                  <div className="mt-8 grid gap-6 md:grid-cols-2">
                    {item.objective ? (
                      <div>
                        <h4 className="text-sm font-semibold uppercase tracking-[0.12em] text-[var(--color-text)]">
                          Obiettivo
                        </h4>
                        <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)] md:text-base">
                          {item.objective}
                        </p>
                      </div>
                    ) : null}
                    {item.contribution ? (
                      <div>
                        <h4 className="text-sm font-semibold uppercase tracking-[0.12em] text-[var(--color-text)]">
                          Il mio contributo
                        </h4>
                        <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)] md:text-base">
                          {item.contribution}
                        </p>
                      </div>
                    ) : null}
                  </div>

                  <div className="mt-8">
                    <h4 className="text-sm font-semibold uppercase tracking-[0.12em] text-[var(--color-text)]">
                      Il lavoro realizzato
                    </h4>
                    <div className="mt-3 overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border)]">
                      <ProjectImageCarousel
                        images={commitImages}
                        alt={`Interfaccia realizzata durante: ${item.role}`}
                        captions={commitCaptions}
                      />
                    </div>
                  </div>

                  {item.technologies?.length ? (
                    <div className="mt-8">
                      <h4 className="text-sm font-semibold uppercase tracking-[0.12em] text-[var(--color-text)]">
                        Tecnologie
                      </h4>
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {item.technologies.map((tech) => (
                          <li
                            key={tech}
                            className="rounded-[var(--radius-full)] bg-[var(--color-surface-soft)] px-3 py-1 text-xs font-medium text-[var(--color-muted)]"
                          >
                            {tech}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                </div>
              </motion.article>
            ) : (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.45,
                  ease: 'easeOut',
                  delay: index * 0.06,
                }}
              >
                <Card className="p-4 sm:p-5">
                  <div className="flex gap-4 sm:gap-5">
                    {item.id === 'giardiniere' ? <GardenMedia /> : null}

                    <div className="min-w-0 flex-1">
                      <div className="mb-3 flex flex-wrap items-center gap-2">
                        <span className="rounded-[var(--radius-full)] border border-[var(--color-border)] px-3 py-1 text-xs font-medium text-[var(--color-muted)]">
                          {item.category}
                        </span>
                        <span className="rounded-[var(--radius-full)] border border-[var(--color-border)] px-3 py-1 text-xs font-medium text-[var(--color-muted)]">
                          {item.period}
                        </span>
                      </div>

                      <div className="mb-2 inline-flex h-8 w-8 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--color-accent)]/8 text-[var(--color-accent)]">
                        {item.id === 'giardiniere' ? (
                          <Leaf className="h-4 w-4" strokeWidth={1.75} />
                        ) : (
                          <Package className="h-4 w-4" strokeWidth={1.75} />
                        )}
                      </div>

                      <h3 className="text-lg font-bold tracking-tight text-[var(--color-text)]">
                        {item.role}
                      </h3>
                      {item.company ? (
                        <p className="mt-1 text-sm font-semibold text-[var(--color-text)]">
                          {item.company}
                          {item.location ? (
                            <span className="font-normal text-[var(--color-muted)]">
                              {' '}
                              · {item.location}
                            </span>
                          ) : null}
                        </p>
                      ) : null}
                      {item.description ? (
                        <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
                          {item.description}
                        </p>
                      ) : null}
                    </div>
                  </div>
                </Card>
              </motion.div>
            ),
          )}
        </div>
      </div>
    </section>
  )
}
