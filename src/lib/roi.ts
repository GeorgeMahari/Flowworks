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
