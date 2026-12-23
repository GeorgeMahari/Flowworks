import { useRef, useState, type KeyboardEvent } from 'react'
import { FlowDiagram } from '../components/FlowDiagram'
import { Icon, SectionTitle } from '../components/ui'
import { useCases } from '../content'

export function UseCases() {
  const [current, setCurrent] = useState(0)
  const list = useRef<HTMLDivElement>(null)
  const item = useCases.items[current]
  const move = (event: KeyboardEvent) => {
    const count = useCases.items.length
    const next = { ArrowRight: current + 1, ArrowDown: current + 1, ArrowLeft: current - 1, ArrowUp: current - 1, Home: 0, End: count - 1 }[event.key]
    if (next === undefined) return
    event.preventDefault()
    const index = (next + count) % count
    setCurrent(index)
    list.current?.querySelectorAll<HTMLElement>('[role=tab]')[index]?.focus()
  }
  return (
    <section id="use-cases" className="band entry">
      <div className="wrap">
        <SectionTitle title={useCases.title} text={useCases.text} />
        <div ref={list} role="tablist" aria-label="Use cases" className="mt-10 grid grid-cols-2 gap-2 md:grid-cols-3 lg:grid-cols-6">
          {useCases.items.map((tab, i) => (
            <button key={tab.id} type="button" role="tab" id={`tab-${tab.id}`} aria-selected={i === current} aria-controls="use-case" tabIndex={i === current ? 0 : -1} onKeyDown={move} onClick={() => setCurrent(i)}
              className={`flex min-h-12 items-center gap-2.5 rounded-node border-[1.5px] px-3 py-2 text-left text-sm leading-tight font-semibold transition-colors ${i === current ? 'border-signal bg-wash text-signal' : 'border-rule bg-sheet hover:border-ink'}`}>
              <span className={`port ${i === current ? 'port-on' : ''}`} />{tab.label}
            </button>
          ))}
        </div>
        {item && (
          <div role="tabpanel" id="use-case" aria-labelledby={`tab-${item.id}`} className="mt-4 rounded-node bg-recess p-4 sm:p-8 lg:min-h-[420px]">
            <FlowDiagram key={item.id} flow={item.flow} />
            <p className="mt-8 max-w-[44ch] text-lg leading-snug font-medium">{item.outcome}</p>
          </div>
        )}
        <a href="#savings" className="btn mt-6">{useCases.cta}<Icon name="arrow" size={20} className="icon-arrow" /></a>
      </div>
    </section>
  )
}
