import { Heart } from 'lucide-react'
import { useFavorites } from '@/context/FavoritesContext'
import { useToast } from '@/context/ToastContext'
import { cn } from '@/lib/cn'

export function FavoriteButton({
  vehicleId,
  vehicleName,
  appearance = 'icon',
  className,
}: {
  vehicleId: string
  vehicleName?: string
  appearance?: 'icon' | 'button'
  className?: string
}) {
  const { has, toggle } = useFavorites()
  const { toast } = useToast()
  const active = has(vehicleId)

  const handleClick = () => {
    toggle(vehicleId)
    toast(
      active
        ? `${vehicleName ?? 'Carro'} removido dos favoritos`
        : `${vehicleName ?? 'Carro'} salvo nos favoritos`,
      active ? 'info' : 'success',
    )
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-pressed={active}
      aria-label={active ? 'Remover dos favoritos' : 'Salvar nos favoritos'}
      className={cn(
        'inline-flex items-center justify-center gap-2 border transition-colors duration-200',
        appearance === 'icon'
          ? 'h-9 w-9 rounded-full border-transparent bg-bone/90 text-ink backdrop-blur-sm hover:bg-ink hover:text-bone'
          : 'h-12 w-full rounded-[2px] px-5 font-mono text-[10px] tracking-[0.14em] uppercase',
        active &&
          (appearance === 'icon'
            ? 'border-accent bg-accent text-white hover:bg-accent-deep'
            : 'border-accent bg-accent-soft text-accent-deep hover:border-accent-deep'),
        className,
      )}
    >
      <Heart className={cn('h-4 w-4', active && 'fill-current')} aria-hidden="true" />
      {appearance === 'button' ? (
        <>
          <span className="hidden sm:inline">
            {active ? 'Salvo nos favoritos' : 'Salvar nos favoritos'}
          </span>
          <span className="sm:hidden">{active ? 'Favoritado' : 'Favoritar'}</span>
        </>
      ) : null}
    </button>
  )
}
