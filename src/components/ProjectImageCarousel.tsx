import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'

interface ProjectImageCarouselProps {
  images: string[]
  alt: string
  captions?: string[]
}

export function ProjectImageCarousel({
  images,
  alt,
  captions,
}: ProjectImageCarouselProps) {
  const [index, setIndex] = useState(0)
  const count = images.length

  useEffect(() => {
    if (count <= 1) return
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % count)
    }, 4500)
    return () => window.clearInterval(id)
  }, [count])

  if (count === 0) return null

  const goTo = (next: number) => {
    setIndex((next + count) % count)
  }

  return (
    <div
      className={[
        'relative border-b border-[var(--color-border)]',
        count > 1 ? 'bg-[#0b0f14]' : 'bg-[var(--color-surface-soft)]',
      ].join(' ')}
    >
      <div className="relative aspect-[16/10] overflow-hidden md:aspect-[21/10]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.img
            key={images[index]}
            src={images[index]}
            alt={`${alt} — ${captions?.[index] ?? `versione ${index + 1}`}`}
            className={[
              'absolute inset-0 h-full w-full object-center',
              count > 1
                ? 'object-contain p-3 md:p-5'
                : 'object-cover object-top',
            ].join(' ')}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            loading={index === 0 ? 'eager' : 'lazy'}
            draggable={false}
          />
        </AnimatePresence>
      </div>

      {count > 1 ? (
        <>
          <button
            type="button"
            aria-label="Immagine precedente"
            onClick={() => goTo(index - 1)}
            className="absolute left-3 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/45 text-white backdrop-blur-sm transition hover:bg-black/65"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Immagine successiva"
            onClick={() => goTo(index + 1)}
            className="absolute right-3 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/45 text-white backdrop-blur-sm transition hover:bg-black/65"
          >
            <ChevronRight className="h-4 w-4" />
          </button>

          <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2 rounded-full bg-black/40 px-3 py-1.5 backdrop-blur-sm">
            {images.map((_, i) => (
              <button
                key={images[i]}
                type="button"
                aria-label={`Vai all’immagine ${i + 1}`}
                aria-current={i === index}
                onClick={() => setIndex(i)}
                className={[
                  'h-1.5 rounded-full transition-all',
                  i === index ? 'w-5 bg-white' : 'w-1.5 bg-white/45 hover:bg-white/70',
                ].join(' ')}
              />
            ))}
            {captions?.[index] ? (
              <span className="ml-1 text-[11px] font-medium tracking-wide text-white/85">
                {captions[index]}
              </span>
            ) : null}
          </div>
        </>
      ) : null}
    </div>
  )
}
