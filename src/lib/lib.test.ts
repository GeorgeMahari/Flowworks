import { describe, expect, it } from 'vitest'
import { intents, roi, simulator, steps, type IntentId } from '../content'
import { classify } from './classify'
import { addWorkingDays, compose, fill, workWeek } from './compose'
import { calculate, clamp, niceCeiling } from './roi'
import { manualTotal, systemTotal } from './totals'
import { wirePath } from './wire'

const run = (message: string, now = new Date(2026, 5, 3)) =>
  compose({ name: 'Ana Pop', company: '', message }, classify(message), now)

describe('classify', () => {
  it.each<[string, IntentId]>([
    ['How much does it cost?', 'pricing'],
    ['My order arrived damaged and I want a refund', 'support'],
    ['Can I book an appointment?', 'booking'],
    ['We would like to become a reseller', 'partnership'],
    ['Hello there', 'unclear'],
    ['', 'unclear'],
  ])('%s -> %s', (message, intent) => expect(classify(message).intent).toBe(intent))

  it('sorts its own examples as labelled', () =>
    expect(simulator.examples.map((e) => classify(e.message).intent)).toEqual(['pricing', 'support', 'unclear']))
  it('matches whole words only', () => expect(classify('We celebrate a facebook pirate').intent).toBe('unclear'))
  it('treats a tie as unclear', () => expect(classify('price problem').intent).toBe('unclear'))
  it('understands curly apostrophes and reports exact positions', () => {
    const message = 'It doesn’t work'
    const { intent, matches } = classify(message)
    expect(intent).toBe('support')
    expect(matches.map((m) => message.slice(m.start, m.end))).toEqual(['doesn’t work'])
  })
  it('stays below full confidence and copes with long text', () =>
    expect(classify('price '.repeat(5000)).confidence).toBeLessThan(1))
})

describe('compose', () => {
  it('fills every template completely', () => {
    for (const intent of Object.keys(intents) as IntentId[]) {
      const r = compose({ name: 'Ana Pop', company: 'Pop SRL', message: 'x' }, { intent, confidence: 0.9, matches: [] }, new Date(2026, 5, 3))
      expect(r.email.body + r.chat + r.followUp.title).not.toMatch(/[{}]/)
      expect(r.email.body).toContain('Hi Ana,')
    }
  })
  it('sends unclear messages to review', () => expect(run('Hello').review).toBe(true))
  it('leaves visitor text alone', () => {
    const form = { name: '{company} $&', company: 'X', message: 'price' }
    expect(compose(form, classify('price'), new Date()).chat).toContain('{company} $& (X)')
  })
  it('keeps unknown placeholders', () => expect(fill('{a} {b}', { a: 1 })).toBe('1 {b}'))
})

describe('dates', () => {
  it('skips the weekend', () => {
    expect(addWorkingDays(new Date(2026, 5, 5, 18), 1)).toEqual(new Date(2026, 5, 8))
    expect(addWorkingDays(new Date(2026, 5, 6), 1)).toEqual(new Date(2026, 5, 8))
    expect(addWorkingDays(new Date(2026, 5, 4), 2)).toEqual(new Date(2026, 5, 8))
  })
  it('crosses the end of a year', () => expect(addWorkingDays(new Date(2026, 11, 31), 1)).toEqual(new Date(2027, 0, 1)))
  it('lists Monday to Friday around a date', () =>
    expect(workWeek(new Date(2026, 5, 3)).map((d) => d.getDate())).toEqual([1, 2, 3, 4, 5]))
  it('never books over an existing meeting', () => {
    const row = Number(simulator.followUpTime.slice(0, 2)) - 9
    expect(simulator.meetings.flat().filter((m) => m.row === row)).toEqual([])
  })
})

describe('numbers', () => {
  it('adds the steps up', () => {
    expect(systemTotal()).toBe(4.2)
    expect(manualTotal()).toBe(12)
    expect(steps.reduce((s, x) => s + x.playMs, 0)).toBe(12000)
  })
  it('calculates the default saving', () => {
    const { tasks, minutes, rate } = roi.inputs
    const r = calculate({ tasks: tasks.value, minutes: minutes.value, rate: rate.value })
    expect(r.hoursPerYear).toBeCloseTo(230.4)
    expect(r.moneyPerYear).toBeCloseTo(6912)
    expect(r.cumulative.at(-1)).toBeCloseTo(6912)
  })
  it('rounds the axis up', () => expect([0, 100, 6912, 17000, 51000].map(niceCeiling)).toEqual([1, 100, 10000, 20000, 100000]))
  it('clamps typed values', () => {
    expect(clamp(NaN, 5, 10)).toBe(5)
    expect(clamp(99, 5, 10)).toBe(10)
  })
})

describe('wirePath', () => {
  it('is straight on one level and bends otherwise', () => {
    expect(wirePath({ x: 0, y: 5 }, { x: 40, y: 5 })).toBe('M0 5H40')
    expect(wirePath({ x: 0, y: 0 }, { x: 40, y: 40 })).toBe('M0 0H10Q20 0 20 10V30Q20 40 30 40H40')
  })
})
