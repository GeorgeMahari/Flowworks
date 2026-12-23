import { useCallback, useEffect, useReducer } from 'react'
import { steps } from '../content'
import { useReducedMotion } from '../components/ui'
import { classify } from '../lib/classify'
import { compose, type FormValues, type Results } from '../lib/compose'

interface State {
  phase: 'idle' | 'running' | 'done'
  step: number
  run: number
  results: Results | null
  /** A step the visitor picked; otherwise the panel follows the run. */
  picked: number | null
}
type Action = { type: 'start'; results: Results } | { type: 'advance' } | { type: 'skip' } | { type: 'pick'; step: number }

const last = steps.length - 1

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'start': return { phase: 'running', step: 0, run: state.run + 1, results: action.results, picked: null }
    case 'advance':
      if (state.phase !== 'running') return state
      return state.step === last ? { ...state, phase: 'done' } : { ...state, step: state.step + 1 }
    case 'skip': return state.phase === 'running' ? { ...state, phase: 'done', step: last, picked: null } : state
    case 'pick': return { ...state, picked: action.step === state.step && state.phase === 'running' ? null : action.step }
  }
}

export type StepState = 'idle' | 'active' | 'done'

/** One clock and one step index. Every panel is drawn from this state. */
export function useSimulation() {
  const [state, dispatch] = useReducer(reducer, { phase: 'idle', step: 0, run: 0, results: null, picked: null })
  const reduced = useReducedMotion()
  const { phase, step, run } = state

  useEffect(() => {
    if (phase !== 'running') return
    const timer = setTimeout(() => dispatch({ type: 'advance' }), reduced ? 700 : steps[step]?.playMs)
    return () => clearTimeout(timer)
  }, [phase, step, run, reduced])

  const stateOf = (index: number): StepState => {
    if (phase === 'done' || (phase === 'running' && index < step)) return 'done'
    return phase === 'running' && index === step ? 'active' : 'idle'
  }

  return {
    ...state,
    reduced,
    shown: state.picked ?? step,
    finished: phase === 'done' ? steps.length : step,
    stateOf,
    start: useCallback((form: FormValues) => dispatch({ type: 'start', results: compose(form, classify(form.message.trim()), new Date()) }), []),
    skip: useCallback(() => dispatch({ type: 'skip' }), []),
    pick: useCallback((index: number) => dispatch({ type: 'pick', step: index }), []),
  }
}
export type Simulation = ReturnType<typeof useSimulation>
