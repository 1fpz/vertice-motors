import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

type BadgeTone = 'default' | 'accent' | 'dark'

const tones: Record<BadgeTone, string> = {
  default: 'bg-bone/95 text-ink backdrop-blur-sm',
  accent: 'bg-accent text-white',
  dark: 'bg-ink text-bone',
}

export function Badge({
  children,
  tone = 'default',
  className,
}: {
  children: ReactNode
  tone?: BadgeTone
  className?: string
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-1.5 font-mono text-[9px] leading-none font-medium tracking-[0.14em] uppercase',
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  )
}
