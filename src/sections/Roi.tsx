import { useState, type PointerEvent } from 'react'
import { copy, Icon, SectionTitle } from '../components/ui'
import { roi } from '../content'
import { fill } from '../lib/compose'
import { calculate, clamp, formatMoney, formatNumber, niceCeiling, type RoiInput } from '../lib/roi'

type Key = keyof RoiInput

function Input({ name, value, onChange }: { name: Key; value: number; onChange: (value: number) => void }) {
  const { label, unit, min, max, step } = roi.inputs[name]
  // The number field keeps its own text while someone is typing.
  const [draft, setDraft] = useState<string | null>(null)
  const commit = () => {
    if (draft !== null && draft.trim()) onChange(clamp(Math.round(Number(draft)), min, max))
    setDraft(null)
  }
  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <label htmlFor={`roi-${name}`} className="font-semibold">{label}</label>
        <span className="flex items-center gap-2 text-sm text-graphite">
          {unit === '$' && unit}
          <input type="number" inputMode="numeric" aria-label={`${label}, exact value`} min={min} max={max} value={draft ?? value} onChange={(e) => setDraft(e.target.value)} onBlur={commit} onKeyDown={(e) => { if (e.key === 'Enter') commit() }} className="field w-[84px] text-right font-mono text-ink" />
          {unit !== '$' && unit}
        </span>
      </div>
      <input id={`roi-${name}`} type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} className="range" style={{ '--p': `${((value - min) / (max - min)) * 100}%` }} />
    </div>
  )
}

function Chart({ values }: { values: number[] }) {
  const [hover, setHover] = useState<number | null>(null)
  const shown = hover ?? values.length - 1
  const top = niceCeiling(values.at(-1) ?? 0)
  const find = (event: PointerEvent<HTMLDivElement>) => {
    const box = event.currentTarget.getBoundingClientRect()
    setHover(clamp(Math.floor(((event.clientX - box.left) / box.width) * values.length), 0, values.length - 1))
  }
  return (
    <figure>
      <figcaption className="flex flex-wrap items-baseline justify-between gap-x-4"><span className="text-sm font-semibold">{roi.chartTitle}</span><span className="text-sm text-graphite">Month {shown + 1}: <span className="font-mono text-ink">{formatMoney(values[shown] ?? 0)}</span></span></figcaption>
      <div aria-hidden="true" className="mt-4 grid grid-cols-[auto_1fr] gap-x-3">
        <div className="flex h-[200px] flex-col justify-between text-right font-mono text-[11px] leading-none text-graphite">{[top, top / 2, 0].map((v) => <span key={v}>{formatMoney(v)}</span>)}</div>
        <div className="relative h-[200px] touch-pan-y" onPointerMove={find} onPointerDown={find} onPointerLeave={() => setHover(null)}>
          <span className="absolute inset-x-0 top-0 border-t border-rule/40" /><span className="absolute inset-x-0 top-1/2 border-t border-rule/40" />
          <div className="absolute inset-0 flex items-end gap-1 border-b-[1.5px] border-ink sm:gap-2">
            {values.map((v, i) => <span key={i} className={`flex-1 rounded-t-[4px] ${hover === i ? 'bg-signal' : 'bg-ink'}`} style={{ height: `${(v / top) * 100}%` }} />)}
          </div>
        </div>
        <span /><div className="mt-2 flex gap-1 text-center font-mono text-[11px] text-graphite sm:gap-2">{values.map((_, i) => <span key={i} className="flex-1">{i + 1}</span>)}</div>
      </div>
      <table className="sr-only"><caption>{roi.chartTitle}</caption><tbody>{values.map((v, i) => <tr key={i}><th scope="row">Month {i + 1}</th><td>{formatMoney(v)}</td></tr>)}</tbody></table>
    </figure>
  )
}

export function Roi() {
  const [input, setInput] = useState<RoiInput>({ tasks: roi.inputs.tasks.value, minutes: roi.inputs.minutes.value, rate: roi.inputs.rate.value })
  const result = calculate(input)
  const share = Math.round(roi.automatedShare * 100)
  const figures = [[formatNumber(result.hoursPerMonth), 'hours a month'], [formatNumber(result.hoursPerYear), 'hours a year']]
  return (
    <section id="savings" className="band entry border-t-[1.5px] border-ink">
      <div className="wrap">
        <SectionTitle title={roi.title} text={roi.text} />
        <div className="mt-12 grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <div className="grid content-start gap-7">
            {(Object.keys(roi.inputs) as Key[]).map((name) => <Input key={name} name={name} value={input[name]} onChange={(value) => setInput((all) => ({ ...all, [name]: value }))} />)}
            <p className="text-sm text-graphite">{fill(roi.assumptions, { weeks: roi.workingWeeks, share })}</p>
          </div>
          <div className="node p-5 sm:p-8">
            <p data-testid="money" className="font-mono text-[clamp(34px,5vw,60px)] leading-none font-medium tracking-[-.05em]">{formatMoney(result.moneyPerYear)}</p>
            <p className="mt-3 text-graphite">could be saved every year</p>
            <div className="my-6 flex flex-wrap gap-x-10 gap-y-3 border-y border-recess py-4">{figures.map(([value, label]) => <p key={label}><span className="font-mono text-lg">{value}</span> <span className="text-sm text-graphite">{label}</span></p>)}</div>
            <Chart values={result.cumulative} />
            <button type="button" className="btn mt-8 w-full sm:w-auto" onClick={() => void copy(fill(roi.copyText, { ...input, share, hours: formatNumber(result.hoursPerYear), money: formatMoney(result.moneyPerYear) }), roi.copied)}><Icon name="file" size={20} />{roi.copy}</button>
          </div>
        </div>
      </div>
    </section>
  )
}
