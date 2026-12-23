import type { FlowNode, FlowStep } from '../content'
import { Icon } from './ui'

const nodesOf = (step: FlowStep): FlowNode[] => (Array.isArray(step) ? step : [step])

/** Trigger, steps and result, drawn from data. Runs left to right on desktop and top to bottom on phones. */
export function FlowDiagram({ flow }: { flow: FlowStep[] }) {
  return (
    <ol className="flow">
      {flow.map((step, i) => {
        const nodes = nodesOf(step)
        const before = flow[i - 1]
        const kind = !before ? null : nodes.length > nodesOf(before).length ? 'fork' : nodes.length < nodesOf(before).length ? 'join' : 'line'
        return (
          <li key={i} style={{ '--i': i }}>
            {kind && <span aria-hidden="true" className={`flow-wire flow-${kind}`} />}
            <div className="flow-nodes">
              {nodes.map((node) => (
                <div key={node.title} className="flow-node node">
                  <Icon name={node.icon} size={26} />
                  <p className="text-sm leading-tight font-semibold">{node.title}</p>
                  <p className="text-xs text-graphite">{node.tool}</p>
                </div>
              ))}
            </div>
          </li>
        )
      })}
    </ol>
  )
}
