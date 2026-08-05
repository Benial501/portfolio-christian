import { SectionTitle } from '@/components/SectionTitle'
import { TimelineItem } from '@/components/TimelineItem'
import { timeline } from '@/data/timeline'

export function Timeline() {
  return (
    <section id="percorso" className="py-16 md:py-20">
      <div className="container-page">
        <SectionTitle
          title="Il mio percorso"
          subtitle="Una sintesi della crescita personale e dell’avvicinamento al mondo informatico."
        />

        <ol className="mx-auto max-w-2xl">
          {timeline.map((event, index) => (
            <TimelineItem
              key={event.id}
              year={event.year}
              title={event.title}
              description={event.description}
              icon={event.icon}
              index={index}
              isLast={index === timeline.length - 1}
            />
          ))}
        </ol>
      </div>
    </section>
  )
}
