import { Icon } from '../components/ui'
import { hero } from '../content'
import { HeroGraph, largeGraph, smallGraph } from './HeroGraph'

export function Hero() {
  return (
    <section className="overflow-hidden">
      <div className="wrap grid items-center gap-10 pt-12 pb-16 lg:min-h-[min(720px,calc(100svh-64px))] lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-14 lg:py-12">
        <div>
          <h1 className="text-[clamp(38px,5.2vw,76px)] leading-[1.02] tracking-[-.025em]">{hero.title}</h1>
          <p className="mt-6 max-w-[46ch] text-lg leading-normal text-graphite">{hero.text}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2">
            <a href="#demo" className="btn btn-main px-6">{hero.cta}<Icon name="arrow" size={20} className="icon-arrow" /></a>
            <a href="#savings" className="link">{hero.secondary}</a>
          </div>
          <p className="mt-3 text-sm text-graphite">{hero.note}</p>
        </div>
        <div>
          <HeroGraph graph={largeGraph} className="hidden md:block" />
          <HeroGraph graph={smallGraph} className="md:hidden" />
        </div>
      </div>
    </section>
  )
}
