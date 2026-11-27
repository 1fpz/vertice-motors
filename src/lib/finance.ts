export const FINANCE_TERMS = [12, 24, 36, 48, 60] as const
export type FinanceTerm = (typeof FINANCE_TERMS)[number]

export const MONTHLY_RATES: Record<FinanceTerm, number> = {
  12: 0.0129,
  24: 0.0139,
  36: 0.0149,
  48: 0.0159,
  60: 0.0169,
}

export const MIN_DOWN_PAYMENT_RATE = 0.2
export const MAX_DOWN_PAYMENT_RATE = 0.8
export const SUGGESTED_DOWN_PAYMENT_RATE = 0.3

export interface FinancingInput {
  price: number
  downPayment: number
  months: number
}

export interface FinancingResult {
  price: number
  downPayment: number
  downPaymentPercent: number
  financedAmount: number
  months: FinanceTerm
  monthlyRate: number
  monthlyPayment: number
  total: number
  totalInterest: number
}

export interface AmortizationRow {
  installment: number
  payment: number
  interest: number
  principal: number
  balance: number
}

export function isFinanceTerm(value: number): value is FinanceTerm {
  return (FINANCE_TERMS as readonly number[]).includes(value)
}

function roundCurrency(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100
}

export function getDownPaymentBounds(price: number): {
  min: number
  max: number
  suggested: number
} {
  const safePrice = Math.max(0, price)
  return {
    min: Math.round(safePrice * MIN_DOWN_PAYMENT_RATE),
    max: Math.round(safePrice * MAX_DOWN_PAYMENT_RATE),
    suggested: Math.round(safePrice * SUGGESTED_DOWN_PAYMENT_RATE),
  }
}

export function calculateFinancing({
  price,
  downPayment,
  months,
}: FinancingInput): FinancingResult {
  const safePrice = Math.max(0, price)
  const term = isFinanceTerm(months) ? months : 48
  const rate = MONTHLY_RATES[term]
  const bounds = getDownPaymentBounds(safePrice)

  const safeDownPayment =
    safePrice === 0 ? 0 : Math.min(Math.max(downPayment, bounds.min), bounds.max)
  const financedAmount = Math.max(0, safePrice - safeDownPayment)

  const monthlyPayment =
    financedAmount === 0 || rate === 0
      ? financedAmount / term
      : (financedAmount * rate) / (1 - Math.pow(1 + rate, -term))

  const roundedMonthly = roundCurrency(monthlyPayment)
  const total = roundCurrency(roundedMonthly * term + safeDownPayment)

  return {
    price: safePrice,
    downPayment: safeDownPayment,
    downPaymentPercent: safePrice === 0 ? 0 : safeDownPayment / safePrice,
    financedAmount,
    months: term,
    monthlyRate: rate,
    monthlyPayment: roundedMonthly,
    total,
    totalInterest: roundCurrency(total - safePrice),
  }
}

export function buildAmortizationSchedule(
  result: FinancingResult,
  limit?: number,
): AmortizationRow[] {
  const rows: AmortizationRow[] = []
  let balance = result.financedAmount

  for (let installment = 1; installment <= result.months; installment += 1) {
    const interest = roundCurrency(balance * result.monthlyRate)
    const isLast = installment === result.months
    const payment = isLast ? roundCurrency(balance + interest) : result.monthlyPayment
    const principal = roundCurrency(payment - interest)

    balance = roundCurrency(Math.max(0, balance - principal))
    rows.push({ installment, payment, interest, principal, balance })
  }

  return typeof limit === 'number' ? rows.slice(0, limit) : rows
}
