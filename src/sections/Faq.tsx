import { Icon, SectionTitle } from '../components/ui'
import { faq } from '../content'

export function Faq() {
  return (
    <section id="questions" className="band border-t-[1.5px] border-ink">
      <div className="wrap grid gap-10 lg:grid-cols-[4fr_8fr]">
        <SectionTitle title={faq.title} />
        <div className="border-b-[1.5px] border-ink">
          {faq.items.map((item) => (
            <details key={item.q} className="faq border-t-[1.5px] border-ink">
              <summary className="flex min-h-16 items-center justify-between gap-4 py-4 text-lg leading-snug font-semibold">{item.q}<Icon name="plus" className="faq-mark" /></summary>
              <p className="max-w-[62ch] pb-6 text-graphite">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
