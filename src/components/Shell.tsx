import { brand, contact, footer, hero, nav } from '../content'
import { Logo } from './ui'

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b-[1.5px] border-ink bg-paper">
      <a href="#main" className="btn btn-main absolute top-2 left-4 z-10 -translate-y-24 opacity-0 focus:translate-y-0 focus:opacity-100">Skip to content</a>
      <div className="wrap flex h-16 items-center justify-between gap-6">
        <a href="#main" className="flex min-h-11 items-center gap-3 text-lg font-[650] [font-stretch:112%]"><Logo />{brand.name}</a>
        <nav aria-label="Main" className="hidden gap-7 lg:flex">
          {nav.map((item) => <a key={item.id} href={`#${item.id}`} className="flex min-h-11 items-center text-sm font-medium underline-offset-8 hover:underline">{item.label}</a>)}
        </nav>
        <a href="#demo" className="btn min-h-11 px-4 py-2 text-sm">{hero.cta}</a>
      </div>
    </header>
  )
}

export function Footer() {
  return (
    <footer className="border-t-[1.5px] border-ink py-10">
      <div className="wrap flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="flex items-center gap-3 font-[650]"><Logo />{brand.name}</p>
          <p className="mt-3 max-w-[48ch] text-sm text-graphite">{footer.note}</p>
        </div>
        <div className="flex flex-wrap gap-x-6">
          <a className="link text-sm" href={contact.href} target="_blank" rel="noreferrer">{contact.label}</a>
          <a className="link text-sm" href="#main">{footer.top}</a>
        </div>
      </div>
    </footer>
  )
}
