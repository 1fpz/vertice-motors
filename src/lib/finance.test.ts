import { describe, expect, it } from 'vitest'
import {
  FINANCE_TERMS,
  MONTHLY_RATES,
  buildAmortizationSchedule,
  calculateFinancing,
  getDownPaymentBounds,
} from './finance'

describe('getDownPaymentBounds', () => {
  it('calcula os limites de 20% a 80%', () => {
    expect(getDownPaymentBounds(1_000_000)).toEqual({
      min: 200_000,
      max: 800_000,
      suggested: 300_000,
    })
  })

  it('protege valores negativos', () => {
    expect(getDownPaymentBounds(-500)).toEqual({ min: 0, max: 0, suggested: 0 })
  })
})

describe('calculateFinancing', () => {
  it('calcula a parcela pela Tabela Price', () => {
    const result = calculateFinancing({
      price: 1_000_000,
      downPayment: 300_000,
      months: 48,
    })

    expect(result.financedAmount).toBe(700_000)
    expect(result.monthlyRate).toBe(MONTHLY_RATES[48])
    expect(result.monthlyPayment).toBeCloseTo(20_959.64, 1)
    expect(result.total).toBeCloseTo(result.monthlyPayment * 48 + 300_000, 1)
    expect(result.totalInterest).toBeGreaterThan(0)
  })

  it('respeita a entrada mínima e máxima', () => {
    const low = calculateFinancing({ price: 500_000, downPayment: 0, months: 36 })
    const high = calculateFinancing({ price: 500_000, downPayment: 900_000, months: 36 })

    expect(low.downPayment).toBe(100_000)
    expect(high.downPayment).toBe(400_000)
    expect(high.financedAmount).toBe(100_000)
  })

  it('assume 48 meses quando o prazo é inválido', () => {
    const result = calculateFinancing({ price: 500_000, downPayment: 150_000, months: 37 })
    expect(result.months).toBe(48)
  })

  it('mantém todos os prazos disponíveis', () => {
    for (const term of FINANCE_TERMS) {
      const result = calculateFinancing({ price: 800_000, downPayment: 240_000, months: term })
      expect(result.months).toBe(term)
      expect(result.monthlyPayment).toBeGreaterThan(0)
    }
  })
})

describe('buildAmortizationSchedule', () => {
  it('zera o saldo devedor na última parcela', () => {
    const result = calculateFinancing({
      price: 1_000_000,
      downPayment: 300_000,
      months: 36,
    })
    const schedule = buildAmortizationSchedule(result)

    expect(schedule).toHaveLength(36)
    expect(schedule[0]?.installment).toBe(1)
    expect(schedule.at(-1)?.balance).toBe(0)
    expect(schedule.at(-1)?.payment).toBeGreaterThan(0)
  })

  it('respeita o limite de linhas', () => {
    const result = calculateFinancing({ price: 900_000, downPayment: 270_000, months: 60 })
    expect(buildAmortizationSchedule(result, 6)).toHaveLength(6)
  })
})
