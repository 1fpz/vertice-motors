import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import type { Vehicle } from '@/types/vehicle'
import { calculateFinancing } from '@/lib/finance'
import { formatKm, formatPrice } from '@/lib/format'
import { SmartImage } from '@/components/ui/SmartImage'
import { Badge } from '@/components/ui/Badge'
import { FavoriteButton } from './FavoriteButton'
import { CompareButton } from './CompareButton'

function badgeTone(badge: Vehicle['badges'][number]): 'default' | 'accent' | 'dark' {
  if (badge === 'Destaque') return 'accent'
  if (badge === 'Coleção') return 'dark'
  return 'default'
}

export function VehicleCard({
  vehicle,
  priority = false,
}: {
  vehicle: Vehicle
  priority?: boolean
}) {
  const image = vehicle.images[0]
  const monthly = calculateFinancing({
    price: vehicle.price,
    downPayment: Math.round(vehicle.price * 0.3),
    months: 60,
  }).monthlyPayment

  return (
    <article className="group flex flex-col">
      <div className="relative">
        <Link
          to={`/estoque/${vehicle.slug}`}
          aria-label={`Ver detalhes do ${vehicle.brand} ${vehicle.model}`}
          className="block"
        >
          {image ? (
            <SmartImage
              base={image.base}
              alt={image.alt}
              ratio="4/3"
              priority={priority}
              className="card-media"
              sizes="(min-width: 1280px) 30vw, (min-width: 768px) 45vw, 100vw"
            />
          ) : null}
        </Link>

        <div className="pointer-events-none absolute top-3 left-3 flex max-w-[60%] flex-wrap gap-1.5">
          {vehicle.badges.slice(0, 2).map((badge) => (
            <Badge key={badge} tone={badgeTone(badge)}>
              {badge}
            </Badge>
          ))}
        </div>

        <div className="absolute top-3 right-3 flex gap-1.5">
          <FavoriteButton
            vehicleId={vehicle.id}
            vehicleName={`${vehicle.brand} ${vehicle.model}`}
          />
          <CompareButton
            vehicleId={vehicle.id}
            className="opacity-100 md:opacity-0 md:group-focus-within:opacity-100 md:group-hover:opacity-100"
          />
        </div>
      </div>

      <div className="flex flex-1 flex-col pt-4">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="label text-muted">{vehicle.brand}</p>
            <h3 className="mt-1.5 text-[20px] leading-tight font-semibold tracking-[-0.025em]">
              <Link to={`/estoque/${vehicle.slug}`} className="transition-colors hover:text-accent">
                {vehicle.model}
              </Link>
            </h3>
            <p className="mt-1 truncate text-[12px] text-muted">{vehicle.version}</p>
          </div>
          <ArrowUpRight
            className="mt-1 h-4 w-4 shrink-0 text-muted transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
            aria-hidden="true"
          />
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[9px] tracking-[0.1em] text-muted uppercase">
          <span>{vehicle.year}</span>
          <span className="text-line" aria-hidden="true">
            /
          </span>
          <span>{formatKm(vehicle.km)}</span>
          <span className="text-line" aria-hidden="true">
            /
          </span>
          <span className="truncate">{vehicle.transmission}</span>
        </div>

        <div className="mt-5 flex items-end justify-between gap-3 border-t border-line pt-4">
          <div>
            <p className="font-mono text-[8px] tracking-[0.16em] text-muted uppercase">À vista</p>
            <p className="mt-1 font-mono text-[16px] font-medium tracking-[-0.03em] text-ink">
              {formatPrice(vehicle.price)}
            </p>
          </div>
          <p className="text-right text-[10px] leading-snug text-muted">
            <span className="text-ink">{formatPrice(monthly)}/mês</span>
            <br />
            em até 60x
          </p>
        </div>
      </div>
    </article>
  )
}

export function VehicleListRow({ vehicle }: { vehicle: Vehicle }) {
  const image = vehicle.images[0]

  return (
    <Link
      to={`/estoque/${vehicle.slug}`}
      className="group flex items-center gap-4 border-t border-line py-4 first:border-t-0 first:pt-0"
    >
      {image ? (
        <SmartImage
          base={image.base}
          alt={image.alt}
          ratio="4/3"
          className="w-28 shrink-0 sm:w-32"
          sizes="128px"
        />
      ) : null}
      <div className="min-w-0 flex-1">
        <p className="label text-muted">{vehicle.brand}</p>
        <h3 className="mt-1 truncate text-[17px] leading-tight font-semibold tracking-[-0.02em] transition-colors group-hover:text-accent">
          {vehicle.model}
        </h3>
        <p className="mt-1 text-[11px] text-muted">
          {vehicle.year} · {formatKm(vehicle.km)}
        </p>
        <p className="mt-2 font-mono text-[12.5px] text-ink">{formatPrice(vehicle.price)}</p>
      </div>
      <ArrowUpRight
        className="h-4 w-4 shrink-0 text-muted transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
        aria-hidden="true"
      />
    </Link>
  )
}
