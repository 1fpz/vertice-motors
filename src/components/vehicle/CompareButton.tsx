import { ArrowLeftRight } from 'lucide-react'
import { useCompare } from '@/context/CompareContext'
import { useToast } from '@/context/ToastContext'
import { cn } from '@/lib/cn'

export function CompareButton({
  vehicleId,
  appearance = 'icon',
  className,
}: {
  vehicleId: string
  appearance?: 'icon' | 'button'
  className?: string
}) {
  const { has, toggle } = useCompare()
  const { toast } = useToast()
  const active = has(vehicleId)

  const handleClick = () => {
    const result = toggle(vehicleId)
    if (result === 'full') {
      toast('Limite de 3 carros. Remova um para adicionar outro.', 'info')
      return
    }
    toast(
      result === 'added' ? 'Adicionado ao comparativo' : 'Removido do comparativo',
      result === 'added' ? 'success' : 'info',
    )
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-pressed={active}
      aria-label={active ? 'Remover do comparativo' : 'Adicionar ao comparativo'}
      className={cn(
        'inline-flex items-center justify-center gap-2 border transition-colors duration-200',
        appearance === 'icon'
          ? 'h-9 w-9 rounded-full border-transparent bg-bone/90 text-ink backdrop-blur-sm hover:bg-ink hover:text-bone'
          : 'h-12 w-full rounded-[2px] px-5 font-mono text-[10px] tracking-[0.14em] uppercase',
        active &&
          (appearance === 'icon'
            ? 'border-ink bg-ink text-bone hover:bg-accent'
            : 'border-ink bg-ink text-bone hover:border-accent hover:bg-accent'),
        className,
      )}
    >
      <ArrowLeftRight className="h-4 w-4" aria-hidden="true" />
      {appearance === 'button' ? <span>{active ? 'No comparativo' : 'Comparar'}</span> : null}
    </button>
  )
}
