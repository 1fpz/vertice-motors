import { SITE } from '@/config/site'
import type { Vehicle } from '@/types/vehicle'
import { formatKm, formatPrice } from './format'

export const WHATSAPP_INTRO =
  'Olá! Vim pelo site da Vértice Motors e gostaria de falar com um consultor.'

export function buildWhatsAppUrl(message: string, phone: string = SITE.whatsappNumber): string {
  const digits = phone.replace(/\D/g, '')
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`
}

export function buildVehicleMessage(vehicle: Vehicle): string {
  return [
    `Olá! Tenho interesse no ${vehicle.brand} ${vehicle.model} ${vehicle.version} (${vehicle.year}) do acervo.`,
    `Referência: ${vehicle.slug}`,
    `Valor anunciado: ${formatPrice(vehicle.price)} · ${formatKm(vehicle.km)}`,
    'Pode me contar mais sobre a procedência e as condições de negociação?',
  ].join('\n')
}

export function buildTestDriveMessage(
  vehicle: Vehicle,
  data: { name: string; phone: string; date: string; time: string; notes?: string },
): string {
  return [
    `Olá! Gostaria de agendar um test drive do ${vehicle.brand} ${vehicle.model} (${vehicle.year}).`,
    '',
    `Nome: ${data.name}`,
    `Telefone: ${data.phone}`,
    `Data pretendida: ${data.date}`,
    `Horário: ${data.time}`,
    data.notes ? `Observação: ${data.notes}` : '',
    '',
    `Referência: ${vehicle.slug}`,
  ]
    .filter(Boolean)
    .join('\n')
}

export function buildFinancingMessage(input: {
  vehicleName: string
  price: string
  downPayment: string
  months: number
  monthlyPayment: string
}): string {
  return [
    `Olá! Fiz uma simulação no site para o ${input.vehicleName}.`,
    `Valor do veículo: ${input.price}`,
    `Entrada: ${input.downPayment}`,
    `Prazo: ${input.months} meses`,
    `Parcela estimada: ${input.monthlyPayment}`,
    'Gostaria de receber uma proposta oficial.',
  ].join('\n')
}

export function openWhatsApp(message: string): void {
  const url = buildWhatsAppUrl(message)
  window.open(url, '_blank', 'noopener,noreferrer')
}
