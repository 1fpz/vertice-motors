import { useId, useState, type CSSProperties } from 'react'
import { ArrowUpRight } from 'lucide-react'
import type { Vehicle } from '@/types/vehicle'
import {
  FINANCE_TERMS,
  calculateFinancing,
  getDownPaymentBounds,
  type FinanceTerm,
} from '@/lib/finance'
import { formatPrice, formatRate } from '@/lib/format'
import { buildFinancingMessage, buildWhatsAppUrl } from '@/lib/whatsapp'
import { ExternalButtonLink } from '@/components/ui/Button'
import { SelectField } from '@/components/ui/FormField'
import { cn } from '@/lib/cn'

export function FinanceMini({
  vehicles,
  initialVehicleId,
  lockVehicle = false,
  className,
}: {
  vehicles: Vehicle[]
  initialVehicleId?: string
  lockVehicle?: boolean
  className?: string
}) {
  const initial = vehicles.find((vehicle) => vehicle.id === initialVehicleId) ?? vehicles[0]
  const [selectedId, setSelectedId] = useState(initial?.id ?? '')
  const [months, setMonths] = useState<FinanceTerm>(48)
  const [downPayment, setDownPayment] = useState(() => Math.round((initial?.price ?? 0) * 0.3))
  const sliderId = useId()

  const selected = vehicles.find((vehicle) => vehicle.id === selectedId) ?? initial
  const price = selected?.price ?? 0
  const bounds = getDownPaymentBounds(price)
  const result = calculateFinancing({ price, downPayment, months })

  const progress =
    bounds.max > bounds.min
      ? Math.min(100, Math.max(0, ((downPayment - bounds.min) / (bounds.max - bounds.min)) * 100))
      : 0

  const handleVehicleChange = (value: string) => {
    const next = vehicles.find((vehicle) => vehicle.id === value)
    setSelectedId(value)
    if (next) setDownPayment(Math.round(next.price * 0.3))
  }

  if (!selected) return null

  const message = buildFinancingMessage({
    vehicleName: `${selected.brand} ${selected.model} ${selected.year}`,
    price: formatPrice(selected.price),
    downPayment: formatPrice(result.downPayment),
    months,
    monthlyPayment: formatPrice(result.monthlyPayment),
  })

  return (
    <div className={cn('border border-line bg-bone p-5 sm:p-6', className)}>
      <div className="flex items-center justify-between gap-4">
        <p className="label text-muted">Simulação rápida</p>
        <p className="font-mono text-[9px] tracking-[0.12em] text-muted uppercase">
          {formatRate(result.monthlyRate)}
        </p>
      </div>

      {lockVehicle ? (
        <p className="mt-4 text-[13px] font-medium">
          {selected.brand} {selected.model} · {selected.year}
        </p>
      ) : (
        <SelectField
          label="Veículo"
          className="mt-4"
          value={selectedId}
          onChange={(event) => handleVehicleChange(event.target.value)}
          options={vehicles.map((vehicle) => ({
            value: vehicle.id,
            label: `${vehicle.brand} ${vehicle.model} · ${formatPrice(vehicle.price)}`,
          }))}
        />
      )}

      <div className="mt-5">
        <div className="flex items-end justify-between gap-4">
          <label htmlFor={sliderId} className="label text-muted">
            Entrada
          </label>
          <span className="font-mono text-[13px] tracking-[-0.02em]">
            {formatPrice(result.downPayment)}
          </span>
        </div>
        <input
          id={sliderId}
          type="range"
          min={bounds.min}
          max={bounds.max}
          step={5000}
          value={downPayment}
          onChange={(event) => setDownPayment(Number(event.target.value))}
          className="range mt-3"
          style={{ '--range-progress': `${progress}%` } as CSSProperties}
        />
        <div className="mt-1 flex items-center justify-between font-mono text-[8.5px] tracking-[0.08em] text-muted uppercase">
          <span>{formatPrice(bounds.min)}</span>
          <span>{Math.round(result.downPaymentPercent * 100)}% do valor</span>
          <span>{formatPrice(bounds.max)}</span>
        </div>
      </div>

      <div className="mt-5">
        <p className="label text-muted">Prazo</p>
        <div className="mt-2 grid grid-cols-5 gap-1.5">
          {FINANCE_TERMS.map((term) => (
            <button
              key={term}
              type="button"
              onClick={() => setMonths(term)}
              aria-pressed={months === term}
              className={cn(
                'h-9 border font-mono text-[10px] transition-colors',
                months === term
                  ? 'border-ink bg-ink text-bone'
                  : 'border-line text-muted hover:border-ink hover:text-ink',
              )}
            >
              {term}x
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 bg-ink p-4 text-bone">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[8px] tracking-[0.16em] text-bone/45 uppercase">
              Parcela estimada
            </p>
            <p className="mt-1.5 font-mono text-[26px] leading-none font-medium tracking-[-0.05em]">
              {formatPrice(result.monthlyPayment)}
              <span className="ml-1 text-[11px] font-normal text-bone/50">/mês</span>
            </p>
          </div>
          <p className="text-right text-[9.5px] leading-relaxed text-bone/45">
            {months} parcelas
            <br />
            {formatPrice(result.financedAmount)} financiados
          </p>
        </div>
        <ExternalButtonLink
          href={buildWhatsAppUrl(message)}
          variant="accent"
          size="sm"
          className="mt-4 w-full"
        >
          Receber proposta
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </ExternalButtonLink>
      </div>

      <p className="mt-3 text-[9.5px] leading-relaxed text-muted">
        Simulação pela Tabela Price, com entrada mínima de 20%. Valores sujeitos a aprovação de
        crédito e condições do banco.
      </p>
    </div>
  )
}
