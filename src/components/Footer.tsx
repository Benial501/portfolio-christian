import { Download, Mail, Phone } from 'lucide-react'
import { Button } from '@/components/Button'
import { GitHubIcon, LinkedInIcon } from '@/components/icons'

const socials = [
  {
    href: 'mailto:christian.sanmauro14@gmail.com',
    label: 'Email',
    icon: Mail,
  },
  {
    href: 'tel:+393923112440',
    label: 'Telefono',
    icon: Phone,
  },
  {
    href: 'https://github.com/Benial501',
    label: 'GitHub',
    icon: GitHubIcon,
    external: true,
  },
  {
    href: 'https://www.linkedin.com/in/christian-maiolo-4b2126428/',
    label: 'LinkedIn',
    icon: LinkedInIcon,
    external: true,
  },
]

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-[var(--color-border)] bg-[var(--color-surface)]">
      <div className="container-page flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm font-bold tracking-tight text-[var(--color-text)]">
            Christian Maiolo
          </p>
          <p className="mt-1 text-sm text-[var(--color-muted)]">
            Junior Web Developer
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Button
            href="/cv/christian-maiolo-cv.pdf"
            download
            variant="secondary"
            size="sm"
          >
            <Download className="h-4 w-4" />
            Scarica CV
          </Button>

          <ul className="flex items-center gap-3">
            {socials.map(({ href, label, icon: Icon, external }) => (
              <li key={label}>
                <a
                  href={href}
                  aria-label={label}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noopener noreferrer' : undefined}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-full)] border border-[var(--color-border)] text-[var(--color-muted)] transition-colors hover:border-[#d1d5db] hover:text-[var(--color-text)]"
                >
                  <Icon className="h-4 w-4" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-[var(--color-border)]">
        <div className="container-page flex flex-col gap-2 py-5 text-xs text-[var(--color-muted)] md:flex-row md:items-center md:justify-between">
          <p>© {year} Christian Maiolo. Tutti i diritti riservati.</p>
          <p>Max può modificare il sito</p>
          <a href="#home" className="hover:text-[var(--color-text)]">
            Torna su
          </a>
        </div>
      </div>
    </footer>
  )
}
