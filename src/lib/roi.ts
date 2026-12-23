import { roi } from '../content'

export interface RoiInput { tasks: number; minutes: number; rate: number }

export function calculate({ tasks, minutes, rate }: RoiInput) {
  const hoursPerYear = (tasks * minutes * roi.workingWeeks * roi.automatedShare) / 60
  const moneyPerYear = hoursPerYear * rate
  return {
    hoursPerYear,
    hoursPerMonth: hoursPerYear / 12,
    moneyPerYear,
    cumulative: Array.from({ length: 12 }, (_, i) => (moneyPerYear * (i + 1)) / 12),
  }
}

export const clamp = (value: number, min: number, max: number) =>
  Number.isFinite(value) ? Math.min(max, Math.max(min, value)) : min

const whole = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 })
const cash = new Intl.NumberFormat('en-US', { style: 'currency', currency: roi.currency, maximumFractionDigits: 0 })
export const formatNumber = (n: number) => whole.format(n)
export const formatMoney = (n: number) => cash.format(n)

/** The next round number (1, 2 or 5 times a power of ten), so the axis holds still while a slider moves. */
export function niceCeiling(value: number): number {
  if (value <= 0) return 1
  const power = 10 ** Math.floor(Math.log10(value))
  return ([1, 2, 5, 10].find((n) => n * power >= value) ?? 10) * power
}
