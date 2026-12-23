import { intents, type IntentId } from '../content'

export interface Match { start: number; end: number }
export interface Classification { intent: IntentId; confidence: number; matches: Match[] }

const escape = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

/** Finds an intent's key words, longest first so that a phrase wins over the words inside it. */
function find(message: string, keywords: string[]): Match[] {
  if (!keywords.length) return []
  const options = keywords.toSorted((a, b) => b.length - a.length).map(escape).join('|')
  const pattern = new RegExp(`(?<![\\p{L}\\p{N}])(?:${options})(?![\\p{L}\\p{N}])`, 'giu')
  // A curly apostrophe is one character, like a straight one, so positions stay correct.
  return [...message.replaceAll('’', "'").matchAll(pattern)].map((m) => ({ start: m.index, end: m.index + m[0].length }))
}

/** Keyword rules standing in for a language model. No match or a tie is reported as unclear. */
export function classify(message: string): Classification {
  const ranked = (Object.keys(intents) as IntentId[])
    .map((intent) => ({ intent, matches: find(message, intents[intent].keywords) }))
    .toSorted((a, b) => b.matches.length - a.matches.length)
  const [best, second] = ranked
  const lead = (best?.matches.length ?? 0) - (second?.matches.length ?? 0)
  if (!best || lead === 0) return { intent: 'unclear', confidence: best?.matches.length ? 0.48 : 0.31, matches: [] }
  return { intent: best.intent, confidence: Math.min(0.97, 0.74 + lead * 0.08), matches: best.matches }
}
