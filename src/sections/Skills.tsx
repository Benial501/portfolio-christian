import { motion } from 'framer-motion'
import { SkillCard } from '@/components/SkillCard'
import { SectionTitle } from '@/components/SectionTitle'
import { skillCategories } from '@/data/skills'

export function Skills() {
  return (
    <section id="competenze" className="bg-[var(--color-surface)] py-20 md:py-28">
      <div className="container-page">
        <SectionTitle
          title="Competenze"
          subtitle="Tecnologie e strumenti utilizzati durante il mio percorso formativo e nei progetti personali."
        />

        <div className="space-y-10">
          {skillCategories.map((category) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            >
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.14em] text-[var(--color-muted)]">
                {category.title}
              </h3>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                {category.skills.map((skill, index) => (
                  <SkillCard
                    key={skill.name}
                    name={skill.name}
                    icon={skill.icon}
                    index={index}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
