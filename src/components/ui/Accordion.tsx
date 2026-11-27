import { useId, useState, type ReactNode } from 'react'
import { Plus } from 'lucide-react'
import { cn } from '@/lib/cn'

export interface AccordionItemData {
  question: string
  answer: ReactNode
}

export function Accordion({
  items,
  defaultOpenIndex = null,
  tone = 'dark',
  className,
}: {
  items: AccordionItemData[]
  defaultOpenIndex?: number | null
  tone?: 'dark' | 'light'
  className?: string
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(defaultOpenIndex)
  const baseId = useId().replace(/:/g, '')

  return (
    <div className={cn('divide-y', tone === 'light' ? 'divide-bone/15' : 'divide-line', className)}>
      {items.map((item, index) => {
        const isOpen = openIndex === index
        const buttonId = `${baseId}-trigger-${index}`
        const panelId = `${baseId}-panel-${index}`

        return (
          <div key={item.question}>
            <h3>
              <button
                type="button"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className={cn(
                  'flex w-full items-start justify-between gap-6 py-6 text-left transition-colors',
                  tone === 'light' ? 'text-bone hover:text-accent' : 'text-ink hover:text-accent',
                )}
              >
                <span className="text-[16px] leading-snug font-medium">{item.question}</span>
                <span
                  className={cn(
                    'mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center border transition-transform duration-300',
                    tone === 'light' ? 'border-bone/20' : 'border-line',
                    isOpen && 'rotate-45 border-accent text-accent',
                  )}
                  aria-hidden="true"
                >
                  <Plus className="h-3.5 w-3.5" />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className="accordion-panel"
              data-open={isOpen}
            >
              <div>
                <div
                  className={cn(
                    'max-w-2xl pr-10 pb-7 text-[14px] leading-relaxed',
                    tone === 'light' ? 'text-bone/60' : 'text-muted',
                  )}
                >
                  {item.answer}
                </div>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
