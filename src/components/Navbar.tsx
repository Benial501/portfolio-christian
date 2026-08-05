import { useEffect, useState } from 'react'
import { Download, Menu, X } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { Button } from '@/components/Button'

const links = [
  { href: '#home', label: 'Home' },
  { href: '#chi-sono', label: 'Chi sono' },
  { href: '#progetti', label: 'Progetti' },
  { href: '#esperienze', label: 'Esperienze' },
  { href: '#percorso', label: 'Percorso' },
  { href: '#contatti', label: 'Contatti' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <>
      <header
        className={[
          'fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-300',
          scrolled || open
            ? 'glass border-[var(--color-border)] shadow-[0_4px_24px_rgba(17,17,17,0.04)]'
            : 'border-transparent bg-transparent backdrop-blur-[6px]',
        ].join(' ')}
      >
        <nav className="container-page flex h-16 items-center justify-between md:h-[4.25rem]">
          <a
            href="#home"
            className="text-[15px] font-bold tracking-tight text-[var(--color-text)]"
          >
            Christian Maiolo
          </a>

          <ul className="hidden items-center gap-5 lg:flex">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm font-medium text-[var(--color-muted)] transition-colors hover:text-[var(--color-text)]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <div className="hidden items-center gap-3 lg:flex">
              <Button
                href="/cv/christian-maiolo-cv.pdf"
                download
                variant="secondary"
                size="sm"
              >
                <Download className="h-4 w-4" />
                Scarica CV
              </Button>
            </div>

            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text)] lg:hidden"
              aria-label={open ? 'Chiudi menu' : 'Apri menu'}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open ? (
          <>
            <motion.button
              type="button"
              aria-label="Chiudi menu"
              className="fixed inset-0 z-[55] bg-black/30 lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setOpen(false)}
            />

            <motion.aside
              className="fixed inset-y-0 right-0 z-[60] flex w-[min(18.5rem,86vw)] flex-col border-l border-[var(--color-border)] bg-[var(--color-bg)] shadow-[-12px_0_40px_rgba(17,17,17,0.1)] lg:hidden"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex h-16 items-center justify-between border-b border-[var(--color-border)] px-5">
                <p className="text-sm font-semibold tracking-tight text-[var(--color-text)]">
                  Menu
                </p>
                <button
                  type="button"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text)]"
                  aria-label="Chiudi menu"
                  onClick={() => setOpen(false)}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <ul className="flex flex-1 flex-col gap-1 overflow-y-auto px-3 py-4">
                {links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="block rounded-[var(--radius-sm)] px-3 py-3 text-sm font-medium text-[var(--color-text)] hover:bg-[var(--color-surface-soft)]"
                      onClick={() => setOpen(false)}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>

              <div className="border-t border-[var(--color-border)] p-4">
                <Button
                  href="/cv/christian-maiolo-cv.pdf"
                  download
                  variant="primary"
                  className="w-full"
                >
                  <Download className="h-4 w-4" />
                  Scarica CV
                </Button>
              </div>
            </motion.aside>
          </>
        ) : null}
      </AnimatePresence>
    </>
  )
}
