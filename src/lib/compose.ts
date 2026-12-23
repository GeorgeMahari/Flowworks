import { intents, simulator } from '../content'
import type { Classification } from './classify'

export interface FormValues { name: string; company: string; message: string }

export interface Results {
  form: FormValues
  classification: Classification
  review: boolean
  crm: { name: string; company: string; status: string; owner: string }
  email: { subject: string; body: string }
  chat: string
  followUp: { title: string; date: Date }
}

/** One pass, so braces typed by a visitor are never treated as placeholders. */
export const fill = (template: string, values: Record<string, string | number>) =>
  template.replace(/\{(\w+)\}/g, (whole, key: string) => (Object.hasOwn(values, key) ? String(values[key]) : whole))

export function addWorkingDays(from: Date, days: number): Date {
  const date = new Date(from.getFullYear(), from.getMonth(), from.getDate())
  for (let left = days; left > 0;) {
    date.setDate(date.getDate() + 1)
    if (date.getDay() !== 0 && date.getDay() !== 6) left--
  }
  return date
}

/** Monday to Friday of the week a date falls in. */
export function workWeek(date: Date): Date[] {
  const fromMonday = (date.getDay() + 6) % 7
  return Array.from({ length: 5 }, (_, i) => new Date(date.getFullYear(), date.getMonth(), date.getDate() - fromMonday + i))
}

const dayName = new Intl.DateTimeFormat('en-US', { weekday: 'long' })

export function compose(form: FormValues, classification: Classification, now: Date): Results {
  const name = form.name.trim()
  const company = form.company.trim()
  const intent = intents[classification.intent]
  const date = addWorkingDays(now, intent.inDays)
  const values = {
    name,
    first: name.split(/\s+/)[0] ?? name,
    company: company || simulator.noCompany,
    day: dayName.format(date),
    time: simulator.followUpTime,
  }
  return {
    form: { name, company, message: form.message.trim() },
    classification,
    review: classification.intent === 'unclear',
    crm: { name, company: company || '–', status: intent.status, owner: intent.owner },
    email: { subject: intent.subject, body: fill(intent.body, values) },
    chat: fill(intent.chat, values),
    followUp: { title: fill(intent.followUp, values), date },
  }
}
