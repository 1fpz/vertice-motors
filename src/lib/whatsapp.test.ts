import { describe, expect, it } from 'vitest'
import {
  buildFinancingMessage,
  buildTestDriveMessage,
  buildVehicleMessage,
  buildWhatsAppUrl,
} from './whatsapp'
import { vehicles } from '@/data/vehicles'

const vehicle = vehicles[0]!

describe('buildWhatsAppUrl', () => {
  it('remove caracteres não numéricos do telefone', () => {
    const url = buildWhatsAppUrl('Olá', '+55 (11) 99999-9999')
    expect(url.startsWith('https://wa.me/5511999999999?text=')).toBe(true)
  })

  it('codifica a mensagem, incluindo quebras de linha e acentos', () => {
    const url = buildWhatsAppUrl('Olá!\nTudo bem?')
    expect(url).toContain(encodeURIComponent('Olá!\nTudo bem?'))
    expect(url).not.toContain('\n')
  })
})

describe('mensagens', () => {
  it('inclui a referência do veículo', () => {
    const message = buildVehicleMessage(vehicle)
    expect(message).toContain(vehicle.slug)
    expect(message).toContain(vehicle.brand)
    expect(message).toContain(vehicle.model)
  })

  it('inclui os dados do test drive', () => {
    const message = buildTestDriveMessage(vehicle, {
      name: 'Ana Souza',
      phone: '(11) 98888-7777',
      date: '12/12/2026',
      time: '10:30',
      notes: 'Quero levar meu filho.',
    })
    expect(message).toContain('Ana Souza')
    expect(message).toContain('12/12/2026')
    expect(message).toContain('10:30')
    expect(message).toContain('Quero levar meu filho.')
  })

  it('omite observações vazias no test drive', () => {
    const message = buildTestDriveMessage(vehicle, {
      name: 'Ana Souza',
      phone: '(11) 98888-7777',
      date: '12/12/2026',
      time: '10:30',
    })
    expect(message).not.toContain('Observação')
  })

  it('inclui todos os dados da simulação', () => {
    const message = buildFinancingMessage({
      vehicleName: 'Audi RS7 2024',
      price: 'R$ 1.149.000',
      downPayment: 'R$ 344.700',
      months: 48,
      monthlyPayment: 'R$ 24.083',
    })
    expect(message).toContain('Audi RS7 2024')
    expect(message).toContain('48 meses')
    expect(message).toContain('R$ 24.083')
  })
})
