import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Icon, SectionTitle, useInView } from '../components/ui'
import { pain } from '../content'

const orders = [['A. Moreau', '3', '$42.00'], ['J. Lindt', '12', '$168.00'], ['K. Osei', '5', '$70.00']]

function CopyScene() {
  return (
    <div className="grid w-full max-w-[520px] grid-cols-2 gap-4 font-mono text-[11px] sm:gap-8 sm:text-xs">
      {['Orders', 'Spreadsheet'].map((title, side) => (
        <div key={title} className="node relative p-2.5 sm:p-3">
          <p className="mb-2 font-sans text-xs font-semibold sm:text-sm">{title}</p>
          {orders.map(([name, quantity, total], i) => (
            <div key={name} className={`flex justify-between gap-1 border-t border-recess py-2 ${side ? `copy-row copy-${i}` : ''}`}>
              <span className="truncate">{name}</span><span className="hidden sm:inline">{quantity}</span>
              {side && i === 1 ? <span className="grid"><span className="copy-typo text-fault">$186.00</span><span className="copy-right">{total}</span></span> : <span>{total}</span>}
            </div>
          ))}
          {side === 1 && <svg viewBox="0 0 24 24" className="copy-cursor" width={26}><path d="M5 3l14 8-6 1.5-3 6z" fill="var(--c-ink)" stroke="var(--c-sheet)" strokeWidth={1.5} /></svg>}
        </div>
      ))}
    </div>
  )
}

function RemindScene() {
  return (
    <div className="grid w-full max-w-[340px] gap-2.5">
      {[['Call the dentist back', '09:00'], ['Invoice for Osei', '11:30'], ['Confirm Friday’s delivery', '16:00']].map(([text, time], i) => (
        <div key={text} className={`note note-${i} flex items-center justify-between gap-3 rounded-node border-[1.5px] border-ink bg-sheet px-4 py-3 text-sm`}>
          <span>{text}</span>
          <span className="grid shrink-0 justify-items-end text-xs">
            <span className="note-off">{i === 1 ? <strong className="text-fault">Overdue</strong> : 'To do'}</span>
            <span className="note-on flex items-center gap-1 font-mono"><Icon name="check" size={14} />{time}</span>
          </span>
        </div>
      ))}
    </div>
  )
}

function SortScene() {
  const mail = [['Order 214', 0, 0], ['Invoice', 1, 0], ['Where is it?', 2, 0], ['Order 215', 0, 1], ['Broken lid', 2, 1], ['Bank note', 1, 1]] as const
  return (
    <div className="relative h-[236px] w-full max-w-[400px]">
      {['Orders', 'Accounts', 'Support'].map((label, i) => <span key={label} className="sort-label" style={{ left: `${i * 33.33}%` }}>{label}</span>)}
      {mail.map(([label, column, row], i) => (
        <span key={label} className="sort-item" style={{ '--c': column, '--r': row, '--i': i }}><Icon name="mail" size={16} />{label}</span>
      ))}
    </div>
  )
}

function ReportScene() {
  return (
    <div className="relative h-[236px] w-full max-w-[460px]">
      {[0, 1, 2, 3, 4, 5].map((i) => <span key={i} className="report-file" style={{ '--i': i }}><span /></span>)}
      <div className="report-page node p-4">
        <p className="text-sm font-semibold">Weekly report</p>
        <div className="mt-3 flex h-[92px] items-end gap-2 border-b-[1.5px] border-ink">{[45, 62, 38, 80, 70, 96].map((h) => <span key={h} className="flex-1 rounded-t-[3px] bg-ink" style={{ height: `${h}%` }} />)}</div>
      </div>
      <p className="absolute right-0 bottom-0 grid justify-items-end rounded-node bg-ink px-3 py-1.5 font-mono text-xs text-paper"><span className="off">Fri 17:40</span><span className="on">Mon 08:00</span></p>
    </div>
  )
}

const scenes: Record<(typeof pain.scenes)[number]['id'], () => ReactNode> = { copy: CopyScene, remind: RemindScene, sort: SortScene, report: ReportScene }
const spans = ['lg:col-span-7', 'lg:col-span-5', 'lg:col-span-5', 'lg:col-span-7']

function PainItem({ item, className }: { item: (typeof pain.scenes)[number]; className: string }) {
  const [after, setAfter] = useState(false)
  const touched = useRef(false)
  const stage = useRef<HTMLDivElement>(null)
  const seen = useInView(stage, { once: true, threshold: 0.6 })
  useEffect(() => {
    if (!seen) return
    const timer = setTimeout(() => { if (!touched.current) setAfter(true) }, 1300)
    return () => clearTimeout(timer)
  }, [seen])
  const choose = (value: boolean) => { touched.current = true; setAfter(value) }
  const Scene = scenes[item.id]
  return (
    <article className={className}>
      <div ref={stage} aria-hidden="true" data-after={after} className="scene grid h-[300px] place-items-center overflow-hidden rounded-node bg-recess px-4 sm:h-[330px] sm:px-8"><Scene /></div>
      <div className="mt-5 flex flex-wrap items-start justify-between gap-x-6 gap-y-4">
        <div className="min-w-[240px] flex-1">
          <h3 className="text-lg">{item.title}</h3>
          <p className="mt-2 grid max-w-[44ch] text-graphite">
            <span className={`col-start-1 row-start-1 transition-opacity duration-200 ${after ? 'invisible opacity-0' : ''}`}>{item.before}</span>
            <span className={`col-start-1 row-start-1 transition-opacity duration-200 ${after ? '' : 'invisible opacity-0'}`}>{item.after}</span>
          </p>
        </div>
        <div role="group" aria-label={item.title} data-on={after} className="switch">
          <button type="button" aria-pressed={!after} onClick={() => choose(false)}>{pain.before}</button>
          <button type="button" aria-pressed={after} onClick={() => choose(true)}>{pain.after}</button>
        </div>
      </div>
    </article>
  )
}

export function Pain() {
  return (
    <section id="familiar" className="band border-t-[1.5px] border-ink">
      <div className="wrap">
        <SectionTitle title={pain.title} text={pain.text} />
        <div className="mt-12 grid gap-x-8 gap-y-14 lg:grid-cols-12">{pain.scenes.map((item, i) => <PainItem key={item.id} item={item} className={spans[i] ?? ''} />)}</div>
        <a href="#demo" className="btn mt-14">{pain.next}<Icon name="arrow" size={20} className="icon-arrow" /></a>
      </div>
    </section>
  )
}
