import { useState, type FormEvent } from 'react'
import { ArrowUpRight, CalendarDays, Check } from 'lucide-react'
import type { Vehicle } from '@/types/vehicle'
import { buildTestDriveMessage, buildWhatsAppUrl } from '@/lib/whatsapp'
import { formatPrice } from '@/lib/format'
import { useToast } from '@/context/ToastContext'
import { Dialog } from '@/components/ui/Dialog'
import { Button } from '@/components/ui/Button'
import { SelectField, TextAreaField, TextField } from '@/components/ui/FormField'
import { SmartImage } from '@/components/ui/SmartImage'

interface TestDriveForm {
  name: string
  phone: string
  date: string
  time: string
  notes: string
}

const EMPTY_FORM: TestDriveForm = {
  name: '',
  phone: '',
  date: '',
  time: '',
  notes: '',
}

const TIMES = [
  { value: '09:00', label: '09h00' },
  { value: '10:30', label: '10h30' },
  { value: '14:00', label: '14h00' },
  { value: '15:30', label: '15h30' },
  { value: '17:00', label: '17h00' },
]

function getMinimumDate(): string {
  const date = new Date()
  date.setDate(date.getDate() + 1)
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${date.getFullYear()}-${month}-${day}`
}

export function TestDriveDialog({
  vehicle,
  open,
  onClose,
}: {
  vehicle: Vehicle | null
  open: boolean
  onClose: () => void
}) {
  const [form, setForm] = useState<TestDriveForm>(EMPTY_FORM)
  const [errors, setErrors] = useState<Partial<Record<keyof TestDriveForm, string>>>({})
  const { toast } = useToast()

  if (!vehicle) return null

  const handleClose = () => {
    setErrors({})
    onClose()
  }

  const image = vehicle.images[0]
  const minDate = getMinimumDate()

  const update = (key: keyof TestDriveForm, value: string) => {
    setForm((previous) => ({ ...previous, [key]: value }))
    setErrors((previous) => ({ ...previous, [key]: undefined }))
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors: Partial<Record<keyof TestDriveForm, string>> = {}

    if (form.name.trim().length < 3) nextErrors.name = 'Informe seu nome completo.'
    if (form.phone.replace(/\D/g, '').length < 10) nextErrors.phone = 'Informe um telefone com DDD.'
    if (!form.date) nextErrors.date = 'Escolha uma data.'
    if (!form.time) nextErrors.time = 'Escolha um horário.'

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    const url = buildWhatsAppUrl(
      buildTestDriveMessage(vehicle, {
        name: form.name.trim(),
        phone: form.phone.trim(),
        date: form.date.split('-').reverse().join('/'),
        time: form.time,
        notes: form.notes.trim() || undefined,
      }),
    )

    window.open(url, '_blank', 'noopener,noreferrer')
    toast('Pedido de test drive aberto no WhatsApp. Até logo.', 'success')
    setForm(EMPTY_FORM)
    onClose()
  }

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      variant="center"
      labelledBy="test-drive-title"
      className="bg-bone"
    >
      <div className="max-h-[calc(100dvh-2rem)] overflow-y-auto">
        <div className="relative border-b border-line bg-ink px-6 py-6 pr-16 text-bone sm:px-8">
          {image ? (
            <SmartImage
              base={image.base}
              alt=""
              className="absolute inset-0 h-full w-full opacity-20"
              sizes="540px"
            />
          ) : null}
          <div className="relative">
            <p className="label text-bone/45">Agendamento</p>
            <h2
              id="test-drive-title"
              className="mt-3 text-[28px] leading-tight font-semibold tracking-[-0.035em]"
            >
              Test drive sem pressa.
            </h2>
            <p className="mt-2 text-[12px] text-bone/55">
              {vehicle.brand} {vehicle.model} · {vehicle.year} · {formatPrice(vehicle.price)}
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} noValidate className="p-6 sm:p-8">
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField
              label="Nome completo"
              required
              autoComplete="name"
              value={form.name}
              onChange={(event) => update('name', event.target.value)}
              error={errors.name}
              className="sm:col-span-2"
              placeholder="Como podemos chamar você?"
            />
            <TextField
              label="WhatsApp"
              required
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              value={form.phone}
              onChange={(event) => update('phone', event.target.value)}
              error={errors.phone}
              placeholder="(11) 99999-9999"
            />
            <TextField
              label="Data"
              required
              type="date"
              min={minDate}
              value={form.date}
              onChange={(event) => update('date', event.target.value)}
              error={errors.date}
            />
            <SelectField
              label="Horário"
              required
              placeholder="Escolha"
              value={form.time}
              onChange={(event) => update('time', event.target.value)}
              options={TIMES}
              error={errors.time}
            />
            <div className="hidden sm:block" aria-hidden="true" />
            <TextAreaField
              label="Observação"
              value={form.notes}
              onChange={(event) => update('notes', event.target.value)}
              placeholder="Quer levar alguém, tirar dúvidas sobre financiamento ou troca?"
              rows={3}
              className="sm:col-span-2"
            />
          </div>

          <div className="mt-6 flex flex-col gap-3 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="flex items-start gap-2 text-[10.5px] leading-relaxed text-muted">
              <CalendarDays
                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent"
                aria-hidden="true"
              />
              Confirmamos a disponibilidade pelo WhatsApp antes da visita.
            </p>
            <Button type="submit" variant="accent" className="shrink-0">
              Solicitar horário
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>

          <p className="mt-3 flex items-center gap-1.5 text-[10px] text-muted">
            <Check className="h-3 w-3 text-moss" aria-hidden="true" />
            Sem cadastro, sem ligação insistente.
          </p>
        </form>
      </div>
    </Dialog>
  )
}
