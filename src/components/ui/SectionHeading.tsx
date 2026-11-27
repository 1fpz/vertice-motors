import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

export function SectionLabel({
  children,
  tone = 'dark',
  className,
}: {
  children: ReactNode
  tone?: 'dark' | 'light'
  className?: string
}) {
  return (
    <p
      className={cn(
        'flex items-center gap-3 label',
        tone === 'light' ? 'text-bone/55' : 'text-muted',
        className,
      )}
    >
      <span className="h-px w-8 shrink-0 bg-accent" aria-hidden="true" />
      {children}
    </p>
  )
}

interface SectionHeadingProps {
  label?: string
  title: ReactNode
  description?: ReactNode
  tone?: 'dark' | 'light'
  align?: 'left' | 'center'
  className?: string
  titleClassName?: string
}

export function SectionHeading({
  label,
  title,
  description,
  tone = 'dark',
  align = 'left',
  className,
  titleClassName,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'max-w-3xl',
        align === 'center' && 'mx-auto flex flex-col items-center text-center',
        className,
      )}
    >
      {label ? <SectionLabel tone={tone}>{label}</SectionLabel> : null}
      <h2
        className={cn('mt-5 text-h2', tone === 'light' ? 'text-bone' : 'text-ink', titleClassName)}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            'mt-5 max-w-2xl text-[15px] leading-relaxed',
            tone === 'light' ? 'text-bone/65' : 'text-muted',
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  )
}
