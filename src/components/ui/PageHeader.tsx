import type { ReactNode } from 'react'
import { Container } from './Container'
import { SectionLabel } from './SectionHeading'
import { cn } from '@/lib/cn'

export function PageHeader({
  label,
  title,
  description,
  children,
  className,
}: {
  label: string
  title: ReactNode
  description?: ReactNode
  children?: ReactNode
  className?: string
}) {
  return (
    <section className={cn('border-b border-line pt-14 pb-12 lg:pt-20 lg:pb-16', className)}>
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <SectionLabel>{label}</SectionLabel>
            <h1 className="mt-5 text-display-sm">{title}</h1>
            {description ? (
              <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-muted">{description}</p>
            ) : null}
          </div>
          {children ? <div className="lg:col-span-4 lg:justify-self-end">{children}</div> : null}
        </div>
      </Container>
    </section>
  )
}
