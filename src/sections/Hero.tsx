import { motion } from 'framer-motion'
import { ArrowDownRight, Mail } from 'lucide-react'
import { Button } from '@/components/Button'
import { ProfileImage } from '@/components/ProfileImage'

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
}

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden pb-20 pt-28 md:pb-28 md:pt-36"
    >
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.09)_0%,transparent_68%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_70%,var(--color-bg))]" />
        <div
          className="absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              'radial-gradient(circle at 1px 1px, rgba(17,17,17,0.05) 1px, transparent 0)',
            backgroundSize: '28px 28px',
          }}
        />
      </div>

      <div className="container-page grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div>
          <motion.p
            className="mb-4 text-sm font-semibold uppercase tracking-[0.16em] text-[var(--color-accent)]"
            {...fadeUp}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            Junior Web Developer
          </motion.p>

          <motion.h1
            className="text-4xl font-extrabold tracking-tight text-[var(--color-text)] sm:text-5xl md:text-6xl"
            {...fadeUp}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.05 }}
          >
            Christian Maiolo
          </motion.h1>

          <motion.p
            className="mt-5 max-w-xl text-base leading-relaxed text-[var(--color-muted)] md:text-lg"
            {...fadeUp}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
          >
            Interessato allo sviluppo frontend e alla creazione di prodotti
            digitali. Sto costruendo il mio percorso attraverso progetti
            personali ed esperienze pratiche in ambito aziendale.
          </motion.p>

          <motion.div
            className="mt-8 flex flex-wrap gap-3"
            {...fadeUp}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.18 }}
          >
            <Button href="#progetti">
              Scopri i progetti
              <ArrowDownRight className="h-4 w-4" />
            </Button>
            <Button href="#contatti" variant="secondary">
              <Mail className="h-4 w-4" />
              Contattami
            </Button>
          </motion.div>
        </div>

        <ProfileImage />
      </div>
    </section>
  )
}
