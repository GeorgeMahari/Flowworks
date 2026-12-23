import { useRef, useState, type FormEvent } from 'react'
import { Icon } from '../components/ui'
import { simulator, steps } from '../content'
import { fill, type FormValues } from '../lib/compose'
import type { Simulation } from './useSimulation'

export function Form({ sim, onStart }: { sim: Simulation; onStart: () => void }) {
  const [values, setValues] = useState<FormValues>({ name: '', company: '', message: '' })
  const [tried, setTried] = useState(false)
  const form = useRef<HTMLFormElement>(null)
  const running = sim.phase === 'running'
  const errors = {
    name: tried && !values.name.trim() ? simulator.errors.name : '',
    company: '',
    message: tried && !values.message.trim() ? simulator.errors.message : '',
  }

  const submit = (event: FormEvent) => {
    event.preventDefault()
    if (running) return
    setTried(true)
    const missing = (['name', 'message'] as const).find((key) => !values[key].trim())
    if (missing) {
      form.current?.querySelector<HTMLElement>(`[name="${missing}"]`)?.focus()
      return
    }
    sim.start(values)
    onStart()
  }

  const field = (key: keyof FormValues) => {
    const props = {
      name: key, id: `sim-${key}`, value: values[key], maxLength: simulator.limits[key], className: 'field',
      'aria-invalid': Boolean(errors[key]), 'aria-describedby': errors[key] ? `sim-${key}-error` : undefined,
      onChange: (e: { target: { value: string } }) => setValues((v) => ({ ...v, [key]: e.target.value })),
    }
    return (
      <div>
        <label htmlFor={props.id} className="mb-1 block text-sm font-semibold">{simulator.fields[key]}</label>
        {key === 'message' ? <textarea rows={4} required aria-required {...props} className="field resize-y" /> : <input type="text" autoComplete="off" required={key === 'name'} {...props} />}
        {errors[key] && <p id={`sim-${key}-error`} className="mt-1 flex items-center gap-2 text-sm text-fault"><Icon name="alert" size={16} />{errors[key]}</p>}
      </div>
    )
  }

  return (
    <form ref={form} onSubmit={submit} noValidate className="flex flex-col gap-4">
      <fieldset>
        <legend className="mb-1 text-sm font-semibold">{simulator.examplesLabel}</legend>
        <div className="flex flex-wrap gap-2">
          {simulator.examples.map(({ label, ...example }) => {
            const on = example.message === values.message && example.name === values.name
            return (
              <button key={label} type="button" aria-pressed={on} onClick={() => { setValues(example); setTried(false) }}
                className={`flex min-h-11 items-center gap-2 rounded-node border-[1.5px] px-3 text-sm font-medium transition-colors ${on ? 'border-signal bg-wash text-signal' : 'border-rule bg-sheet hover:border-ink'}`}>
                <span className={`port ${on ? 'port-on' : ''}`} />{label}
              </button>
            )
          })}
        </div>
      </fieldset>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">{field('name')}{field('company')}</div>
      {field('message')}
      <button type="submit" aria-disabled={running} className={`btn btn-main relative w-full overflow-hidden ${running ? 'cursor-progress' : ''}`}>
        {running && <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1 origin-left bg-paper transition-transform duration-300" style={{ transform: `scaleX(${(sim.step + 1) / steps.length})` }} />}
        {running ? fill(simulator.running, { n: sim.step + 1, total: steps.length }) : sim.phase === 'done' ? simulator.again : simulator.submit}
        {!running && <Icon name="arrow" size={20} />}
      </button>
    </form>
  )
}
