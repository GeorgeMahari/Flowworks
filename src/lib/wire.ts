export interface Point { x: number; y: number }

/** A right-angle wire that leaves and arrives horizontally, with rounded bends. */
export function wirePath(from: Point, to: Point, radius = 10): string {
  const dy = to.y - from.y
  if (dy === 0) return `M${from.x} ${from.y}H${to.x}`
  const mid = (from.x + to.x) / 2
  const r = Math.min(radius, Math.abs(dy) / 2, Math.abs(to.x - from.x) / 2)
  const down = Math.sign(dy)
  const right = Math.sign(to.x - from.x) || 1
  return `M${from.x} ${from.y}H${mid - r * right}Q${mid} ${from.y} ${mid} ${from.y + r * down}V${to.y - r * down}Q${mid} ${to.y} ${mid + r * right} ${to.y}H${to.x}`
}
