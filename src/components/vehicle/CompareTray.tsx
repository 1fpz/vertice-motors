import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeftRight, ArrowUpRight, Trash2 } from 'lucide-react'
import { getVehicleById } from '@/data/vehicles'
import { useCompare } from '@/context/CompareContext'
import { buildWhatsAppUrl } from '@/lib/whatsapp'
import { formatAcceleration, formatKm, formatPower, formatPrice } from '@/lib/format'
import type { Vehicle } from '@/types/vehicle'
import { Dialog } from '@/components/ui/Dialog'
import { SmartImage } from '@/components/ui/SmartImage'
import { ExternalButtonLink } from '@/components/ui/Button'

const comparisonRows: { label: string; value: (vehicle: Vehicle) => string }[] = [
  { label: 'Preço', value: (vehicle) => formatPrice(vehicle.price) },
  { label: 'Ano', value: (vehicle) => String(vehicle.year) },
  { label: 'Km', value: (vehicle) => formatKm(vehicle.km) },
  { label: 'Motor', value: (vehicle) => vehicle.engine },
  { label: 'Potência', value: (vehicle) => formatPower(vehicle.power) },
  { label: '0 a 100', value: (vehicle) => formatAcceleration(vehicle.acceleration) },
  { label: 'Câmbio', value: (vehicle) => vehicle.transmission },
  { label: 'Tração', value: (vehicle) => vehicle.drivetrain },
  { label: 'Carroceria', value: (vehicle) => vehicle.body },
  { label: 'Garantia', value: (vehicle) => vehicle.warranty },
]

function buildComparisonMessage(selected: Vehicle[]): string {
  return [
    'Olá! Estou comparando alguns carros do acervo:',
    ...selected.map(
      (vehicle) =>
        `• ${vehicle.brand} ${vehicle.model} ${vehicle.year} — ${formatPrice(vehicle.price)}`,
    ),
    'Pode me ajudar a escolher?',
  ].join('\n')
}

export function CompareTray() {
  const { ids, count, clear, remove } = useCompare()
  const [open, setOpen] = useState(false)

  const selected = ids
    .map((id) => getVehicleById(id))
    .filter((vehicle): vehicle is Vehicle => Boolean(vehicle))

  if (selected.length === 0) return null

  return (
    <>
      <div className="fixed inset-x-3 bottom-3 z-50 border border-line-dark bg-ink px-4 py-3 text-bone shadow-[0_20px_60px_rgb(18_18_16/0.35)] md:inset-x-auto md:bottom-5 md:left-1/2 md:w-[min(44rem,calc(100vw-2rem))] md:-translate-x-1/2">
        <div className="flex items-center gap-3">
          <div className="flex shrink-0 -space-x-2">
            {selected.map((vehicle) => {
              const image = vehicle.images[0]
              return image ? (
                <SmartImage
                  key={vehicle.id}
                  base={image.base}
                  alt=""
                  className="h-10 w-14 border border-ink"
                  sizes="56px"
                />
              ) : null
            })}
          </div>
          <div className="min-w-0">
            <p className="font-mono text-[8.5px] tracking-[0.16em] text-bone/45 uppercase">
              Comparativo
            </p>
            <p className="truncate text-[12px] text-bone">{count} de 3 selecionados</p>
          </div>
          <div className="ml-auto flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={clear}
              className="hidden px-2 font-mono text-[9px] tracking-[0.14em] text-bone/45 uppercase transition-colors hover:text-bone sm:block"
            >
              Limpar
            </button>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="inline-flex h-10 items-center gap-2 bg-accent px-4 font-mono text-[10px] font-medium tracking-[0.14em] text-white uppercase transition-colors hover:bg-bone hover:text-ink"
            >
              Comparar
              <ArrowLeftRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        variant="sheet"
        labelledBy="compare-title"
        className="bg-bone"
      >
        <div className="flex h-full flex-col bg-bone">
          <header className="shrink-0 border-b border-line p-6 pr-16">
            <p className="label text-muted">Comparativo</p>
            <h2 id="compare-title" className="mt-2 text-h3">
              Lado a lado, sem achismo.
            </h2>
            <p className="mt-2 text-[12px] text-muted">{selected.length} de 3 carros</p>
          </header>

          <div className="flex-1 overflow-y-auto p-6">
            <table className="w-full min-w-[30rem] border-collapse text-left">
              <thead>
                <tr>
                  <th className="w-20" />
                  {selected.map((vehicle) => {
                    const image = vehicle.images[0]
                    return (
                      <th key={vehicle.id} className="pb-4 pl-3 align-bottom">
                        <Link
                          to={`/estoque/${vehicle.slug}`}
                          onClick={() => setOpen(false)}
                          className="group block"
                        >
                          {image ? (
                            <SmartImage
                              base={image.base}
                              alt={image.alt}
                              ratio="4/3"
                              className="w-full"
                              sizes="(min-width: 768px) 160px, 30vw"
                            />
                          ) : null}
                          <span className="mt-2 block text-[12px] leading-tight font-semibold group-hover:text-accent">
                            {vehicle.brand} {vehicle.model}
                          </span>
                          <span className="mt-0.5 block font-mono text-[9px] tracking-[0.12em] text-muted uppercase">
                            {vehicle.year}
                          </span>
                        </Link>
                        <button
                          type="button"
                          onClick={() => remove(vehicle.id)}
                          className="mt-2 inline-flex items-center gap-1 font-mono text-[9px] tracking-[0.12em] text-muted uppercase transition-colors hover:text-accent"
                        >
                          <Trash2 className="h-3 w-3" aria-hidden="true" />
                          Remover
                        </button>
                      </th>
                    )
                  })}
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row) => (
                  <tr key={row.label} className="border-t border-line">
                    <th
                      scope="row"
                      className="py-3 pr-2 align-top font-mono text-[9px] font-medium tracking-[0.12em] text-muted uppercase"
                    >
                      {row.label}
                    </th>
                    {selected.map((vehicle) => (
                      <td
                        key={vehicle.id}
                        className="py-3 pl-3 align-top text-[11.5px] leading-snug text-ink"
                      >
                        {row.value(vehicle)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-5 text-[11px] leading-relaxed text-muted">
              Valores de referência. Condições de pagamento e disponibilidade confirmadas no
              atendimento.
            </p>
          </div>

          <footer className="shrink-0 border-t border-line p-6">
            <ExternalButtonLink
              href={buildWhatsAppUrl(buildComparisonMessage(selected))}
              variant="accent"
              className="w-full"
              onClick={() => setOpen(false)}
            >
              Falar sobre os {selected.length} carros
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </ExternalButtonLink>
            <p className="mt-3 text-center text-[11px] text-muted">
              A conversa não compromete nada.
            </p>
          </footer>
        </div>
      </Dialog>
    </>
  )
}
