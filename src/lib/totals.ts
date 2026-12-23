import { steps, type Step } from '../content'

/** Adds in tenths of a second, so the total never shows a floating point error. */
export const systemTotal = (list: Step[] = steps) => list.reduce((sum, s) => sum + Math.round(s.systemSeconds * 10), 0) / 10
export const manualTotal = (list: Step[] = steps) => list.reduce((sum, s) => sum + s.manualMinutes, 0)
