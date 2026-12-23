import { useRef } from 'react'
import { Icon, useMedia } from '../components/ui'
import { intents, simulator, steps } from '../content'
import { manualTotal, systemTotal } from '../lib/totals'
import { Form } from './Form'
import { Result } from './results'
import type { Simulation, StepState } from './useSimulation'
import { useSimulation } from './useSimulation'

const stateWord: Record<StepState, string> = { idle: 'Waiting', active: 'Working', done: 'Done' }

function Node({ sim, index }: { sim: Simulation; index: number }) {
  const step = steps[index]
  if (!step) return null
  const state = sim.stateOf(index)
  const held = state === 'done' && Boolean(sim.results?.review) && (step.id === 'classify' || step.id === 'email')
  return (
    <button type="button" disabled={state === 'idle'} onClick={() => sim.pick(index)} aria-pressed={sim.results ? sim.shown === index : undefined}
      data-state={state} data-step={step.id} className="sim-node node">
      <span className="sim-icon"><Icon name={step.icon} size={26} /></span>
      <span className="min-w-0 flex-1 text-left">
        <span className="block text-sm leading-tight font-semibold">{step.title}</span>
        <span className="text-xs text-graphite">{held ? 'Needs review' : stateWord[state]}</span>
      </span>
      {state === 'done' && <Icon name={held ? 'alert' : 'check'} size={20} className="print" />}
    </button>
  )
}

function Log({ sim }: { sim: Simulation }) {
  const done = steps.slice(0, sim.results ? sim.finished : 0)
  return (
    <ol className="space-y-2 font-mono text-xs">
      {done.map((step, i) => (
        <li key={step.id} className="print flex justify-between gap-3"><span>{step.log}</span><span className="text-graphite">{systemTotal(steps.slice(0, i + 1)).toFixed(1)} s</span></li>
      ))}
      {!done.length && <li className="font-sans text-sm text-graphite">Each finished step is logged here, with its system time.</li>}
    </ol>
  )
}

function Summary({ sim }: { sim: Simulation }) {
  const system = systemTotal()
  const manual = manualTotal()
  const bar = (label: string, value: string, share: number, className: string) => (
    <div>
      <p className="flex items-baseline justify-between gap-4"><span className="text-sm">{label}</span><span className="font-mono text-lg">{value}</span></p>
      <span className="mt-2 block h-3 rounded-[3px] bg-recess"><span className={`print block h-full min-w-[3px] rounded-[3px] ${className}`} style={{ width: `${share * 100}%` }} /></span>
    </div>
  )
  return (
    <div data-testid="summary" className="node min-h-[148px] p-5">
      {sim.phase === 'done' ? (
        <div className="grid items-center gap-6 lg:grid-cols-[1fr_auto]">
          <div className="grid gap-4">
            {bar(simulator.summary.system, `${system.toFixed(1)} s`, system / (manual * 60), 'bg-signal')}
            {bar(simulator.summary.manual, `${manual} min`, 1, 'bg-ink')}
          </div>
          <div className="lg:max-w-[260px]"><p className="mb-3">{simulator.summary.saved}</p><a href="#savings" className="btn w-full">{simulator.summary.next}<Icon name="arrow" size={20} /></a></div>
        </div>
      ) : <p className="flex min-h-[104px] items-center text-graphite">{simulator.summary.empty}</p>}
    </div>
  )
}

export default function SimulatorApp() {
  const sim = useSimulation()
  const wide = useMedia('(min-width: 1024px)')
  const board = useRef<HTMLDivElement>(null)
  const { results } = sim
  const title = steps[sim.shown]?.title

  const result = (index: number) => results && sim.stateOf(index) !== 'idle' && (
    <div key={`${sim.run}-${index}`}><Result step={index} results={results} active={sim.stateOf(index) === 'active'} reduced={sim.reduced} /></div>
  )
  const announcement = !results ? '' : sim.phase === 'done'
    ? `Finished in ${systemTotal()} seconds of system time. By hand: about ${manualTotal()} minutes.${results.review ? ` ${simulator.review}.` : ''}`
    : sim.step > 0 ? `${steps[sim.step - 1]?.title}. ${sim.step === 2 ? intents[results.classification.intent].label : ''}` : 'Workflow started'

  const skip = <button type="button" onClick={sim.skip} className={`link text-sm ${sim.phase === 'running' ? '' : 'invisible'}`}>{simulator.skip}</button>
  const showBoard = () => board.current?.scrollIntoView({ block: 'start', behavior: sim.reduced ? 'auto' : 'smooth' })

  return (
    <div>
      <p role="status" className="sr-only">{announcement}</p>
      {wide ? (
        <>
          <div ref={board} className="mb-2 flex scroll-mt-20 items-center justify-between"><p className="tag">{simulator.slowed}</p>{skip}</div>
          <ol className="sim-row">{steps.map((step, i) => <li key={`${step.id}-${sim.run}`} data-state={sim.stateOf(i)}>{i > 0 && <span className="sim-wire" />}<Node sim={sim} index={i} /></li>)}</ol>
          <div className="mt-6 grid grid-cols-[320px_minmax(0,1fr)_260px] items-stretch gap-6 xl:grid-cols-[380px_minmax(0,1fr)_300px]">
            <Form sim={sim} onStart={() => { if ((board.current?.getBoundingClientRect().top ?? 0) < 64) showBoard() }} />
            <section aria-label="Step result" className="node min-h-[430px] p-6">
              <h3 className="mb-4 text-lg">{title}</h3>
              {results ? result(sim.shown) : <p className="text-graphite">{steps[0]?.empty}</p>}
            </section>
            <section aria-label="Run log" className="rounded-node bg-recess p-5"><h3 className="mb-4 text-sm">Run log</h3><Log sim={sim} /></section>
          </div>
        </>
      ) : (
        <>
          <Form sim={sim} onStart={showBoard} />
          <div ref={board} className="mt-8 mb-2 flex scroll-mt-20 items-center justify-between gap-3"><p className="tag">{simulator.slowed}</p>{skip}</div>
          <ol className="sim-column">
            {steps.map((step, i) => (
              <li key={`${step.id}-${sim.run}`} data-state={sim.stateOf(i)}>
                {i > 0 && <span className="sim-wire" />}
                <Node sim={sim} index={i} />
                {sim.shown === i && results && sim.stateOf(i) !== 'idle' && <div className="print rounded-b-node border-[1.5px] border-t-0 border-ink bg-sheet p-4">{result(i)}</div>}
              </li>
            ))}
          </ol>
          <details className="mt-6 rounded-node bg-recess px-4"><summary className="min-h-11 content-center text-sm font-semibold">Run log</summary><div className="pb-4"><Log sim={sim} /></div></details>
        </>
      )}
      <div className="mt-6"><Summary sim={sim} /></div>
    </div>
  )
}
