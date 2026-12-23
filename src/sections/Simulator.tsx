import { lazy, Suspense, useRef } from 'react'
import { SectionTitle, useInView } from '../components/ui'
import { simulator } from '../content'

const SimulatorApp = lazy(() => import('../sim/SimulatorApp'))

const Skeleton = () => (
  <div aria-hidden="true" className="grid gap-6">
    <div className="skeleton hidden h-[124px] lg:block" />
    <div className="grid gap-6 lg:grid-cols-[320px_minmax(0,1fr)_260px] xl:grid-cols-[380px_minmax(0,1fr)_300px]">
      <div className="skeleton h-[450px]" /><div className="skeleton h-[500px] lg:h-[450px]" /><div className="skeleton hidden h-[450px] lg:block" />
    </div>
    <div className="skeleton h-[148px]" />
  </div>
)

export function Simulator() {
  const box = useRef<HTMLDivElement>(null)
  const near = useInView(box, { once: true, margin: '900px 0px' })
  return (
    <section id="demo" className="band border-y-[1.5px] border-ink">
      <div className="wrap wrap-wide">
        <SectionTitle title={simulator.title} text={simulator.text}>
          <p className="mt-5 mb-8 inline-flex items-center gap-3 rounded-node border-[1.5px] border-ink px-3 py-2 text-sm font-semibold"><span className="port" />{simulator.demo}</p>
        </SectionTitle>
        <div ref={box}><Suspense fallback={<Skeleton />}>{near ? <SimulatorApp /> : <Skeleton />}</Suspense></div>
      </div>
    </section>
  )
}
