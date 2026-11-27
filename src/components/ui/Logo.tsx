import { Link } from 'react-router-dom'
import { cn } from '@/lib/cn'

export function Logo({
  tone = 'dark',
  className,
  onClick,
}: {
  tone?: 'dark' | 'light'
  className?: string
  onClick?: () => void
}) {
  return (
    <Link
      to="/"
      aria-label="Vértice Motors — ir para o início"
      onClick={onClick}
      className={cn('group inline-flex items-center gap-3', className)}
    >
      <svg
        viewBox="0 0 40 40"
        aria-hidden="true"
        className={cn(
          'h-8 w-8 shrink-0 transition-transform duration-500 group-hover:-translate-y-0.5',
          tone === 'light' ? 'text-bone' : 'text-ink',
        )}
        fill="none"
      >
        <path
          d="M5 11 20 34 35 11"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="square"
        />
        <circle cx="20" cy="7.5" r="2.6" fill="var(--color-accent)" />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            'text-[14px] font-extrabold tracking-[0.24em]',
            tone === 'light' ? 'text-bone' : 'text-ink',
          )}
        >
          VÉRTICE
        </span>
        <span
          className={cn(
            'mt-1.5 hidden font-mono text-[7.5px] tracking-[0.24em] whitespace-nowrap uppercase sm:block',
            tone === 'light' ? 'text-bone/45' : 'text-muted',
          )}
        >
          Motors · São Paulo
        </span>
      </span>
    </Link>
  )
}
