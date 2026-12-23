import { useEffect, useRef } from 'react'
import { icons, type IconName } from '../components/icons'
import { useInView, useReducedMotion } from '../components/ui'
import { wirePath } from '../lib/wire'

interface Graph { width: number; height: number; size: number; nodes: [IconName, number, number][]; edges: [number, number][] }

/** Node: icon, centre x, centre y. Edge: from node, to node. */
export const largeGraph: Graph = {
  width: 600, height: 500, size: 60,
  nodes: [
    ['mail', 34, 60], ['form', 34, 230], ['phone', 34, 400],
    ['scan', 167, 145], ['file', 167, 315],
    ['table', 300, 60], ['person', 300, 230], ['card', 300, 400],
    ['calendar', 433, 145], ['pen', 433, 315], ['chart', 433, 460],
    ['chat', 566, 60], ['check', 566, 230], ['clock', 566, 400],
  ],
  edges: [[0, 3], [1, 3], [1, 4], [2, 4], [3, 5], [3, 6], [4, 6], [4, 7], [5, 8], [6, 8], [6, 9], [7, 10], [8, 11], [8, 12], [9, 12], [9, 13], [10, 13]],
}
export const smallGraph: Graph = {
  width: 340, height: 210, size: 50,
  nodes: [['mail', 28, 40], ['form', 28, 170], ['scan', 123, 105], ['table', 217, 40], ['pen', 217, 170], ['chat', 312, 40], ['calendar', 312, 170]],
  edges: [[0, 2], [1, 2], [2, 3], [2, 4], [3, 5], [4, 6]],
}

const speed = 0.16 // units per millisecond
const pause = 520 // how long a node works on a packet

/**
 * The graph is drawn in the prerendered HTML, so it is there at first paint.
 * Packets are added on top and only move while the graph is visible.
 */
export function HeroGraph({ graph, className }: { graph: Graph; className: string }) {
  const svg = useRef<SVGSVGElement>(null)
  const visible = useInView(svg)
  const reduced = useReducedMotion()
  const { nodes, edges, size, width, height } = graph
  const half = size / 2

  useEffect(() => {
    const root = svg.current
    if (!root || !visible || reduced) return
    const paths = [...root.querySelectorAll<SVGPathElement>('[data-edge]')]
    const boxes = [...root.querySelectorAll<SVGGElement>('[data-node]')]
    const lengths = paths.map((p) => p.getTotalLength())
    const sources = nodes.map((_, i) => i).filter((i) => edges.every(([, to]) => to !== i))
    const pick = <T,>(list: T[]) => list[Math.floor(Math.random() * list.length)]
    // Each packet is at a node until `until`, then on `edge`.
    const packets = [...root.querySelectorAll<SVGCircleElement>('[data-packet]')].map((dot, i) => ({ dot, node: sources[i % sources.length] ?? 0, edge: -1, at: 0, until: 500 + i * 900 }))
    const busy = nodes.map(() => 0)
    let clock = 0
    let before = performance.now()
    let frame = requestAnimationFrame(function tick(now) {
      const delta = Math.min(50, Math.max(0, now - before))
      before = now
      clock += delta
      for (const p of packets) {
        if (p.edge < 0) {
          if (clock < p.until) continue
          const options = edges.flatMap(([from], i) => (from === p.node ? [i] : []))
          // The end of the line: start again at a source.
          if (!options.length) { p.node = pick(sources) ?? 0; p.until = clock + 700; continue }
          p.edge = pick(options) ?? 0
          p.at = 0
        }
        p.at += delta * speed
        const length = lengths[p.edge] ?? 0
        if (p.at >= length) {
          p.node = edges[p.edge]?.[1] ?? 0
          p.edge = -1
          p.until = clock + pause
          busy[p.node] = clock + pause
          p.dot.style.opacity = '0'
        } else {
          const point = paths[p.edge]?.getPointAtLength(p.at)
          if (point) p.dot.setAttribute('transform', `translate(${point.x.toFixed(1)} ${point.y.toFixed(1)})`)
          p.dot.style.opacity = '1'
        }
      }
      boxes.forEach((box, i) => box.toggleAttribute('data-busy', (busy[i] ?? 0) > clock))
      frame = requestAnimationFrame(tick)
    })
    return () => {
      cancelAnimationFrame(frame)
      boxes.forEach((box) => box.removeAttribute('data-busy'))
      packets.forEach((p) => { p.dot.style.opacity = '0' })
    }
  }, [visible, reduced, nodes, edges])

  return (
    <svg ref={svg} viewBox={`-2 0 ${width + 4} ${height}`} className={`hero-graph h-auto w-full ${className}`} aria-hidden="true">
      {edges.map(([a, b], i) => {
        const [from, to] = [nodes[a], nodes[b]]
        return from && to && <path key={i} data-edge="" className="wire" d={wirePath({ x: from[1] + half, y: from[2] }, { x: to[1] - half, y: to[2] })} />
      })}
      {[0, 1, 2].map((i) => <circle key={i} data-packet="" r={5} opacity={1} style={{ opacity: 0 }} />)}
      {nodes.map(([icon, x, y], i) => (
        <g key={i} data-node="" transform={`translate(${x} ${y})`}>
          <rect x={-half} y={-half} width={size} height={size} rx={6} />
          <path className="glyph" transform={`translate(${-size * 0.24} ${-size * 0.24}) scale(${size * 0.02})`} d={icons[icon]} />
          {edges.some(([, to]) => to === i) && <circle className="hub" cx={-half} r={4} />}
          {edges.some(([from]) => from === i) && <circle className="hub" cx={half} r={4} />}
        </g>
      ))}
    </svg>
  )
}
