import { motion } from 'framer-motion'
import profilePhoto from '@/assets/profile/christian-maiolo.png'

interface ProfileImageProps {
  /** Path to your photo — replace the default easily */
  src?: string
  alt?: string
  size?: 'md' | 'lg'
  className?: string
}

const sizes = {
  md: 'h-56 w-56 md:h-64 md:w-64',
  lg: 'h-64 w-64 md:h-80 md:w-80',
}

export function ProfileImage({
  src = profilePhoto,
  alt = 'Foto profilo di Christian Maiolo',
  size = 'lg',
  className = '',
}: ProfileImageProps) {
  return (
    <motion.div
      className={[
        'relative mx-auto shrink-0',
        sizes[size],
        className,
      ].join(' ')}
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.7, ease: 'easeOut', delay: 0.15 }}
    >
      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/70 to-white/10 blur-sm" />
      <div className="glass relative h-full w-full overflow-hidden rounded-full border border-[var(--color-border)] shadow-[var(--shadow-soft)]">
        <img
          src={src}
          alt={alt}
          className="h-full w-full object-cover object-[center_20%]"
          width={320}
          height={320}
          loading="eager"
          decoding="async"
        />
      </div>
      <div className="pointer-events-none absolute -inset-3 -z-10 rounded-full bg-[var(--color-accent)]/8 blur-2xl" />
    </motion.div>
  )
}
